import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";
import apiReadModel from "../src/generated/apiReadModel.js";
import { buildBenchmarkSetsData } from "../src/lib/benchmarkSets.js";
import { buildBenchmarkStatus, buildBenchmarkTickerTape } from "../src/lib/benchmarkStatus.js";
import { capitalBenchScore, cumulativeCapitalBenchScore } from "../src/lib/capitalBenchScore.js";
import { buildCumulativeLeaderboardData, createMemoryApiAuthRepository, handleDataApiRequest } from "../src/lib/dataApi.js";
import { calculationValue, combinedRecentWinnerInsight } from "../src/lib/insights.js";
import {
  currentRiskDateLabel,
  pulseDateLabel,
  signedPulseChangeLabel
} from "../src/lib/riskFormatting.js";

const failures = [];
const distRoot = join(process.cwd(), "dist");
const repoRoot = join(process.cwd(), "..", "..");
const validationBuildDate = new Date().toISOString().slice(0, 10);
const apiRoundById = new Map(apiReadModel.rounds.map((round) => [round.round_id, round]));

function renderedRoundStatus(round) {
  if (!round) return "";
  if (round.status === "active") {
    return round.exit_date && round.exit_date < validationBuildDate ? "overdue" : "pending";
  }
  return round.status;
}

function renderedStatusForRoundId(roundId, fallbackStatus = "") {
  const round = apiRoundById.get(roundId);
  return round ? renderedRoundStatus(round) : fallbackStatus === "active" ? "pending" : fallbackStatus;
}

function isRenderedPendingRound(round) {
  return renderedRoundStatus(round) === "pending";
}

function isRenderedPendingRow(row) {
  return renderedStatusForRoundId(row.round_id, row.status) === "pending";
}

function readHtml(path) {
  return readFileSync(join(distRoot, path), "utf8");
}

function readRepoText(...segments) {
  const path = join(repoRoot, ...segments);
  if (!existsSync(path)) return "";
  return readFileSync(path, "utf8").trim();
}

function parseCsvLine(line) {
  const cells = [];
  let cell = "";
  let inQuotes = false;
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index];
    const next = line[index + 1];
    if (char === '"' && inQuotes && next === '"') {
      cell += '"';
      index += 1;
    } else if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      cells.push(cell);
      cell = "";
    } else {
      cell += char;
    }
  }
  cells.push(cell);
  return cells;
}

function parseCsvRows(text) {
  const lines = text.trim().split(/\r?\n/).filter(Boolean);
  const [headerLine, ...rowLines] = lines;
  if (!headerLine) return [];
  const headers = parseCsvLine(headerLine);
  return rowLines.map((line) => {
    const cells = parseCsvLine(line);
    return Object.fromEntries(headers.map((header, index) => [header, cells[index] ?? ""]));
  });
}

function numberFromCell(value) {
  if (value === undefined || value === "") return null;
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : null;
}

function parseYamlText(text) {
  try {
    return parseYaml(text);
  } catch {
    return null;
  }
}

function includes(html, expected, context) {
  if (!html.includes(expected)) failures.push(`${context} missing rendered text: ${expected}`);
}

function collapseWhitespace(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function includesCollapsed(html, expected, context) {
  if (!collapseWhitespace(html).includes(collapseWhitespace(expected))) {
    failures.push(`${context} missing rendered text: ${expected}`);
  }
}

function includesAny(html, expectedValues, context) {
  if (!expectedValues.some((expected) => html.includes(expected))) {
    failures.push(`${context} missing rendered text; expected one of: ${expectedValues.join(" | ")}`);
  }
}

function excludes(html, unexpected, context) {
  if (html.includes(unexpected)) failures.push(`${context} contains stale rendered text: ${unexpected}`);
}

function latestDate(values) {
  return values.filter(Boolean).sort().at(-1);
}

function jsonLdGraphItems(html, context) {
  const match = html.match(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/);
  if (!match) {
    failures.push(`${context} missing JSON-LD script`);
    return [];
  }
  try {
    const parsed = JSON.parse(match[1]);
    return Array.isArray(parsed["@graph"]) ? parsed["@graph"] : [];
  } catch (error) {
    failures.push(`${context} has invalid JSON-LD: ${error.message}`);
    return [];
  }
}

function datasetJsonLd(html, context) {
  const dataset = jsonLdGraphItems(html, context).find((item) => item?.["@type"] === "Dataset");
  if (!dataset) failures.push(`${context} missing Dataset JSON-LD`);
  return dataset ?? {};
}

function htmlSection(html, startNeedle, context) {
  const start = html.indexOf(startNeedle);
  if (start === -1) {
    failures.push(`${context} missing section start: ${startNeedle}`);
    return "";
  }
  const end = html.indexOf("</section>", start);
  if (end === -1) {
    failures.push(`${context} missing section end after: ${startNeedle}`);
    return html.slice(start);
  }
  return html.slice(start, end + "</section>".length);
}

function expectEqual(actual, expected, context) {
  if (actual !== expected) failures.push(`${context} expected ${JSON.stringify(expected)} but found ${JSON.stringify(actual)}`);
}

function expectClose(actual, expected, context, epsilon = 0.00000001) {
  const actualNumber = Number(actual);
  const expectedNumber = Number(expected);
  if (!Number.isFinite(actualNumber) || !Number.isFinite(expectedNumber) || Math.abs(actualNumber - expectedNumber) > epsilon) {
    failures.push(`${context} expected ${expectedNumber} but found ${actualNumber}`);
  }
}

function scoreLabel(value) {
  return Number(value).toFixed(1);
}

function percentPointLabel(value) {
  return `${Number(value).toFixed(2)}%`;
}

function signedPercentPointLabel(value) {
  const numeric = Number(value);
  const formatted = `${numeric.toFixed(2)}%`;
  return numeric > 0 ? `+${formatted}` : formatted;
}

function signedPpLabel(value) {
  const numeric = Number(value);
  const formatted = `${numeric.toFixed(2)} pp`;
  return numeric > 0 ? `+${formatted}` : formatted;
}

function htmlText(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function htmlTextVariants(value) {
  const escaped = htmlText(value);
  return [
    String(value),
    escaped,
    escaped.replaceAll("&amp;", "&#38;"),
    escaped.replaceAll("&amp;", "&#x26;"),
    escaped.replaceAll("'", "&#39;"),
    escaped.replaceAll("'", "&#x27;")
  ];
}

function decodeHtmlAttribute(value) {
  return String(value)
    .replaceAll("&quot;", '"')
    .replaceAll("&#34;", '"')
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&#39;", "'")
    .replaceAll("&#x27;", "'")
    .replaceAll("&amp;", "&");
}

function decodeAstroProps(value) {
  function decodeArray(items) {
    return items.map(decodeTuple);
  }
  function decodeObject(item) {
    if (typeof item !== "object" || item === null) return item;
    return Object.fromEntries(Object.entries(item).map(([key, tuple]) => [key, decodeTuple(tuple)]));
  }
  const decoders = {
    0: decodeObject,
    1: decodeArray,
    2: (item) => new RegExp(item),
    3: (item) => new Date(item),
    4: (item) => new Map(decodeArray(item)),
    5: (item) => new Set(decodeArray(item)),
    6: (item) => BigInt(item),
    7: (item) => new URL(item),
    8: (item) => new Uint8Array(item),
    9: (item) => new Uint16Array(item),
    10: (item) => new Uint32Array(item),
    11: (item) => Infinity * item
  };
  function decodeTuple(tuple) {
    const [type, payload] = tuple;
    return Object.hasOwn(decoders, type) ? decoders[type](payload) : undefined;
  }
  return decodeObject(JSON.parse(decodeHtmlAttribute(value)));
}

function allAstroIslandProps(html, componentName, { required = true } = {}) {
  const pattern = new RegExp(
    `<astro-island(?=[^>]*component-url="[^"]*${componentName}[^"]*")[^>]*\\sprops="([^"]*)"`,
    "gs"
  );
  const matches = [...html.matchAll(pattern)];
  if (matches.length === 0) {
    if (required) failures.push(`${componentName} island props were not found`);
    return [];
  }
  const props = [];
  for (const match of matches) {
    try {
      props.push(decodeAstroProps(match[1]));
    } catch (error) {
      failures.push(`${componentName} island props could not be decoded: ${error.message}`);
    }
  }
  return props;
}

function astroIslandProps(html, componentName) {
  return allAstroIslandProps(html, componentName)[0] ?? {};
}

async function dataApiBody(path) {
  const result = await handleDataApiRequest({
    request: new Request(`https://www.capitalbench.org${path}`),
    env: { API_AUTH_REQUIRED: "false" },
    authRepo: createMemoryApiAuthRepository(),
    now: new Date(apiReadModel.generated_at)
  });
  if (!result || result.status !== 200) {
    failures.push(`API docs example path ${path} returned ${result?.status ?? "no result"}`);
    return {};
  }
  return result.body ?? {};
}

function includesJsonField(html, key, value, context) {
  includes(html, htmlText(`"${key}": ${JSON.stringify(value)}`), context);
}

function compactExposurePct(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "0%";
  if (numeric >= 1) return `${numeric.toFixed(1)}%`;
  if (numeric > 0) return `${numeric.toFixed(2)}%`;
  return "0%";
}

function allocationLabels(value) {
  const numeric = Number(value);
  return Number.isInteger(numeric) ? [`${numeric}%`, `${numeric.toFixed(1)}%`] : [`${numeric.toFixed(1)}%`];
}

function modelLabel(modelId) {
  return apiReadModel.models.find((model) => model.model_id === modelId)?.label ?? modelId;
}

function providerLabelForModel(modelId) {
  return apiReadModel.models.find((model) => model.model_id === modelId)?.provider_label ?? modelId;
}

function uniquePortfolioKey(row) {
  return `${row.round_id}:${row.run_id}:${row.model_id}`;
}

function assetDisplay(row) {
  if (!row) return "";
  return row.ticker ? `${row.label} (${row.ticker})` : row.label;
}

function optionDisplay(row) {
  if (!row) return "";
  if (row.is_cash || row.option_id === "CASH") return row.label || row.option_id;
  return assetDisplay(row);
}

function optionShortDisplay(row) {
  if (!row) return "";
  if (row.is_cash || row.option_id === "CASH") return row.label || row.option_id;
  return row.ticker || row.label || row.option_id;
}

function optionDisplayNameForRound(optionId, roundId) {
  const option = roundUniverseOptions(roundId).find((row) => row.option_id === optionId);
  if (!option) return optionId;
  if (option.is_cash) return option.name || optionId;
  return option.symbol ? `${option.name || optionId} (${option.symbol})` : option.name || optionId;
}

function allocationPctLabel(value) {
  const numeric = Number(value);
  return Number.isInteger(numeric) ? `${numeric}%` : `${numeric.toFixed(1)}%`;
}

function publicPrice(value) {
  if (value === null || value === undefined || value === "") return "";
  const numeric = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(numeric)) return "";
  return numeric.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function publicPriceSource(value) {
  const normalized = String(value ?? "").trim().toLowerCase();
  if (!normalized) return "";
  if (normalized === "adj_close" || normalized === "adjclose" || normalized.includes("adjusted")) return "Adjusted close";
  if (normalized === "close") return "Close";
  if (normalized.includes("tiingo")) return "Tiingo adjusted close";
  if (normalized.includes("yahoo")) return "Yahoo adjusted close";
  return String(value).replaceAll("_", " ");
}

function publicRoundStatus(statusOrRound) {
  if (statusOrRound && typeof statusOrRound === "object") return renderedRoundStatus(statusOrRound);
  return statusOrRound === "active" ? "pending" : statusOrRound;
}

function publicRoundStatusLabel(statusOrRound) {
  const status = publicRoundStatus(statusOrRound);
  if (status === "resolved") return "scored";
  if (status === "active") return "pending";
  if (status === "overdue") return "resolution due";
  return status;
}

function average(values) {
  return values.length ? values.reduce((total, value) => total + value, 0) / values.length : 0;
}

function averageOrNull(values) {
  return values.length ? values.reduce((total, value) => total + value, 0) / values.length : null;
}

function expectedScorecardData(track) {
  const cumulative = buildCumulativeLeaderboardData(apiReadModel, track);
  const roundIds = cumulative.comparison.comparison_round_ids;
  const byRound = new Map();
  for (const roundId of roundIds) {
    const rows = apiReadModel.results.filter((row) => row.track === track && row.round_id === roundId);
    if (rows.length > 0) byRound.set(roundId, rows);
  }

  const benchmarkReturns = [];
  const benchmarkScores = [];
  const maxPossibleReturns = [];
  for (const roundId of roundIds) {
    const row = byRound.get(roundId)?.[0];
    if (!row) continue;
    if (typeof row.benchmark_return_pct === "number") benchmarkReturns.push(row.benchmark_return_pct);
    if (typeof row.max_possible_return_pct === "number") maxPossibleReturns.push(row.max_possible_return_pct);
    const benchmarkScore = capitalBenchScore(row.benchmark_return_pct, row.max_possible_return_pct);
    if (typeof benchmarkScore === "number") benchmarkScores.push(benchmarkScore);
  }

  const eligibleModels = cumulative.data.filter((row) => row.is_rank_eligible);
  const provisionalModels = cumulative.data.filter((row) => !row.is_rank_eligible);
  const topReturnModel = [...eligibleModels].sort(
    (left, right) =>
      Number(right.portfolio_return_pct ?? -Infinity) - Number(left.portfolio_return_pct ?? -Infinity) ||
      String(left.label).localeCompare(String(right.label))
  )[0];

  return {
    cumulative,
    averageRows: [
      ...eligibleModels.map((row) => ({
        key: row.model_id,
        label: row.label,
        value: row.portfolio_return_pct,
        testsIncluded: row.tests_included,
        testsRequired: row.tests_required,
        isRankEligible: row.is_rank_eligible
      })),
      ...(benchmarkReturns.length
        ? [
            {
              key: "sp500",
              label: "S&P 500",
              value: average(benchmarkReturns),
              testsIncluded: benchmarkReturns.length,
              testsRequired: roundIds.length,
              isRankEligible: benchmarkReturns.length === roundIds.length
            }
          ]
        : []),
      ...(maxPossibleReturns.length
        ? [
            {
              key: "max-possible",
              label: "Max possible",
              value: average(maxPossibleReturns),
              testsIncluded: maxPossibleReturns.length,
              testsRequired: roundIds.length,
              isRankEligible: true
            }
          ]
        : [])
    ],
    normalizedRows: [
      ...cumulative.data.map((row) => ({
        key: row.model_id,
        label: row.label,
        value: row.capitalbench_score,
        averageReturn: row.portfolio_return_pct,
        testsIncluded: row.tests_included,
        testsRequired: row.tests_required,
        isRankEligible: row.is_rank_eligible
      })),
      ...(benchmarkScores.length
        ? [
            {
              key: "sp500",
              label: "S&P 500",
              value: cumulativeCapitalBenchScore(benchmarkReturns, maxPossibleReturns),
              averageReturn: average(benchmarkReturns),
              testsIncluded: benchmarkScores.length,
              testsRequired: roundIds.length,
              isRankEligible: benchmarkScores.length === roundIds.length
            }
          ]
        : []),
      ...(maxPossibleReturns.length
        ? [
            {
              key: "max-possible",
              label: "Max possible",
              value: 100,
              averageReturn: average(maxPossibleReturns),
              testsIncluded: maxPossibleReturns.length,
              testsRequired: roundIds.length,
              isRankEligible: true
            }
          ]
        : [])
    ],
    provisionalModels,
    topReturnModel
  };
}

function cumulativeLeaderScoreAuditText(track, leader) {
  if (!leader) return "";
  const rows = apiReadModel.results.filter((row) => row.track === track && row.model_id === leader.model_id);
  const totalReturn = rows.reduce((total, row) => total + row.portfolio_return_pct, 0);
  const totalOracle = rows.reduce((total, row) => total + row.max_possible_return_pct, 0);
  return `${leader.label} ${scoreLabel(leader.capitalbench_score)} = ${percentPointLabel(totalReturn)} total return / ${percentPointLabel(totalOracle)} oracle return × 100.`;
}

const benchmarkSetsData = buildBenchmarkSetsData(apiReadModel);

function featuredBenchmarkSetForTrack(track) {
  const sets = benchmarkSetsData.sets.filter((set) => set.track === track);
  return (
    sets.find((set) => set.is_current) ??
    [...sets].sort(
      (left, right) =>
        right.comparison.comparison_round_count - left.comparison.comparison_round_count ||
        String(right.started_at ?? "").localeCompare(String(left.started_at ?? ""))
    )[0] ??
    null
  );
}

function benchmarkSetLeaderScoreAuditText(set) {
  const leader = set?.leader;
  if (!leader) return "";
  return `${leader.label} ${scoreLabel(leader.capitalbench_score)} = ${percentPointLabel(leader.total_portfolio_return_pct)} total return / ${percentPointLabel(leader.total_max_possible_return_pct)} oracle return × 100.`;
}

function shortDate(value) {
  if (!value) return "n/a";
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  if (!year || !month || !day) return value.slice(0, 10);
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month - 1, day))
  );
}

function buildActiveExposureSummary() {
  const activeAllocations = apiReadModel.allocations.filter(
    (row) => isRenderedPendingRow(row) && ["weekly", "monthly"].includes(row.track)
  );
  const portfolioKeys = new Set(activeAllocations.map(uniquePortfolioKey));
  const trackPortfolioKeys = {
    weekly: new Set(activeAllocations.filter((row) => row.track === "weekly").map(uniquePortfolioKey)),
    monthly: new Set(activeAllocations.filter((row) => row.track === "monthly").map(uniquePortfolioKey))
  };
  const assets = new Map();

  for (const row of activeAllocations) {
    const existing =
      assets.get(row.option_id) ??
      {
        option_id: row.option_id,
        label: row.label,
        ticker: row.ticker,
        total_bps: 0,
        portfolios: new Set(),
        track_bps: { weekly: 0, monthly: 0 }
      };
    existing.total_bps += row.allocation_bps;
    existing.portfolios.add(uniquePortfolioKey(row));
    existing.track_bps[row.track] += row.allocation_bps;
    assets.set(row.option_id, existing);
  }

  const denominator = portfolioKeys.size * 10_000;
  const roundIdsByTrack = {
    weekly: new Set(activeAllocations.filter((row) => row.track === "weekly").map((row) => row.round_id)),
    monthly: new Set(activeAllocations.filter((row) => row.track === "monthly").map((row) => row.round_id))
  };
  const latestByTrack = Object.fromEntries(
    Object.entries(roundIdsByTrack).map(([track, roundIds]) => [
      track,
      apiReadModel.rounds
        .filter((round) => roundIds.has(round.round_id))
        .sort((left, right) => roundSortKey(right).localeCompare(roundSortKey(left)))[0]
    ])
  );
  const rows = Array.from(assets.values())
    .map((row) => ({
      ...row,
      exposure_pct: denominator > 0 ? (row.total_bps / denominator) * 100 : 0,
      weekly_share_pct:
        trackPortfolioKeys.weekly.size > 0 ? (row.track_bps.weekly / (trackPortfolioKeys.weekly.size * 10_000)) * 100 : 0,
      monthly_share_pct:
        trackPortfolioKeys.monthly.size > 0 ? (row.track_bps.monthly / (trackPortfolioKeys.monthly.size * 10_000)) * 100 : 0
    }))
    .sort((left, right) => right.exposure_pct - left.exposure_pct);

  return {
    portfolio_count: portfolioKeys.size,
    active_round_count: new Set(activeAllocations.map((row) => row.round_id)).size,
    weekly_round_count: roundIdsByTrack.weekly.size,
    monthly_round_count: roundIdsByTrack.monthly.size,
    latest_by_track: latestByTrack,
    rows
  };
}

function latestLiveRows() {
  const latestByPortfolio = new Map();
  for (const row of apiReadModel.interim_performance ?? []) {
    if (!isRenderedPendingRow(row)) continue;
    if (row.published === false) continue;
    if (typeof row.model_return_pct !== "number" || typeof row.sp500_return_pct !== "number" || typeof row.alpha_pp !== "number") continue;
    if (row.days_elapsed <= 0 || row.target_date <= row.entry_date || row.target_date >= row.exit_date) continue;
    const key = uniquePortfolioKey(row);
    const existing = latestByPortfolio.get(key);
    if (!existing || row.target_date > existing.target_date || (row.target_date === existing.target_date && row.price_date > existing.price_date)) {
      latestByPortfolio.set(key, row);
    }
  }
  return Array.from(latestByPortfolio.values());
}

function buildLivePerformanceSummary() {
  const rows = latestLiveRows();
  const byModel = new Map();
  const benchmarkByRound = new Map();

  for (const row of rows) {
    const existing =
      byModel.get(row.model_id) ??
      {
        model_id: row.model_id,
        provider: row.provider,
        returns: [],
        benchmark_returns: [],
        alphas: [],
        round_ids: new Set(),
        latest_price_date: ""
      };
    existing.returns.push(row.model_return_pct);
    existing.benchmark_returns.push(row.sp500_return_pct);
    existing.alphas.push(row.alpha_pp);
    existing.round_ids.add(row.round_id);
    existing.latest_price_date = row.price_date > existing.latest_price_date ? row.price_date : existing.latest_price_date;
    byModel.set(row.model_id, existing);

    const roundKey = `${row.round_id}:${row.run_id}`;
    const benchmark = benchmarkByRound.get(roundKey);
    if (!benchmark || row.target_date > benchmark.target_date) benchmarkByRound.set(roundKey, row);
  }

  const modelRows = Array.from(byModel.values())
    .map((row) => ({
      model_id: row.model_id,
      label: modelLabel(row.model_id),
      return_pct: average(row.returns),
      benchmark_return_pct: average(row.benchmark_returns),
      alpha_pp: average(row.alphas),
      open_round_count: row.round_ids.size,
      latest_price_date: row.latest_price_date
    }))
    .sort(
      (left, right) =>
        right.return_pct - left.return_pct ||
        right.alpha_pp - left.alpha_pp ||
        left.label.localeCompare(right.label)
    );

  const benchmarkRows = Array.from(benchmarkByRound.values());
  const latestPriceDate = rows.reduce((latest, row) => (row.price_date > latest ? row.price_date : latest), "");

  return {
    modelRows,
    benchmark_return_pct: average(benchmarkRows.map((row) => row.sp500_return_pct)),
    benchmark_round_count: benchmarkRows.length,
    latest_price_date: latestPriceDate,
    open_round_count: new Set(rows.map((row) => row.round_id)).size,
    next_final_date:
      rows
        .map((row) => row.exit_date)
        .filter((date) => date && (!latestPriceDate || date > latestPriceDate))
        .sort()[0] ?? ""
  };
}

function validateLivePerformanceIsland(html) {
  const props = astroIslandProps(html, "LivePerformanceChart");
  const pageRows = Array.isArray(props.rows) ? props.rows : [];
  const pageOpenRoundCounts = props.openRoundCounts ?? {};
  const expectedRows = (apiReadModel.interim_performance ?? []).filter((row) => isRenderedPendingRow(row));
  const activeRounds = apiReadModel.rounds.filter((round) => isRenderedPendingRound(round));
  const expectedOpenRoundCounts = {
    all: activeRounds.length,
    weekly: activeRounds.filter((round) => round.track === "weekly").length,
    monthly: activeRounds.filter((round) => round.track === "monthly").length
  };
  expectEqual(pageRows.length, expectedRows.length, "live dashboard live performance island row count");
  expectEqual(pageOpenRoundCounts.all, expectedOpenRoundCounts.all, "live dashboard live performance all open round count");
  expectEqual(pageOpenRoundCounts.weekly, expectedOpenRoundCounts.weekly, "live dashboard live performance weekly open round count");
  expectEqual(pageOpenRoundCounts.monthly, expectedOpenRoundCounts.monthly, "live dashboard live performance monthly open round count");

  const pageByKey = new Map(
    pageRows.map((row) => [`${row.round_id}:${row.run_id}:${row.model_id}:${row.target_date}:${row.price_date}`, row])
  );
  for (const expected of expectedRows) {
    const key = `${expected.round_id}:${expected.run_id}:${expected.model_id}:${expected.target_date}:${expected.price_date}`;
    const actual = pageByKey.get(key);
    if (!actual) {
      failures.push(`homepage live performance island missing row ${key}`);
      continue;
    }
    expectEqual(actual.round_id, expected.round_id, `homepage live performance ${key} round_id`);
    expectEqual(actual.run_id, expected.run_id, `homepage live performance ${key} run_id`);
    expectEqual(actual.model_id, expected.model_id, `homepage live performance ${key} model_id`);
    expectEqual(actual.provider, expected.provider, `homepage live performance ${key} provider`);
    expectEqual(actual.target_date, expected.target_date, `homepage live performance ${key} target_date`);
    expectEqual(actual.price_date, expected.price_date, `homepage live performance ${key} price_date`);
    expectEqual(actual.days_elapsed, expected.days_elapsed, `homepage live performance ${key} days_elapsed`);
    expectEqual(actual.selected_option_id, expected.selected_option_id, `homepage live performance ${key} selected option`);
    expectEqual(actual.holding_count, expected.holding_count, `homepage live performance ${key} holding count`);
    expectEqual(actual.price_status, expected.price_status, `homepage live performance ${key} price status`);
    expectEqual(actual.published, expected.published, `homepage live performance ${key} published`);
    expectEqual(actual.track, expected.track, `homepage live performance ${key} track`);
    expectEqual(actual.status, "pending", `homepage live performance ${key} local status`);
    expectEqual(actual.entry_date, expected.entry_date, `homepage live performance ${key} entry date`);
    expectEqual(actual.exit_date, expected.exit_date, `homepage live performance ${key} exit date`);
    expectClose(actual.model_return, expected.model_return_pct / 100, `homepage live performance ${key} model return`);
    expectClose(actual.sp500_return, expected.sp500_return_pct / 100, `homepage live performance ${key} S&P 500 return`);
    expectClose(actual.alpha_vs_sp500, expected.alpha_pp / 100, `homepage live performance ${key} alpha`);
  }

  for (const actual of pageRows) {
    const key = `${actual.round_id}:${actual.run_id}:${actual.model_id}:${actual.target_date}:${actual.price_date}`;
    if (!expectedRows.some((row) => `${row.round_id}:${row.run_id}:${row.model_id}:${row.target_date}:${row.price_date}` === key)) {
      failures.push(`live dashboard live performance island has unexpected row ${key}`);
    }
  }
}

function validateActiveExposureIsland(html) {
  function effectiveActualAllocations(submission) {
    const rawAllocations = Array.isArray(submission.portfolio) ? submission.portfolio : [];
    if (rawAllocations.length > 0) return rawAllocations;
    if (!submission.selected_option_id) return [];
    return [
      {
        option_id: submission.selected_option_id,
        allocation_pct: 100,
        allocation_bps: 10000
      }
    ];
  }
  function allocationStats(allocations) {
    return {
      max_allocation_bps: allocations.length ? Math.max(...allocations.map((allocation) => allocation.allocation_bps ?? 0)) : 0,
      cash_allocation_bps: allocations
        .filter((allocation) => String(allocation.option_id).toUpperCase() === "CASH")
        .reduce((total, allocation) => total + Number(allocation.allocation_bps ?? 0), 0),
      benchmark_allocation_bps: allocations
        .filter((allocation) => String(allocation.option_id).toUpperCase() === "SP500")
        .reduce((total, allocation) => total + Number(allocation.allocation_bps ?? 0), 0)
    };
  }
  const props = astroIslandProps(html, "ActiveExposureMap");
  const pageRounds = Array.isArray(props.rounds) ? props.rounds : [];
  const expectedRounds = apiReadModel.rounds.filter(
    (round) => isRenderedPendingRound(round) && ["weekly", "monthly"].includes(round.track) && round.official_run_id
  );
  expectEqual(pageRounds.length, expectedRounds.length, "live dashboard active exposure island round count");

  const pageByRoundId = new Map(pageRounds.map((item) => [item.round?.round_id, item]));
  for (const expectedRound of expectedRounds) {
    const actualRound = pageByRoundId.get(expectedRound.round_id);
    if (!actualRound) {
      failures.push(`live dashboard active exposure island missing round ${expectedRound.round_id}`);
      continue;
    }
    expectEqual(actualRound.track, expectedRound.track, `homepage active exposure ${expectedRound.round_id} track`);
    expectEqual(actualRound.round.round_id, expectedRound.round_id, `homepage active exposure ${expectedRound.round_id} round_id`);
    expectEqual(actualRound.round.title, expectedRound.title, `homepage active exposure ${expectedRound.round_id} title`);
    expectEqual(actualRound.round.entry_date, expectedRound.entry_date, `homepage active exposure ${expectedRound.round_id} entry date`);
    expectEqual(actualRound.round.exit_date, expectedRound.exit_date, `homepage active exposure ${expectedRound.round_id} exit date`);
    expectEqual(actualRound.round.status, "pending", `homepage active exposure ${expectedRound.round_id} local status`);
    expectEqual(actualRound.round.official_run_id, expectedRound.official_run_id, `homepage active exposure ${expectedRound.round_id} official run`);

    const expectedPortfolios = apiReadModel.portfolios
      .filter((portfolio) => portfolio.round_id === expectedRound.round_id && portfolio.run_id === expectedRound.official_run_id)
      .sort((left, right) => left.model_id.localeCompare(right.model_id));
    const actualSubmissions = [...(actualRound.submissions ?? [])].sort((left, right) => left.model_id.localeCompare(right.model_id));
    expectEqual(actualSubmissions.length, expectedPortfolios.length, `homepage active exposure ${expectedRound.round_id} submission count`);

    const actualSubmissionByModel = new Map(actualSubmissions.map((submission) => [submission.model_id, submission]));
    for (const expectedPortfolio of expectedPortfolios) {
      const actualSubmission = actualSubmissionByModel.get(expectedPortfolio.model_id);
      const context = `homepage active exposure ${expectedRound.round_id} ${expectedPortfolio.model_id}`;
      if (!actualSubmission) {
        failures.push(`${context} missing submission`);
        continue;
      }
      expectEqual(actualSubmission.round_id, expectedPortfolio.round_id, `${context} round_id`);
      expectEqual(actualSubmission.run_id, expectedPortfolio.run_id, `${context} run_id`);
      expectEqual(actualSubmission.provider, expectedPortfolio.provider, `${context} provider`);
      expectEqual(actualSubmission.selected_option_id, expectedPortfolio.selected_option_id, `${context} selected option`);
      expectEqual(actualSubmission.holding_count, expectedPortfolio.holding_count, `${context} holding count`);
      const expectedStats = allocationStats(expectedPortfolio.allocations);
      expectEqual(actualSubmission.max_allocation_bps, expectedStats.max_allocation_bps, `${context} max allocation`);
      expectEqual(actualSubmission.cash_allocation_bps, expectedStats.cash_allocation_bps, `${context} cash allocation`);
      expectEqual(actualSubmission.benchmark_allocation_bps, expectedStats.benchmark_allocation_bps, `${context} benchmark allocation`);

      const actualAllocations = new Map(effectiveActualAllocations(actualSubmission).map((allocation) => [allocation.option_id, allocation]));
      expectEqual(actualAllocations.size, expectedPortfolio.allocations.length, `${context} allocation count`);
      for (const expectedAllocation of expectedPortfolio.allocations) {
        const actualAllocation = actualAllocations.get(expectedAllocation.option_id);
        const allocationContext = `${context} allocation ${expectedAllocation.option_id}`;
        if (!actualAllocation) {
          failures.push(`${allocationContext} missing`);
          continue;
        }
        expectClose(actualAllocation.allocation_pct, expectedAllocation.allocation_pct, `${allocationContext} pct`);
        expectEqual(actualAllocation.allocation_bps, expectedAllocation.allocation_bps, `${allocationContext} bps`);
      }
    }

    const expectedOptions = roundUniverseOptions(expectedRound.round_id);
    const actualOptions = [...(actualRound.options ?? [])].sort((left, right) => left.sort_order - right.sort_order);
    expectEqual(actualOptions.length, expectedOptions.length, `homepage active exposure ${expectedRound.round_id} option count`);
    const actualOptionById = new Map(actualOptions.map((option) => [option.option_id, option]));
    for (const expectedOption of expectedOptions) {
      const actualOption = actualOptionById.get(expectedOption.option_id);
      const optionContext = `homepage active exposure ${expectedRound.round_id} option ${expectedOption.option_id}`;
      if (!actualOption) {
        failures.push(`${optionContext} missing`);
        continue;
      }
      expectEqual(actualOption.name, expectedOption.name, `${optionContext} name`);
      expectEqual(actualOption.symbol, expectedOption.symbol, `${optionContext} symbol`);
      expectEqual(actualOption.asset_class, expectedOption.asset_class, `${optionContext} asset class`);
      expectEqual(actualOption.option_group, expectedOption.option_group, `${optionContext} option group`);
      expectEqual(actualOption.risk_bucket, expectedOption.risk_bucket, `${optionContext} risk bucket`);
      expectEqual(actualOption.is_cash, expectedOption.is_cash, `${optionContext} cash flag`);
      expectEqual(actualOption.is_benchmark, expectedOption.is_benchmark, `${optionContext} benchmark flag`);
      expectEqual(actualOption.sort_order, expectedOption.sort_order, `${optionContext} sort order`);
    }
  }

  for (const actualRound of pageRounds) {
    if (!expectedRounds.some((round) => round.round_id === actualRound.round?.round_id)) {
      failures.push(`live dashboard active exposure island has unexpected round ${actualRound.round?.round_id}`);
    }
  }
}

function effectiveSerializedAllocations(submission) {
  const rawAllocations = Array.isArray(submission?.portfolio) ? submission.portfolio : [];
  if (rawAllocations.length > 0) return rawAllocations;
  if (!submission?.selected_option_id) return [];
  return [
    {
      option_id: submission.selected_option_id,
      allocation_pct: 100,
      allocation_bps: 10000
    }
  ];
}

function assertLeaderboardRows(actualRows, expectedRows, context) {
  expectEqual(actualRows.length, expectedRows.length, `${context} row count`);
  const actualByModel = new Map(actualRows.map((row) => [row.model_id, row]));
  for (const expected of expectedRows) {
    const actual = actualByModel.get(expected.model_id);
    const rowContext = `${context} ${expected.model_id}`;
    if (!actual) {
      failures.push(`${rowContext} missing`);
      continue;
    }
    expectEqual(actual.round_id, expected.round_id, `${rowContext} round_id`);
    expectEqual(actual.run_id, expected.run_id, `${rowContext} run_id`);
    expectEqual(actual.provider, expected.provider, `${rowContext} provider`);
    expectEqual(actual.selected_option_id, expected.selected_option_id, `${rowContext} selected option`);
    expectEqual(Number(actual.holding_count ?? 1), Number(expected.holding_count ?? 1), `${rowContext} holding count`);
    expectClose(actual.portfolio_return ?? actual.selected_asset_return, expected.portfolio_return_pct / 100, `${rowContext} portfolio return`);
    expectClose(actual.selected_asset_return, expected.selected_asset_return_pct / 100, `${rowContext} selected asset return`);
    expectClose(actual.sp500_return, expected.benchmark_return_pct / 100, `${rowContext} S&P 500 return`);
    expectClose(actual.alpha_vs_sp500, expected.alpha_pp / 100, `${rowContext} alpha`);
    expectClose(actual.regret_vs_best_option, expected.regret_vs_best_option_pct / 100, `${rowContext} regret`);
  }
}

function validateLeaderboardTableIsland(html, round, context) {
  const expectedRows = apiReadModel.results
    .filter((row) => row.round_id === round.round_id && row.run_id === round.official_run_id)
    .sort((left, right) => left.rank - right.rank);
  const islands = allAstroIslandProps(html, "LeaderboardTable", { required: expectedRows.length > 0 });
  const island = islands.find((props) => (props.fallbackRows ?? []).some((row) => row.round_id === round.round_id));
  if (expectedRows.length === 0) {
    if (island && (island.fallbackRows ?? []).length > 0) failures.push(`${context} has leaderboard rows for an unscored round`);
    return;
  }
  if (!island) {
    failures.push(`${context} LeaderboardTable island for ${round.round_id} was not found`);
    return;
  }
  assertLeaderboardRows(island.fallbackRows ?? [], expectedRows, `${context} LeaderboardTable fallbackRows`);
}

function validateOfficialPicksIsland(html, round, context) {
  const expectedPortfolios = apiReadModel.portfolios
    .filter((portfolio) => portfolio.round_id === round.round_id && portfolio.run_id === round.official_run_id)
    .sort((left, right) => left.model_id.localeCompare(right.model_id));
  const islands = allAstroIslandProps(html, "OfficialPicksTable", { required: expectedPortfolios.length > 0 });
  const island = islands.find((props) => props.roundId === round.round_id && props.runId === round.official_run_id);
  if (!island) {
    if (expectedPortfolios.length > 0) failures.push(`${context} OfficialPicksTable island for ${round.round_id} was not found`);
    return;
  }
  const actualRows = [...(island.fallbackRows ?? [])].sort((left, right) => left.model_id.localeCompare(right.model_id));
  expectEqual(actualRows.length, expectedPortfolios.length, `${context} OfficialPicksTable row count`);
  const actualByModel = new Map(actualRows.map((row) => [row.model_id, row]));
  for (const expected of expectedPortfolios) {
    const actual = actualByModel.get(expected.model_id);
    const rowContext = `${context} OfficialPicksTable ${expected.model_id}`;
    if (!actual) {
      failures.push(`${rowContext} missing`);
      continue;
    }
    expectEqual(actual.round_id, expected.round_id, `${rowContext} round_id`);
    expectEqual(actual.run_id, expected.run_id, `${rowContext} run_id`);
    expectEqual(actual.provider, expected.provider, `${rowContext} provider`);
    expectEqual(actual.selected_option_id, expected.selected_option_id, `${rowContext} selected option`);
    expectEqual(Number(actual.holding_count ?? 1), Number(expected.holding_count ?? 1), `${rowContext} holding count`);

    const actualAllocations = new Map(effectiveSerializedAllocations(actual).map((allocation) => [allocation.option_id, allocation]));
    expectEqual(actualAllocations.size, expected.allocations.length, `${rowContext} allocation count`);
    for (const expectedAllocation of expected.allocations) {
      const actualAllocation = actualAllocations.get(expectedAllocation.option_id);
      const allocationContext = `${rowContext} allocation ${expectedAllocation.option_id}`;
      if (!actualAllocation) {
        failures.push(`${allocationContext} missing`);
        continue;
      }
      expectClose(actualAllocation.allocation_pct ?? Number(actualAllocation.allocation_bps ?? 0) / 100, expectedAllocation.allocation_pct, `${allocationContext} pct`);
      expectClose(actualAllocation.allocation_bps ?? Number(actualAllocation.allocation_pct ?? 0) * 100, expectedAllocation.allocation_bps, `${allocationContext} bps`);
    }
  }

  const expectedOptions = roundUniverseOptions(round.round_id);
  const actualOptions = island.options ?? [];
  if (actualOptions.length > 0) {
    expectEqual(actualOptions.length, expectedOptions.length, `${context} OfficialPicksTable option count`);
  }
}

function validateRoundPerformanceIsland(html, round, context) {
  const expectedRows = (apiReadModel.interim_performance ?? [])
    .filter((row) => row.round_id === round.round_id && row.run_id === round.official_run_id)
    .sort((left, right) => left.target_date.localeCompare(right.target_date) || left.model_id.localeCompare(right.model_id));
  const islands = allAstroIslandProps(html, "RoundPerformanceChart", { required: round.status !== "resolved" && expectedRows.length > 0 });
  const island = islands.find((props) => props.roundId === round.round_id && props.runId === round.official_run_id);
  if (round.status === "resolved") {
    if (island) failures.push(`${context} has a live performance island after resolution`);
    return;
  }
  if (!island) {
    if (expectedRows.length > 0) failures.push(`${context} RoundPerformanceChart island for ${round.round_id} was not found`);
    return;
  }
  const actualRows = island.fallbackRows ?? [];
  expectEqual(actualRows.length, expectedRows.length, `${context} RoundPerformanceChart row count`);
  const actualByKey = new Map(actualRows.map((row) => [`${row.model_id}:${row.target_date}`, row]));
  for (const expected of expectedRows) {
    const key = `${expected.model_id}:${expected.target_date}`;
    const actual = actualByKey.get(key);
    const rowContext = `${context} RoundPerformanceChart ${key}`;
    if (!actual) {
      failures.push(`${rowContext} missing`);
      continue;
    }
    expectEqual(actual.provider, expected.provider, `${rowContext} provider`);
    expectEqual(actual.price_date, expected.price_date, `${rowContext} price date`);
    expectEqual(Number(actual.days_elapsed), Number(expected.days_elapsed), `${rowContext} days elapsed`);
    expectEqual(actual.selected_option_id, expected.selected_option_id, `${rowContext} selected option`);
    expectEqual(Number(actual.holding_count ?? 1), Number(expected.holding_count ?? 1), `${rowContext} holding count`);
    expectClose(actual.model_return, expected.model_return_pct / 100, `${rowContext} model return`);
    expectClose(actual.sp500_return, expected.sp500_return_pct / 100, `${rowContext} S&P 500 return`);
    expectClose(actual.alpha_vs_sp500, expected.alpha_pp / 100, `${rowContext} alpha`);
  }
}

function assertRowsByJson(actualRows, expectedRows, context) {
  expectEqual(actualRows.length, expectedRows.length, `${context} row count`);
  for (let index = 0; index < expectedRows.length; index += 1) {
    const actual = actualRows[index];
    const expected = expectedRows[index];
    if (!actual) continue;
    for (const [field, expectedValue] of Object.entries(expected)) {
      const actualValue = actual[field];
      const rowContext = `${context} row ${index + 1} ${field}`;
      if (typeof expectedValue === "number") {
        expectClose(actualValue, expectedValue, rowContext);
      } else {
        expectEqual(actualValue ?? "", expectedValue ?? "", rowContext);
      }
    }
  }
}

function stripUndefined(value) {
  if (Array.isArray(value)) return value.map(stripUndefined);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, item]) => item !== undefined)
        .map(([key, item]) => [key, stripUndefined(item)])
    );
  }
  return value;
}

function assertJsonEqual(actual, expected, context) {
  const actualJson = JSON.stringify(stripUndefined(actual));
  const expectedJson = JSON.stringify(stripUndefined(expected));
  if (actualJson !== expectedJson) {
    failures.push(`${context} serialized data mismatch`);
  }
}

function tableIslandByLabel(html, label, context) {
  const islands = allAstroIslandProps(html, "TableIsland", { required: false });
  const island = islands.find((props) => props.tableLabel === label);
  if (!island) failures.push(`${context} TableIsland '${label}' was not found`);
  return island;
}

function expectedResultReturnTableRows(round) {
  return apiReadModel.returns
    .filter((row) => row.round_id === round.round_id && row.run_id === round.official_run_id)
    .sort((left, right) => left.rank - right.rank)
    .slice(0, 12)
    .map((row) => ({
      rank: row.rank,
      option_label: optionDisplayNameForRound(row.option_id, round.round_id),
      symbol: row.ticker,
      return: percentPointLabel(row.return_pct),
      entry_price: publicPrice(row.entry_price),
      exit_price: publicPrice(row.exit_price)
    }));
}

function expectedAttributionTableRows(round) {
  const returnByOption = new Map(
    apiReadModel.returns
      .filter((row) => row.round_id === round.round_id && row.run_id === round.official_run_id)
      .map((row) => [row.option_id, row.return_pct])
  );
  return apiReadModel.allocations
    .filter((row) => row.round_id === round.round_id && row.run_id === round.official_run_id)
    .sort((left, right) => left.model_id.localeCompare(right.model_id) || left.allocation_rank - right.allocation_rank)
    .map((row) => {
      const optionReturn = returnByOption.get(row.option_id) ?? 0;
      return {
        model: modelLabel(row.model_id),
        option_label: optionDisplayNameForRound(row.option_id, round.round_id),
        allocation: allocationPctLabel(row.allocation_pct),
        option_return: percentPointLabel(optionReturn),
        contribution: percentPointLabel((row.allocation_pct / 100) * optionReturn)
      };
    });
}

function expectedPriceTableRows(round) {
  const returns = apiReadModel.returns
    .filter((row) => row.round_id === round.round_id && row.run_id === round.official_run_id)
    .sort((left, right) => left.rank - right.rank);
  if (returns.length > 0) {
    const entryById = new Map(roundPriceRows(round.round_id, "entry").map((row) => [row.option_id, row]));
    const exitById = new Map(roundPriceRows(round.round_id, "exit").map((row) => [row.option_id, row]));
    return returns.map((row) => ({
      option_label: optionDisplayNameForRound(row.option_id, round.round_id),
      symbol: row.ticker,
      entry_date: entryById.get(row.option_id)?.date ?? "",
      entry_price: publicPrice(row.entry_price),
      exit_date: exitById.get(row.option_id)?.date ?? "",
      exit_price: publicPrice(row.exit_price),
      return: percentPointLabel(row.return_pct),
      source: publicPriceSource(row.exit_price_source || row.entry_price_source)
    }));
  }
  return roundPriceRows(round.round_id, "entry").map((row) => ({
    option_label: optionDisplayNameForRound(row.option_id, round.round_id),
    symbol: row.symbol,
    entry_date: row.date,
    entry_price: publicPrice(row.price),
    source: publicPriceSource(row.source)
  }));
}

function expectedHashRows(round) {
  const proof = apiReadModel.proof.find((row) => row.round_id === round.round_id && row.run_id === round.official_run_id);
  return Object.entries(proof?.hashes?.files ?? {}).map(([path, sha256]) => ({ path, sha256 }));
}

function validateRoundTableIslands(html, round, context) {
  const priceLabel = round.status === "resolved" ? "Scoring prices" : "Starting prices";
  const priceTable = tableIslandByLabel(html, priceLabel, context);
  if (priceTable) assertRowsByJson(priceTable.rows ?? [], expectedPriceTableRows(round), `${context} ${priceLabel}`);

  if (round.status === "resolved") {
    const expectedReturns = expectedResultReturnTableRows(round);
    const returnsTable = tableIslandByLabel(html, "Realized asset returns", context);
    if (returnsTable) assertRowsByJson(returnsTable.rows ?? [], expectedReturns, `${context} realized asset returns`);

    const expectedAttribution = expectedAttributionTableRows(round);
    if (expectedAttribution.length > 0) {
      const attributionTable = tableIslandByLabel(html, "Portfolio attribution", context);
      if (attributionTable) assertRowsByJson(attributionTable.rows ?? [], expectedAttribution, `${context} portfolio attribution`);
    }
  }

  const hashIsland = allAstroIslandProps(html, "HashTable", { required: false })[0];
  if (!hashIsland) {
    failures.push(`${context} HashTable island was not found`);
  } else {
    assertRowsByJson(hashIsland.rows ?? [], expectedHashRows(round), `${context} hash table`);
  }
}

function validateRoundsIndexIsland(html) {
  const island = allAstroIslandProps(html, "RoundsTable", { required: true })[0];
  if (!island) return;
  expectEqual(island.initialSortKey, "decision_deadline_utc", "rounds index initial sort key");
  expectEqual(island.initialSortDirection, "desc", "rounds index initial sort direction");
  const expectedRows = apiReadModel.rounds.map((round) => ({
    round_id: round.round_id,
    title: round.title,
    description: round.description,
    decision_date: round.decision_date,
    decision_deadline_utc: round.decision_deadline_utc,
    horizon: round.horizon,
    horizon_days: round.horizon_days,
    entry_date: round.entry_date,
    exit_date: round.exit_date,
    status: publicRoundStatus(round),
    methodology_version: round.methodology_version,
    universe_version: round.universe_version,
    submission_format: round.submission_format,
    official_run_id: round.official_run_id
  })).sort((left, right) => right.decision_deadline_utc.localeCompare(left.decision_deadline_utc));
  assertRowsByJson(island.fallbackRows ?? [], expectedRows, "rounds index RoundsTable fallbackRows");
}

function validateUniverseTableIsland(html) {
  const island = allAstroIslandProps(html, "UniverseTable", { required: true })[0];
  if (!island) return;
  const latest = loadUniverseVersions()[0];
  const expectedRows = (latest?.rows ?? []).map((row) => ({
    option_id: row.option_id,
    name: row.label,
    symbol: row.ticker,
    asset_class: row.asset_class,
    option_group: row.category,
    risk_bucket: row.risk_bucket,
    is_cash: row.is_cash,
    is_benchmark: row.is_benchmark,
    sort_order: row.sort_order
  }));
  assertRowsByJson(island.fallbackRows ?? [], expectedRows, "universe page UniverseTable fallbackRows");
  expectEqual(island.disableRemote, true, "universe page UniverseTable remote override disabled");
}

function roundSortKey(round) {
  return `${round.exit_date ?? ""}:${round.decision_deadline_utc ?? ""}:${round.round_id ?? ""}`;
}

function dateLabel(value) {
  const date = new Date(`${String(value).slice(0, 10)}T00:00:00Z`);
  if (!Number.isFinite(date.getTime())) return String(value).slice(0, 10);
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" }).format(date);
}

function dateOnly(value) {
  return value ? String(value).slice(0, 10) : "";
}

function latestRound(track, status) {
  return apiReadModel.rounds
    .filter((round) => round.track === track && (status === "active" ? isRenderedPendingRound(round) : round.status === status))
    .sort((left, right) => roundSortKey(right).localeCompare(roundSortKey(left)))[0];
}

function latestOpenPortfolioRoundByTrack(track) {
  return apiReadModel.rounds.find((round) => {
    if (round.track !== track || round.status !== "pending" || !round.official_run_id) return false;
    return apiReadModel.portfolios.some((portfolio) => portfolio.round_id === round.round_id && portfolio.run_id === round.official_run_id);
  });
}

function roundsForTrack(track) {
  return apiReadModel.rounds.filter((round) => round.track === track);
}

function trackLabel(track) {
  return track === "weekly" ? "Weekly" : "Monthly";
}

function roundTrackLabel(round) {
  return round.track === "weekly" ? "Weekly" : round.track === "monthly" ? "Monthly" : "Other";
}

function trackWindowLabel(round) {
  if (!round) return "No window yet";
  return `${round.entry_date} to ${round.exit_date}`;
}

function scoreEtaLine(round) {
  if (!round) return "No active round.";
  if (round.status === "resolved") return "Scores are published.";
  if (round.status === "overdue") return `Resolution is due; the ${round.exit_date} close has passed.`;
  return `Scores after the ${round.exit_date} close.`;
}

function calendarMarketWindowLabel(round) {
  if (!round) return "No window declared";
  return `${dateLabel(round.entry_date)} close to ${dateLabel(round.exit_date)} close`;
}

function calendarScoreDateLabel(round) {
  if (!round) return "Not scheduled";
  if (round.status === "resolved") return `Published after ${dateLabel(round.exit_date)} close`;
  if (round.status === "overdue") return `Due after ${dateLabel(round.exit_date)} close`;
  return `After ${dateLabel(round.exit_date)} close`;
}

function calendarPortfolioCount(round) {
  if (!round) return 0;
  return new Set(
    apiReadModel.portfolios
      .filter((portfolio) => portfolio.round_id === round.round_id && portfolio.run_id === round.official_run_id)
      .map((portfolio) => portfolio.model_id)
  ).size;
}

function liveTrackRiskScore(track) {
  const pulse = apiReadModel.risk_appetite?.current_decision_pulse?.[track];
  return scoreLabel(pulse?.score);
}

function trackStatusLabel(round) {
  if (!round) return "Not started";
  if (round.status === "resolved") return "Scored";
  if (round.status === "overdue") return "Resolution due";
  if (round.status === "archived") return "Archived";
  return "Waiting for result";
}

function pctValue(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "n/a";
  if (Math.abs(numeric) >= 1) return `${numeric.toFixed(1)}%`;
  return `${numeric.toFixed(2)}%`;
}

function modelDirectoryPctValue(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "n/a";
  return `${numeric.toFixed(numeric >= 10 ? 1 : 2)}%`;
}

function modelRiskScoreValue(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "n/a";
  const normalized = Number.parseFloat(numeric.toPrecision(15));
  return `${normalized.toFixed(2)} / 5`;
}

function numberLabel(value, digits = 1) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric.toFixed(digits) : "n/a";
}

function pulseScore(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric.toFixed(1) : "n/a";
}

function riskPagePct(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "n/a";
  return `${numeric.toFixed(numeric >= 10 ? 1 : 2)}%`;
}

function effectiveSpreadLabel(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric <= 0) return "0 assets";
  return `${numeric.toFixed(1)} assets`;
}

function roundOptionCount(roundId) {
  const text = readRepoText("rounds", roundId, "options.yaml");
  if (!text) return null;
  try {
    const parsed = parseYaml(text);
    return (parsed?.options ?? []).filter((option) => option?.include_in_universe !== false).length;
  } catch {
    return null;
  }
}

function roundUniverseOptions(roundId) {
  const text = readRepoText("rounds", roundId, "options.yaml");
  if (!text) return [];
  const parsed = parseYamlText(text);
  return (parsed?.options ?? [])
    .filter((option) => option?.include_in_universe !== false)
    .map((option, index) => {
      const optionId = String(option.id ?? option.option_id ?? "");
      return {
        option_id: optionId,
        name: String(option.name ?? option.label ?? optionId),
        symbol: String(option.symbol ?? option.asset_symbol ?? ""),
        asset_class: String(option.asset_class ?? "unknown"),
        option_group: String(option.option_group ?? option.category ?? "unknown"),
        risk_bucket: String(option.risk_bucket ?? "medium"),
        is_cash: Boolean(option.is_cash),
        is_benchmark: Boolean(option.is_benchmark) || optionId.toUpperCase() === "SP500",
        sort_order: index + 1
      };
    })
    .filter((option) => option.option_id);
}

function universeLabelFromFilename(filename) {
  const match = /^capitalbench_universe_(v\d+_\d+)\.yaml$/.exec(filename);
  return match ? match[1].replace("_", ".") : filename;
}

function universeVersionParts(label) {
  return label
    .replace(/^v/i, "")
    .split(".")
    .map((part) => Number(part))
    .filter((part) => Number.isFinite(part));
}

function compareUniverseVersionsDesc(left, right) {
  const leftParts = universeVersionParts(left);
  const rightParts = universeVersionParts(right);
  const length = Math.max(leftParts.length, rightParts.length);
  for (let index = 0; index < length; index += 1) {
    const diff = (rightParts[index] ?? 0) - (leftParts[index] ?? 0);
    if (diff !== 0) return diff;
  }
  return right.localeCompare(left);
}

const universeMetadata = {
  "v2.1": {
    status: "Current default for new tests",
    detail: "v2.0 plus Broad AI Technology, Autonomous Technology and Robotics, Cybersecurity, Solar Energy, and Metals and Mining."
  },
  "v2.0": {
    status: "Frozen for v2.0 tests",
    detail: "v1.5 plus country, sector, bond, commodity, currency, and crypto-proxy exposures."
  },
  "v1.5": {
    status: "Frozen for Round 1",
    detail: "Cash, broad US equity, factors, sectors, bonds, international equity, commodities, and AI themes."
  }
};

function loadUniverseVersions() {
  const universePath = join(repoRoot, "configs", "universes");
  return readdirSync(universePath)
    .filter((filename) => /^capitalbench_universe_v\d+_\d+\.yaml$/.test(filename))
    .map((file) => {
      const label = universeLabelFromFilename(file);
      const parsed = parseYamlText(readRepoText("configs", "universes", file));
      const rows = (parsed?.options ?? []).map((option, index) => ({
        option_id: option.id,
        label: option.name,
        ticker: option.symbol ?? "",
        asset_class: option.asset_class,
        category: option.option_group,
        risk_bucket: option.risk_bucket,
        is_cash: Boolean(option.is_cash),
        is_benchmark: Boolean(option.is_benchmark) || String(option.id ?? "").toUpperCase() === "SP500",
        sort_order: index + 1
      }));
      return {
        label,
        file,
        status: universeMetadata[label]?.status ?? "Versioned asset list",
        detail: universeMetadata[label]?.detail ?? "Versioned CapitalBench asset list.",
        rows
      };
    })
    .sort((left, right) => compareUniverseVersionsDesc(left.label, right.label));
}

function roundEntryPriceRows(roundId) {
  const text = readRepoText("rounds", roundId, "prices", "entry_prices.csv");
  if (!text) return [];
  return parseCsvRows(text)
    .map((row) => ({
      option_id: row.option_id,
      symbol: row.symbol ?? "",
      date: row.date ?? "",
      price: numberFromCell(row.price) ?? numberFromCell(row.adj_close) ?? numberFromCell(row.adjClose) ?? numberFromCell(row.close),
      source: row.source || row.price_source || (row.adj_close || row.adjClose ? "adj_close" : "close")
    }))
    .filter((row) => row.option_id && typeof row.price === "number");
}

function roundPriceRows(roundId, side) {
  const text = readRepoText("rounds", roundId, "prices", `${side}_prices.csv`);
  if (!text) return [];
  return parseCsvRows(text)
    .map((row) => ({
      option_id: row.option_id,
      symbol: row.symbol ?? "",
      date: row.date ?? "",
      price: numberFromCell(row.price) ?? numberFromCell(row.adj_close) ?? numberFromCell(row.adjClose) ?? numberFromCell(row.close),
      source: row.source || row.price_source || (row.adj_close || row.adjClose ? "adj_close" : "close")
    }))
    .filter((row) => row.option_id && typeof row.price === "number");
}

function roundProofFileCount(round) {
  const proof = apiReadModel.proof.find((row) => row.round_id === round.round_id && row.run_id === round.official_run_id);
  return proof?.hashes?.files ? Object.keys(proof.hashes.files).length : null;
}

function roundPortfolios(round) {
  return apiReadModel.portfolios.filter((row) => row.round_id === round.round_id && row.run_id === round.official_run_id);
}

function roundAllocations(round) {
  return apiReadModel.allocations.filter((row) => row.round_id === round.round_id && row.run_id === round.official_run_id);
}

function buildRoundConcentration(round) {
  const portfolios = roundPortfolios(round);
  const allocations = roundAllocations(round);
  const modelCount = portfolios.length;
  const byAsset = new Map();
  for (const allocation of allocations) {
    const existing =
      byAsset.get(allocation.option_id) ??
      {
        option_id: allocation.option_id,
        label: allocation.label,
        ticker: allocation.ticker,
        is_cash: allocation.option_id === "CASH",
        total_bps: 0,
        holders: []
      };
    existing.total_bps += allocation.allocation_bps;
    existing.holders.push({
      model_id: allocation.model_id,
      provider: allocation.provider,
      allocation_pct: allocation.allocation_pct,
      allocation_bps: allocation.allocation_bps
    });
    byAsset.set(allocation.option_id, existing);
  }
  const assets = Array.from(byAsset.values())
    .map((row) => ({
      ...row,
      holders: row.holders.sort((left, right) => right.allocation_bps - left.allocation_bps),
      average_pct: modelCount > 0 ? row.total_bps / modelCount / 100 : 0
    }))
    .sort((left, right) => right.average_pct - left.average_pct || left.option_id.localeCompare(right.option_id));
  const concentrationScore = assets.reduce((total, asset) => total + (asset.average_pct / 100) ** 2, 0);
  return {
    model_count: modelCount,
    assets,
    top_asset_share_pct: assets[0]?.average_pct ?? 0,
    top_three_share_pct: assets.slice(0, 3).reduce((total, asset) => total + asset.average_pct, 0),
    effective_asset_count: concentrationScore > 0 ? 1 / concentrationScore : 0
  };
}

function latestRoundPerformanceSnapshot(round) {
  const rows = (apiReadModel.interim_performance ?? [])
    .filter(
      (row) =>
        row.round_id === round.round_id &&
        row.run_id === round.official_run_id &&
        row.published !== false &&
        typeof row.model_return_pct === "number" &&
        typeof row.sp500_return_pct === "number" &&
        typeof row.alpha_pp === "number"
    )
    .sort((left, right) => left.target_date.localeCompare(right.target_date) || modelLabel(left.model_id).localeCompare(modelLabel(right.model_id)));
  const dates = Array.from(new Set(rows.map((row) => row.target_date))).sort();
  const latestDate = dates.at(-1);
  const latestRows = latestDate
    ? rows
        .filter((row) => row.target_date === latestDate)
        .sort((left, right) => right.alpha_pp - left.alpha_pp || modelLabel(left.model_id).localeCompare(modelLabel(right.model_id)))
    : [];
  return {
    rows,
    dates,
    latest_date: latestDate,
    latest_rows: latestRows,
    is_renderable: dates.length >= 2 && rows.some((row) => row.days_elapsed > 0) && rows.length > 0
  };
}

function primaryPickCounts(portfolios) {
  const counts = new Map();
  for (const portfolio of portfolios) {
    if (!portfolio.selected_option_id) continue;
    counts.set(portfolio.selected_option_id, (counts.get(portfolio.selected_option_id) ?? 0) + 1);
  }
  let best;
  for (const entry of counts.entries()) {
    if (!best || entry[1] > best[1]) best = entry;
  }
  return best;
}

function modelLiveExposure(modelId) {
  const allocations = apiReadModel.allocations.filter((row) => row.model_id === modelId && isRenderedPendingRow(row));
  const portfolioKeys = new Set(allocations.map(uniquePortfolioKey));
  const byAsset = new Map();
  for (const row of allocations) {
    const existing =
      byAsset.get(row.option_id) ??
      {
        option_id: row.option_id,
        label: row.label,
        ticker: row.ticker,
        total_bps: 0,
        portfolio_keys: new Set()
      };
    existing.total_bps += row.allocation_bps;
    existing.portfolio_keys.add(uniquePortfolioKey(row));
    byAsset.set(row.option_id, existing);
  }
  const denominator = portfolioKeys.size * 10_000;
  const holdings = Array.from(byAsset.values())
    .map((row) => ({
      ...row,
      exposure_pct: denominator > 0 ? (row.total_bps / denominator) * 100 : 0
    }))
    .sort((left, right) => right.exposure_pct - left.exposure_pct || assetDisplay(left).localeCompare(assetDisplay(right)));

  return {
    portfolio_count: portfolioKeys.size,
    holdings,
    top_holding: holdings[0]
  };
}

const GROUP_LABELS = {
  ai_and_technology: "AI and Technology",
  bonds_and_rates: "Bonds and Rates",
  cash: "Cash",
  cash_and_short_duration: "Cash and Short Duration",
  clean_energy: "Clean Energy",
  commodities: "Commodities",
  country_equity: "Country Equity",
  credit: "Credit",
  crypto: "Crypto",
  currencies: "Currencies",
  international_equity: "International Equity",
  us_broad_market: "US Broad Market",
  us_factor_equity: "US Factor Equity",
  us_growth_and_technology: "US Growth and Technology",
  us_industry: "US Industry",
  us_sector: "US Sector",
  us_size_factor: "US Size Factor",
  us_style_factor: "US Style Factor"
};

function groupLabel(value) {
  const normalized = String(value ?? "").toLowerCase();
  if (GROUP_LABELS[normalized]) return GROUP_LABELS[normalized];
  return String(value ?? "Other")
    .replaceAll("_", " ")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() + part.slice(1))
    .join(" ") || "Other";
}

function allocationThemeClass(optionId) {
  const normalized = String(optionId ?? "").toUpperCase();
  if (["ENERGY", "OIL", "BROAD_COMMODITIES"].includes(normalized)) return "allocation-energy";
  if (["SEMICONDUCTORS", "TECHNOLOGY", "SOFTWARE", "NASDAQ100", "LARGE_GROWTH"].includes(normalized)) {
    return "allocation-tech";
  }
  if (["GOLD", "MINERS"].includes(normalized)) return "allocation-gold";
  if (["SHORT_TREASURY", "INTERMEDIATE_TREASURY", "LONG_TREASURY", "TIPS", "CASH", "US_DOLLAR"].includes(normalized)) {
    return "allocation-defensive";
  }
  if (["CONSUMER_STAPLES", "UTILITIES", "HEALTHCARE"].includes(normalized)) return "allocation-stable";
  return "allocation-other";
}

function roundScoreEtaUtc(roundId, exitDate) {
  const job = parseYamlText(readRepoText("rounds", roundId, "automation", "resolution_job.yaml"));
  const automationEta = job?.due_at_utc ?? job?.next_attempt_at_utc;
  if (automationEta && Number.isFinite(Date.parse(automationEta))) return automationEta;
  const derivedEta = exitDate ? `${exitDate}T23:30:00Z` : undefined;
  return derivedEta && Number.isFinite(Date.parse(derivedEta)) ? derivedEta : undefined;
}

function expectedModelLiveScope(modelId, scope) {
  const allocations = apiReadModel.allocations.filter(
    (row) => row.model_id === modelId && isRenderedPendingRow(row) && (scope === "all" || row.track === scope)
  );
  const portfolioKeys = new Set(allocations.map(uniquePortfolioKey));
  const weeklyPortfolioKeys = new Set(allocations.filter((row) => row.track === "weekly").map(uniquePortfolioKey));
  const monthlyPortfolioKeys = new Set(allocations.filter((row) => row.track === "monthly").map(uniquePortfolioKey));
  const activeRounds = new Map();
  const holdings = new Map();

  for (const allocation of allocations) {
    const scoreEtaUtc = roundScoreEtaUtc(allocation.round_id, allocation.exit_date);
    activeRounds.set(allocation.round_id, {
      roundId: allocation.round_id,
      track: allocation.track,
      exitDate: allocation.exit_date,
      scoreEtaUtc
    });

    const existing =
      holdings.get(allocation.option_id) ??
      {
        optionId: allocation.option_id,
        label: assetDisplay(allocation),
        shortLabel: optionShortDisplay(allocation),
        symbol: allocation.ticker ?? "",
        group: groupLabel(allocation.category),
        themeClass: allocationThemeClass(allocation.option_id),
        totalBps: 0,
        portfolioKeys: new Set(),
        rounds: []
      };
    existing.totalBps += allocation.allocation_bps;
    existing.portfolioKeys.add(uniquePortfolioKey(allocation));
    existing.rounds.push({
      roundId: allocation.round_id,
      track: allocation.track,
      exitDate: allocation.exit_date,
      scoreEtaUtc,
      allocationPct: allocation.allocation_pct
    });
    holdings.set(allocation.option_id, existing);
  }

  const denominatorBps = portfolioKeys.size * 10_000;
  const holdingRows = Array.from(holdings.values())
    .map((holding) => ({
      optionId: holding.optionId,
      label: holding.label,
      shortLabel: holding.shortLabel,
      symbol: holding.symbol,
      group: holding.group,
      themeClass: holding.themeClass,
      exposurePct: denominatorBps > 0 ? (holding.totalBps / denominatorBps) * 100 : 0,
      portfolioCount: holding.portfolioKeys.size,
      rounds: holding.rounds.sort((left, right) => right.roundId.localeCompare(left.roundId))
    }))
    .sort((left, right) => right.exposurePct - left.exposurePct || left.label.localeCompare(right.label));
  const activeRoundRows = Array.from(activeRounds.values()).sort((left, right) => left.exitDate.localeCompare(right.exitDate));
  const nextScoreDate = activeRoundRows
    .map((round) => round.scoreEtaUtc ?? (round.exitDate ? `${round.exitDate}T23:30:00Z` : undefined))
    .filter(Boolean)
    .sort()[0];

  return {
    key: scope,
    label: scope === "all" ? "All Live" : trackLabel(scope),
    portfolioCount: portfolioKeys.size,
    roundCount: activeRoundRows.length,
    weeklyPortfolioCount: weeklyPortfolioKeys.size,
    monthlyPortfolioCount: monthlyPortfolioKeys.size,
    holdings: holdingRows,
    topHolding: holdingRows[0],
    topThreePct: holdingRows.slice(0, 3).reduce((total, holding) => total + holding.exposurePct, 0),
    nextScoreDate,
    activeRounds: activeRoundRows
  };
}

function expectedModelLiveScopes(modelId) {
  return {
    all: expectedModelLiveScope(modelId, "all"),
    weekly: expectedModelLiveScope(modelId, "weekly"),
    monthly: expectedModelLiveScope(modelId, "monthly")
  };
}

function validateModelLiveHoldingsIsland(html, modelId, context) {
  const props = astroIslandProps(html, "ModelLiveHoldings");
  if (!props.scopes) return;
  assertJsonEqual(props.scopes, expectedModelLiveScopes(modelId), `${context} ModelLiveHoldings scopes`);
}

function modelFingerprint(modelId) {
  const allocations = apiReadModel.allocations.filter((row) => row.model_id === modelId);
  const byPortfolio = new Map();
  for (const allocation of allocations) {
    const key = uniquePortfolioKey(allocation);
    const rows = byPortfolio.get(key) ?? [];
    rows.push(allocation);
    byPortfolio.set(key, rows);
  }
  const portfolioRows = Array.from(byPortfolio.values()).map((rows) => {
    const perAsset = new Map();
    for (const allocation of [...rows].sort((left, right) => left.allocation_rank - right.allocation_rank)) {
      if (!allocation.option_id || allocation.allocation_bps <= 0) continue;
      const existing =
        perAsset.get(allocation.option_id) ??
        ({
          ...allocation,
          allocation_bps: 0
        });
      existing.allocation_bps += allocation.allocation_bps;
      perAsset.set(allocation.option_id, existing);
    }
    return Array.from(perAsset.values()).sort((left, right) => right.allocation_bps - left.allocation_bps);
  });
  const portfolioCount = portfolioRows.length;
  const denominator = portfolioCount * 10_000;
  const assets = new Map();
  const categories = new Map();

  for (const rows of portfolioRows) {
    rows.forEach((allocation, index) => {
      const isTopHolding = index === 0;
      const existing =
        assets.get(allocation.option_id) ??
        {
          option_id: allocation.option_id,
          label: allocation.label,
          ticker: allocation.ticker,
          category: allocation.category,
          total_bps: 0,
          portfolio_keys: new Set(),
          top_pick_count: 0
        };
      existing.total_bps += allocation.allocation_bps;
      existing.portfolio_keys.add(uniquePortfolioKey(allocation));
      if (isTopHolding) existing.top_pick_count += 1;
      assets.set(allocation.option_id, existing);
      const group = groupLabel(allocation.category);
      categories.set(group, (categories.get(group) ?? 0) + allocation.allocation_bps);
    });
  }

  const assetRows = Array.from(assets.values())
    .map((asset) => ({
      ...asset,
      frequency_pct: portfolioCount > 0 ? (asset.portfolio_keys.size / portfolioCount) * 100 : 0,
      average_allocation_pct: denominator > 0 ? (asset.total_bps / denominator) * 100 : 0
    }))
    .sort(
      (left, right) =>
        right.frequency_pct - left.frequency_pct ||
        right.average_allocation_pct - left.average_allocation_pct ||
        assetDisplay(left).localeCompare(assetDisplay(right))
    );

  return {
    portfolio_count: portfolioCount,
    average_holding_count: averageOrNull(portfolioRows.map((rows) => rows.length)),
    average_top_holding_pct: averageOrNull(portfolioRows.map((rows) => (rows[0]?.allocation_bps ?? 0) / 100)),
    most_common_top_holding: [...assetRows].sort(
      (left, right) => right.top_pick_count - left.top_pick_count || right.average_allocation_pct - left.average_allocation_pct
    )[0],
    assets: assetRows,
    categories: Array.from(categories.entries())
      .map(([group, bps]) => ({
        group,
        average_allocation_pct: denominator > 0 ? (bps / denominator) * 100 : 0
      }))
      .sort((left, right) => right.average_allocation_pct - left.average_allocation_pct)
  };
}

function modelHistoryRows(modelId) {
  const resultByRound = new Map(apiReadModel.results.filter((row) => row.model_id === modelId).map((row) => [row.round_id, row]));
  return apiReadModel.portfolios
    .filter((row) => row.model_id === modelId)
    .map((portfolio) => ({
      ...portfolio,
      allocations: [...(portfolio.allocations ?? [])].sort(
        (left, right) => left.allocation_rank - right.allocation_rank || right.allocation_bps - left.allocation_bps
      ),
      result: resultByRound.get(portfolio.round_id)
    }))
    .sort((left, right) => right.entry_date.localeCompare(left.entry_date) || right.round_id.localeCompare(left.round_id));
}

function modelAverageAlpha(modelId, track) {
  return averageOrNull(
    apiReadModel.results
      .filter((row) => row.model_id === modelId && row.track === track && typeof row.alpha_pp === "number")
      .map((row) => row.alpha_pp)
  );
}

function modelTrackSummary(modelId, track) {
  const rows = apiReadModel.results.filter((row) => row.model_id === modelId && row.track === track);
  return {
    rows,
    averageReturn: averageOrNull(rows.map((row) => row.portfolio_return_pct).filter((value) => typeof value === "number")),
    averageSp500: averageOrNull(rows.map((row) => row.benchmark_return_pct).filter((value) => typeof value === "number")),
    averageAlpha: averageOrNull(rows.map((row) => row.alpha_pp).filter((value) => typeof value === "number")),
    hitRate: rows.length ? (rows.filter((row) => typeof row.alpha_pp === "number" && row.alpha_pp > 0).length / rows.length) * 100 : null,
    averageRank: averageOrNull(rows.map((row) => row.rank).filter((value) => typeof value === "number")),
    bestRound: [...rows].sort((left, right) => Number(right.alpha_pp ?? -Infinity) - Number(left.alpha_pp ?? -Infinity))[0]
  };
}

function buildHomepageTrackState(track) {
  const round = latestOpenPortfolioRoundByTrack(track);
  if (!round) return null;
  const portfolios = apiReadModel.portfolios.filter((row) => row.round_id === round.round_id && row.run_id === round.official_run_id);
  const allocations = apiReadModel.allocations.filter((row) => row.round_id === round.round_id && row.run_id === round.official_run_id);
  const modelCount = portfolios.length;
  const byAsset = new Map();
  for (const allocation of allocations) {
    const existing =
      byAsset.get(allocation.option_id) ??
      {
        option_id: allocation.option_id,
        label: allocation.label,
        ticker: allocation.ticker,
        is_cash: allocation.option_id === "CASH",
        total_bps: 0
      };
    existing.total_bps += allocation.allocation_bps;
    byAsset.set(allocation.option_id, existing);
  }
  const assets = Array.from(byAsset.values())
    .map((row) => ({
      ...row,
      average_pct: modelCount > 0 ? row.total_bps / modelCount / 100 : 0
    }))
    .sort((left, right) => right.average_pct - left.average_pct || left.option_id.localeCompare(right.option_id));
  const concentrationScore = assets.reduce((total, asset) => total + (asset.average_pct / 100) ** 2, 0);
  return {
    round,
    portfolios,
    assets,
    top_asset: assets[0],
    top_three_share_pct: assets.slice(0, 3).reduce((total, asset) => total + asset.average_pct, 0),
    effective_asset_count: concentrationScore > 0 ? 1 / concentrationScore : 0
  };
}

function latestResultForTrack(track) {
  const round = latestRound(track, "resolved");
  const leaderboard = round
    ? apiReadModel.results
        .filter((row) => row.round_id === round.round_id && row.run_id === round.official_run_id)
        .sort((left, right) => left.rank - right.rank)
    : [];
  return {
    round,
    leaderboard,
    winner: leaderboard[0]
  };
}

function resultTrackState(track) {
  const cumulative = buildCumulativeLeaderboardData(apiReadModel, track);
  const latestResult = latestResultForTrack(track);
  const pendingRound = latestRound(track, "active");
  const trackRounds = roundsForTrack(track);
  const completedCount =
    cumulative?.comparison?.completed_round_count ?? trackRounds.filter((round) => round.status === "resolved").length;
  return {
    track,
    label: trackLabel(track),
    latestResultRound: latestResult.round,
    pendingRound,
    cumulative,
    leaderboard: latestResult.leaderboard,
    winner: latestResult.winner,
    completedCount,
    totalCount: trackRounds.length,
    leader: cumulative?.data?.find((row) => row.is_rank_eligible) ?? latestResult.winner
  };
}

function validateLatestOfficialResultsBrowser(html, track, context) {
  const label = trackLabel(track);
  const resolvedRounds = apiReadModel.rounds
    .filter(
      (round) =>
        round.track === track &&
        round.status === "resolved" &&
        apiReadModel.results.some((row) => row.round_id === round.round_id && row.run_id === round.official_run_id)
    )
    .sort((left, right) => roundSortKey(right).localeCompare(roundSortKey(left)));
  if (resolvedRounds.length === 0) return;

  const latestRound = resolvedRounds[0];
  const resultRows = apiReadModel.results
    .filter((row) => row.round_id === latestRound.round_id && row.run_id === latestRound.official_run_id)
    .sort((left, right) => left.rank - right.rank);
  const returnRows = apiReadModel.returns.filter((row) => row.round_id === latestRound.round_id && row.run_id === latestRound.official_run_id);

  includes(html, "data-latest-official-results", `${context} controller`);
  includes(html, `aria-label="Previous ${track} result"`, `${context} previous button`);
  includes(html, `aria-label="Next ${track} result"`, `${context} next button`);
  includes(html, `<b data-latest-official-position>1</b> of ${resolvedRounds.length}`, `${context} position`);
  includes(html, `${label} result scored ${dateLabel(latestRound.exit_date)}`, `${context} latest result title`);
  includes(html, `Audit ID: ${latestRound.round_id}`, `${context} audit id`);
  includes(html, `<span><strong>Scored</strong>${dateLabel(latestRound.exit_date)}</span>`, `${context} scored date`);
  includes(html, `<span><strong>Window</strong>${dateLabel(latestRound.entry_date)} to ${dateLabel(latestRound.exit_date)}</span>`, `${context} window`);
  includes(html, `<span><strong>Models</strong>${resultRows.length}</span>`, `${context} model count`);
  includes(html, `<span><strong>Asset choices</strong>${returnRows.length}</span>`, `${context} asset count`);
  includes(html, `<span><strong>Leader</strong>${modelLabel(resultRows[0]?.model_id)}</span>`, `${context} leader`);
  includes(html, `<span><strong>Horizon</strong>${label}</span>`, `${context} horizon`);
  includes(html, `${label} official result`, `${context} chart label`);
  includes(html, "S&amp;P 500 benchmark", `${context} chart benchmark legend`);

  if (resolvedRounds.length > 1) {
    const oldestRound = resolvedRounds.at(-1);
    includes(html, `${label} result scored ${dateLabel(oldestRound.exit_date)}`, `${context} older result rendered`);
  }
}

const indexHtml = readHtml("index.html");
const liveHtml = readHtml("live/index.html");
const leaderboardsHtml = readHtml("leaderboards/index.html");
const benchmarkSetsHtml = readHtml("leaderboards/benchmark-sets/index.html");
const benchmarkSetComparisonHtml = readHtml("leaderboards/benchmark-sets/compare/index.html");
const latestMonthlyHtml = readHtml("leaderboards/latest-monthly/index.html");
const marketRegimeHtml = readHtml("leaderboards/market-regime-benchmark/index.html");
const modelsIndexHtml = readHtml("models/index.html");
const modelPatternsHtml = readHtml("models/patterns/index.html");
const roundsIndexHtml = readHtml("rounds/index.html");
const universeHtml = readHtml("universe/index.html");
const apiHtml = readHtml("api/index.html");
const riskAppetiteHtml = readHtml("risk-appetite/index.html");
const methodologyHtml = readHtml("methodology/index.html");
const scoringHtml = readHtml("scoring/index.html");
const changelogHtml = readHtml("changelog/index.html");
const changelogSource = readRepoText("apps", "web", "src", "data", "changelog.ts");
const globalStylesSource = readRepoText("apps", "web", "src", "styles", "global.css");
const latestChangelogMatch = changelogSource.match(/id:\s*"([^"]+)"[\s\S]*?date:\s*"(\d{4}-\d{2}-\d{2})"[\s\S]*?title:\s*"([^"]+)"/);
const changelogEntryCount = [...changelogSource.matchAll(/^\s*id:\s*"/gm)].length;
const homepageInsightHtml = htmlSection(indexHtml, 'id="benchmark-insights"', "homepage benchmark insights");
const homepagePortfolioDifferenceHtml = htmlSection(
  indexHtml,
  'id="portfolio-difference-benchmark"',
  "homepage Portfolio Difference benchmark"
);
const homepageRecentWinnerInsight = combinedRecentWinnerInsight(apiReadModel);
if (!homepageRecentWinnerInsight) {
  failures.push("homepage combined recent-winner insight is unavailable");
} else {
  includesCollapsed(
    homepageInsightHtml,
    homepageRecentWinnerInsight.title,
    "homepage combined recent-winner insight title"
  );
  includesCollapsed(
    homepageInsightHtml,
    homepageRecentWinnerInsight.summary,
    "homepage combined recent-winner insight summary"
  );
  includes(
    homepageInsightHtml,
    calculationValue(homepageRecentWinnerInsight.calculations[0]),
    "homepage combined recent-winner insight score"
  );
  includes(
    homepageInsightHtml,
    'href="/models/patterns/#recent-winner-title"',
    "homepage combined recent-winner insight link"
  );
  includes(homepageInsightHtml, "Compare every model", "homepage combined recent-winner insight CTA");
  excludes(homepageInsightHtml, 'data-insight-category="risk_regime"', "homepage repeated risk-regime insight");
}
includes(
  homepagePortfolioDifferenceHtml,
  "Which AI models invest most differently from the group?",
  "homepage Portfolio Difference question"
);
includes(
  homepagePortfolioDifferenceHtml,
  "Different does not mean better or worse.",
  "homepage Portfolio Difference interpretation"
);
includes(
  homepagePortfolioDifferenceHtml,
  'href="/models/patterns/#portfolio-difference-title"',
  "homepage Portfolio Difference CTA"
);
includes(homepagePortfolioDifferenceHtml, 'aria-label="Portfolio Difference time horizon"', "homepage Portfolio Difference horizon tabs");
includes(homepagePortfolioDifferenceHtml, 'data-portfolio-difference-tab="overall"', "homepage Portfolio Difference overall tab");
includes(homepagePortfolioDifferenceHtml, 'data-portfolio-difference-tab="monthly"', "homepage Portfolio Difference monthly tab");
includes(homepagePortfolioDifferenceHtml, 'data-portfolio-difference-tab="weekly"', "homepage Portfolio Difference weekly tab");
includes(homepagePortfolioDifferenceHtml, 'aria-selected="true"', "homepage Portfolio Difference defaults to Overall");
for (const profile of (apiReadModel.model_behavior?.profiles ?? []).filter((row) => row.lifecycle_status !== "retired")) {
  const context = `homepage Portfolio Difference ${profile.model_id}`;
  includes(homepagePortfolioDifferenceHtml, profile.label, context);
  const current = profile.portfolio_difference?.current_methodology;
  for (const [view, summary] of [
    ["overall", current?.combined],
    ["monthly", current?.tracks?.monthly],
    ["weekly", current?.tracks?.weekly]
  ]) {
    if (typeof summary?.average_difference_score !== "number" || Number(summary.observation_count ?? 0) <= 0) continue;
    includes(homepagePortfolioDifferenceHtml, numberLabel(summary.average_difference_score, 1), `${context} ${view} score`);
    includes(homepagePortfolioDifferenceHtml, `<strong>${summary.observation_count}</strong>`, `${context} ${view} evidence count`);
  }
}
includes(homepagePortfolioDifferenceHtml, "same-round comparisons", "homepage Portfolio Difference sample label");
const latestResultPosition = indexHtml.indexOf('id="latest-official-results-title"');
const riskBenchmarkPosition = indexHtml.indexOf('id="model-risk-benchmark"');
const portfolioDifferencePosition = indexHtml.indexOf('id="portfolio-difference-benchmark"');
const benchmarkUniversePosition = indexHtml.indexOf('id="current-setup-title"');
const liveDashboardPosition = indexHtml.indexOf('id="live-dashboard-promo-title"');
if (!(
  riskBenchmarkPosition >= 0
  && portfolioDifferencePosition > riskBenchmarkPosition
  && benchmarkUniversePosition > portfolioDifferencePosition
  && latestResultPosition > benchmarkUniversePosition
  && liveDashboardPosition > latestResultPosition
)) {
  failures.push("homepage risk, Portfolio Difference, benchmark universe, latest results, and live sections are out of order");
}
for (const track of ["weekly", "monthly"]) {
  const trackData = apiReadModel.market_environment?.tracks?.[track] ?? {};
  const comparableRows = (trackData.regime_leaderboard ?? []).filter(
    (row) => row.status === "ready"
      && Number(row.ready_environments_covered ?? 0) === Number(row.ready_environments_required ?? 0)
  );
  if (comparableRows.length > 0) {
    includes(
      marketRegimeHtml,
      `data-mrb-answer-track="${track}" data-mrb-answer-state="ready"`,
      `market regime ${track} ready answer`
    );
    includes(
      marketRegimeHtml,
      modelLabel(comparableRows[0].model_id),
      `market regime ${track} leader`
    );
  } else {
    includes(
      marketRegimeHtml,
      `data-mrb-answer-track="${track}" data-mrb-answer-state="forming"`,
      `market regime ${track} forming answer`
    );
    includes(marketRegimeHtml, "No fair cross-regime leader yet.", `market regime ${track} empty-state explanation`);
  }
}
includes(benchmarkSetsHtml, "Benchmark Sets", "benchmark sets page title");
includes(benchmarkSetsHtml, "All Benchmark Sets", "benchmark sets page list heading");
includes(benchmarkSetsHtml, 'data-benchmark-set-browser', "benchmark sets page filter browser");
includes(benchmarkSetsHtml, 'data-benchmark-set-filter="weekly"', "benchmark sets page weekly filter");
includes(benchmarkSetsHtml, 'data-benchmark-set-filter="monthly"', "benchmark sets page monthly filter");
includes(benchmarkSetsHtml, 'data-benchmark-set-filter="active"', "benchmark sets page active filter");
includes(
  globalStylesSource,
  ".benchmark-set-row[hidden] {\n  display: none;\n}",
  "benchmark sets page filtered-row visibility rule"
);
includes(benchmarkSetsHtml, "How do results change between model groups?", "benchmark sets page comparison preview heading");
includes(benchmarkSetsHtml, "Compare weekly groups", "benchmark sets page weekly comparison link");
includes(benchmarkSetsHtml, "Compare monthly groups", "benchmark sets page monthly comparison link");
excludes(benchmarkSetsHtml, "Current Benchmarks Are Selected Automatically", "benchmark sets page stale intro heading");
excludes(benchmarkSetsHtml, "Featured Equal-Run Results", "benchmark sets page removed duplicate scorecards");
const benchmarkSetListIndex = benchmarkSetsHtml.indexOf('class="benchmark-set-list"');
const benchmarkSetComparisonIndex = benchmarkSetsHtml.indexOf("How do results change between model groups?");
if (benchmarkSetListIndex === -1) failures.push("benchmark sets page list missing");
if (benchmarkSetComparisonIndex === -1) failures.push("benchmark sets page comparison preview missing");
if (benchmarkSetListIndex !== -1 && benchmarkSetComparisonIndex !== -1 && benchmarkSetListIndex > benchmarkSetComparisonIndex) {
  failures.push("benchmark sets page shows comparison preview before the set list");
}
includes(benchmarkSetComparisonHtml, "How Did the AI Model Results Change?", "benchmark set comparison page title");
includes(benchmarkSetComparisonHtml, "Which results do you want to compare?", "benchmark set comparison group selection");
includes(benchmarkSetComparisonHtml, "A round is one timed market test", "benchmark set comparison plain-language definition");
includes(benchmarkSetComparisonHtml, "What changed?", "benchmark set comparison direct answer");
includes(benchmarkSetComparisonHtml, "How did each model&#x27;s result change?", "benchmark set comparison model movement");
includes(benchmarkSetComparisonHtml, "Did both groups use the same rounds?", "benchmark set comparison round overlap");
includes(benchmarkSetComparisonHtml, "Which results should you rely on?", "benchmark set comparison guidance");
includes(benchmarkSetComparisonHtml, "What are all the numbers?", "benchmark set comparison exact values");
excludes(benchmarkSetComparisonHtml, "Baseline set</span>", "benchmark set comparison internal baseline label");
excludes(benchmarkSetComparisonHtml, "Comparison set</span>", "benchmark set comparison internal comparison label");
excludes(benchmarkSetComparisonHtml, "Ranking similarity", "benchmark set comparison statistical jargon");
excludes(benchmarkSetComparisonHtml, "Evidence conclusion", "benchmark set comparison research jargon");
for (const set of benchmarkSetsData.sets) {
  const context = `benchmark sets page ${set.set_id}`;
  includes(benchmarkSetsHtml, `/leaderboards/benchmark-sets/${set.set_id}/`, `${context} link`);
  includes(benchmarkSetsHtml, `${String(set.label).replace(/^(Weekly|Monthly) Set:\s*/, "")} roster`, `${context} row title`);
  includes(benchmarkSetsHtml, set.description, `${context} description`);
}
if (latestChangelogMatch) {
  includes(changelogHtml, latestChangelogMatch[1], "changelog latest entry id");
  includes(changelogHtml, latestChangelogMatch[2], "changelog latest entry date");
  includes(changelogHtml, latestChangelogMatch[3], "changelog latest entry title");
  includes(changelogHtml, `"numberOfItems":${changelogEntryCount}`, "changelog structured data item count");
} else {
  failures.push("changelog source latest entry could not be parsed");
}

for (const track of ["weekly", "monthly"]) {
  const cumulative = buildCumulativeLeaderboardData(apiReadModel, track);
  if (cumulative.comparison.comparison_round_count === 0 || cumulative.data.length === 0) continue;
  const scorecard = expectedScorecardData(track);

  const eligibleRows = cumulative.data.filter((row) => row.is_rank_eligible);
  const leader = eligibleRows[0];
  // Replacements can leave no participant with every historical round.
  // Such a scorecard must preserve provisional labels, not invent a leader.

  const score = leader ? scoreLabel(leader.capitalbench_score) : "";
  const pagePath = `leaderboards/cumulative-${track}/index.html`;
  const cumulativeHtml = readHtml(pagePath);
  const cumulativeScorecardHtml = htmlSection(
    cumulativeHtml,
    `<section class="track-scorecard-panel track-scorecard-${track}`,
    `${track} cumulative scorecard`
  );
  const context = `${track} cumulative page`;

  includes(cumulativeHtml, `${cumulative.comparison.comparison_round_count} resolved`, context);
  if (leader) includes(cumulativeScorecardHtml, score, context);
  includes(cumulativeScorecardHtml, `Resolved ${track} rounds only.`, context);
  includes(
    cumulativeScorecardHtml,
    "Max possible is the best eligible asset after scoring for the same rounds.",
    `${context} max possible explanation`
  );
  includes(cumulativeScorecardHtml, `${cumulative.comparison.comparison_round_count} resolved rounds compared`, context);
  includes(
    cumulativeScorecardHtml,
    `${eligibleRows.length} full-history model${eligibleRows.length === 1 ? "" : "s"} ranked`,
    context
  );
  includes(cumulativeScorecardHtml, `Newest included round: ${cumulative.comparison.comparison_round_ids.at(-1)}`, context);
  excludes(cumulativeScorecardHtml, "Rounds included:", context);
  for (const row of cumulative.data) {
    includes(cumulativeScorecardHtml, row.label, `${context} ${row.model_id}`);
    if (typeof row.capitalbench_score === "number") {
      includes(cumulativeScorecardHtml, scoreLabel(row.capitalbench_score), `${context} ${row.model_id} CapitalBench Score`);
    }
    includes(cumulativeScorecardHtml, `${row.tests_included}/${row.tests_required}`, `${context} ${row.model_id} scored tests`);
  }
  includes(cumulativeScorecardHtml, "Average Return Details", `${context} average return chart`);
  for (const row of scorecard.averageRows) {
    if (typeof row.value === "number") {
      includesAny(cumulativeScorecardHtml, htmlTextVariants(row.label), `${context} average return ${row.key} label`);
      includes(cumulativeScorecardHtml, percentPointLabel(row.value), `${context} average return ${row.key} value`);
    }
  }
  const benchmarkScore = scorecard.normalizedRows.find((row) => row.key === "sp500");
  if (benchmarkScore && typeof benchmarkScore.value === "number") {
    includes(cumulativeScorecardHtml, scoreLabel(benchmarkScore.value), `${context} S&P 500 CapitalBench Score`);
  }
  const maxPossibleScore = scorecard.normalizedRows.find((row) => row.key === "max-possible");
  if (maxPossibleScore && typeof maxPossibleScore.value === "number") {
    includes(cumulativeScorecardHtml, "Max possible", `${context} max possible score label`);
    includes(cumulativeScorecardHtml, "MAX", `${context} max possible score chip`);
    includes(cumulativeScorecardHtml, scoreLabel(maxPossibleScore.value), `${context} max possible CapitalBench Score`);
    includes(cumulativeScorecardHtml, "hindsight best asset", `${context} max possible short explanation`);
  }
  const provisionalRows = cumulative.data.filter((row) => !row.is_rank_eligible);
  if (provisionalRows.length > 0) {
    includes(cumulativeScorecardHtml, "Not ranked yet", `${context} provisional section`);
  }
  for (const row of provisionalRows) {
    includes(cumulativeScorecardHtml, `${row.tests_included}/${row.tests_required}`, `${context} provisional marker`);
    includes(cumulativeScorecardHtml, "short history", `${context} provisional marker`);
    if (typeof row.portfolio_return_pct === "number") {
      includes(cumulativeScorecardHtml, percentPointLabel(row.portfolio_return_pct), `${context} provisional average return ${row.model_id}`);
    }
  }

  const featuredSet = featuredBenchmarkSetForTrack(track);
  if (featuredSet) {
    const homepageScorecardHtml = htmlSection(
      indexHtml,
      `<section class="track-scorecard-panel track-scorecard-${track}`,
      `homepage ${track} comparison set scorecard`
    );
    const setLeader = featuredSet.leader;
    includes(indexHtml, "Monthly and weekly tracks stay separate.", "homepage scorecard track explanation");
    includes(
      indexHtml,
      "A score of 30 means the model earned 30% of the best possible return across these rounds.",
      "homepage benchmark score explanation"
    );
    includes(
      leaderboardsHtml,
      "A score of 30 means the model earned 30% of the best possible return across these rounds.",
      "results landing benchmark score explanation"
    );
    includes(homepageScorecardHtml, featuredSet.is_current ? `Current ${trackLabel(track)} Benchmark` : `${trackLabel(track)} Benchmark Forming`, `homepage ${track} comparison title`);
    includes(homepageScorecardHtml, "CapitalBench Score", `homepage ${track} comparison chart title`);
    includes(
      homepageScorecardHtml,
      "Max possible is the best eligible asset after scoring for the same rounds.",
      `homepage ${track} max possible explanation`
    );
    includes(homepageScorecardHtml, `${featuredSet.comparison.comparison_round_count} shared resolved rounds`, `homepage ${track} shared round count`);
    includes(homepageScorecardHtml, "equal-run models ranked", `homepage ${track} equal-run ranked model count`);
    includes(homepageScorecardHtml, `Newest included round: ${featuredSet.latest_included_round_id}`, `homepage ${track} newest included`);
    includes(homepageScorecardHtml, "Fairness rule:", `homepage ${track} fairness rule`);
    excludes(homepageScorecardHtml, "Rounds included:", `homepage ${track} included rounds`);
    if (featuredSet.is_qualified) {
      includes(homepageScorecardHtml, `Qualified at ${featuredSet.qualification_threshold}+ shared rounds`, `homepage ${track} qualification status`);
    } else {
      includes(homepageScorecardHtml, `this set becomes the Current ${trackLabel(track)} Benchmark at ${featuredSet.qualification_threshold} shared resolved rounds`, `homepage ${track} forming status`);
    }
    if (setLeader) {
      includes(homepageScorecardHtml, setLeader.label, `homepage ${track} comparison leader`);
      includes(homepageScorecardHtml, scoreLabel(setLeader.capitalbench_score), `homepage ${track} comparison leader score`);
    }
    for (const row of featuredSet.data) {
      includes(homepageScorecardHtml, row.label, `homepage ${track} comparison ${row.model_id}`);
      includes(homepageScorecardHtml, scoreLabel(row.capitalbench_score), `homepage ${track} comparison ${row.model_id} CapitalBench Score`);
      includes(homepageScorecardHtml, `${row.tests_included}/${row.tests_required}`, `homepage ${track} comparison ${row.model_id} scored tests`);
      includes(homepageScorecardHtml, percentPointLabel(row.portfolio_return_pct), `homepage ${track} comparison ${row.model_id} average return`);
    }
    if (featuredSet.benchmark?.capitalbench_score !== null && featuredSet.benchmark?.capitalbench_score !== undefined) {
      includes(homepageScorecardHtml, scoreLabel(featuredSet.benchmark.capitalbench_score), `homepage ${track} comparison S&P 500 CapitalBench Score`);
    }
    if (featuredSet.max_possible) {
      includes(homepageScorecardHtml, "Max possible", `homepage ${track} max possible score label`);
      includes(homepageScorecardHtml, "MAX", `homepage ${track} max possible score chip`);
      includes(homepageScorecardHtml, scoreLabel(featuredSet.max_possible.capitalbench_score), `homepage ${track} max possible CapitalBench Score`);
      includes(homepageScorecardHtml, "hindsight best asset", `homepage ${track} max possible short explanation`);
    }
  }
  const featuredSetForIndex = featuredBenchmarkSetForTrack(track);
  if (featuredSetForIndex) {
    if (featuredSetForIndex.leader) {
      includes(leaderboardsHtml, featuredSetForIndex.leader.label, `leaderboards index ${track} leader`);
      includes(leaderboardsHtml, scoreLabel(featuredSetForIndex.leader.capitalbench_score), `leaderboards index ${track} leader score`);
    }
    includes(leaderboardsHtml, `${featuredSetForIndex.comparison.comparison_round_count} shared`, `leaderboards index ${track} shared count`);
  } else {
    includes(leaderboardsHtml, leader.label, `leaderboards index ${track} leader`);
    includes(leaderboardsHtml, score, `leaderboards index ${track} leader score`);
  }
}

for (const [context, html] of [
  ["homepage", indexHtml],
  ["leaderboards index", leaderboardsHtml],
  ["API docs", apiHtml],
  ["weekly cumulative page", readHtml("leaderboards/cumulative-weekly/index.html")]
]) {
  excludes(html, "1 comparable", context);
  excludes(html, "same-roster", context);
  excludes(html, "latest comparable model cohort", context);
  excludes(html, "Comparable leader", context);
  excludes(html, "CB-2026-05-28-W1", context);
}

const resolvedRoundCount = apiReadModel.rounds.filter((round) => round.status === "resolved").length;
const activeRoundCount = apiReadModel.rounds.filter((round) => isRenderedPendingRound(round)).length;
const currentUniverseOptionCount = apiReadModel.assets.filter((asset) => asset.in_current_universe).length;
const latestResolvedRound = apiReadModel.rounds
  .filter((round) => round.status === "resolved")
  .sort((left, right) => roundSortKey(right).localeCompare(roundSortKey(left)))[0];
const latestActiveWeekly = latestRound("weekly", "active");
const latestActiveMonthly = latestRound("monthly", "active");
const homepageTrackRounds = ["weekly", "monthly"]
  .map((track) => latestRound(track, "active"))
  .filter(Boolean);
const activeExposure = buildActiveExposureSummary();
includes(leaderboardsHtml, `<strong>${resolvedRoundCount}</strong>`, "leaderboards index completed count");
includes(leaderboardsHtml, `<strong>${activeRoundCount}</strong>`, "leaderboards index live count");
includes(leaderboardsHtml, `<strong>${apiReadModel.models.length}</strong>`, "leaderboards index model count");
includes(leaderboardsHtml, `<strong>${currentUniverseOptionCount} options</strong>`, "leaderboards index universe count");
if (latestResolvedRound) includes(leaderboardsHtml, latestResolvedRound.round_id, "leaderboards index latest scored round");
if (latestActiveWeekly) includes(leaderboardsHtml, latestActiveWeekly.round_id, "leaderboards index latest active weekly round");
if (latestActiveMonthly) includes(leaderboardsHtml, latestActiveMonthly.round_id, "leaderboards index latest active monthly round");

includes(indexHtml, `${apiReadModel.rounds.length} rounds`, "homepage all-rounds link count");
includes(indexHtml, `same ${currentUniverseOptionCount} assets`, "homepage process asset count");
includes(
  indexHtml,
  '<a href="/methodology"> <span class="view-icon"',
  "homepage methodology explore link"
);
includes(liveHtml, "Current Scoring Calendar", "live dashboard scoring calendar heading");
includes(liveHtml, `${apiReadModel.rounds.length} official rounds recorded`, "live dashboard scoring calendar total round count");
excludes(indexHtml, `${apiReadModel.rounds.length}-round record`, "homepage scoring calendar old total-round label");
excludes(indexHtml, "When Each Round Gets Scored", "homepage scoring calendar old heading");
excludes(indexHtml, "Current Scoring Calendar", "homepage scoring calendar moved to live dashboard");
includesAny(
  indexHtml,
  [`<strong>${apiReadModel.models.length}</strong>`, `<strong data-count-token>${apiReadModel.models.length}</strong>`],
  "homepage current setup model count"
);
includesAny(
  indexHtml,
  [`<strong>${currentUniverseOptionCount}</strong>`, `<strong data-count-token>${currentUniverseOptionCount}</strong>`],
  "homepage current setup asset count"
);
includesAny(
  indexHtml,
  [`<strong>${activeRoundCount}</strong>`, `<strong data-count-token>${activeRoundCount}</strong>`],
  "homepage current setup open test count"
);
includes(indexHtml, "Explore models", "homepage current setup models CTA");
includes(indexHtml, "View asset universe", "homepage current setup assets CTA");
includes(indexHtml, "Open live dashboard", "homepage current setup live CTA");
const homepageLiveSummaryHtml = htmlSection(
  indexHtml,
  'class="live-dashboard-promo"',
  "homepage live dashboard summary"
);
includes(indexHtml, 'aria-label="Current CapitalBench setup summary" data-count-up-skip', "homepage setup counts remain visible");
includes(homepageLiveSummaryHtml, "data-count-up-skip", "homepage live counts remain visible");
for (const [attribute, value] of [
  ["data-open-round-count", activeExposure.active_round_count],
  ["data-weekly-open-round-count", activeExposure.weekly_round_count],
  ["data-monthly-open-round-count", activeExposure.monthly_round_count],
  ["data-live-portfolio-count", activeExposure.portfolio_count]
]) {
  includes(homepageLiveSummaryHtml, `${attribute}="${value}"`, `homepage live dashboard ${attribute}`);
  includes(liveHtml, `${attribute}="${value}"`, `live dashboard ${attribute}`);
}
for (const [track, round] of Object.entries(activeExposure.latest_by_track || {})) {
  if (!round?.round_id) continue;
  includes(
    homepageLiveSummaryHtml,
    `/rounds/${round.round_id}/`,
    `homepage current ${track} test link`
  );
}
const liveTestsHeadingHtml = htmlSection(
  liveHtml,
  'id="open-tests"',
  "live dashboard live benchmark tests heading"
);
const liveTestsHtml = htmlSection(liveHtml, 'class="track-summary live-test-summary"', "live dashboard live benchmark tests");
includes(liveTestsHeadingHtml, "Live Monthly And Weekly Tests", "live dashboard live tests heading");
includes(liveTestsHeadingHtml, "These are the open tests you can inspect now.", "live dashboard live tests purpose");
includes(liveTestsHtml, "Internal IDs and full reproducibility files are inside each audit packet.", "live dashboard live tests audit note");
excludes(liveTestsHeadingHtml + liveTestsHtml, "Latest Weekly And Monthly Rounds", "live dashboard live tests old heading");
excludes(liveTestsHtml, "Run id", "live dashboard live tests run-id label");
excludes(indexHtml, "Internal IDs and full reproducibility files are inside each audit packet.", "homepage live tests moved to live dashboard");
for (const round of homepageTrackRounds) {
  includes(liveHtml, round.round_id, `live dashboard latest ${round.track} round`);
  const concentration = buildRoundConcentration(round);
  const topAsset = concentration.assets[0];
  const portfolioCount = calendarPortfolioCount(round);
  const liveTestDescription =
    round.track === "weekly"
      ? "Short-term test of AI positioning over one market week."
      : "Longer test of AI allocation over one month.";
  includes(liveTestsHtml, liveTestDescription, `live dashboard live tests ${round.track} description`);
  includes(liveTestsHtml, `Model portfolios <strong>${portfolioCount}</strong>`, `live dashboard live tests ${round.track} portfolio count`);
  includes(liveTestsHtml, `Eligible assets <strong>${currentUniverseOptionCount}</strong>`, `live dashboard live tests ${round.track} eligible assets`);
  includes(
    liveTestsHtml,
    `Risk-taking score <strong>${liveTrackRiskScore(round.track)}<small>/100</small></strong>`,
    `live dashboard live tests ${round.track} risk score`
  );
  if (topAsset) {
    includesAny(
      liveTestsHtml,
      htmlTextVariants(optionDisplay(topAsset)),
      `live dashboard live tests ${round.track} top consensus asset`
    );
    includes(liveTestsHtml, `${allocationPctLabel(topAsset.average_pct)} average weight`, `live dashboard live tests ${round.track} top consensus weight`);
  } else {
    failures.push(`live dashboard live tests ${round.track} missing top consensus asset`);
  }
  includes(liveHtml, dateLabel(round.decision_deadline_utc), `live dashboard scoring calendar ${round.round_id} lock date`);
  includes(liveHtml, calendarMarketWindowLabel(round), `live dashboard scoring calendar ${round.round_id} window`);
  includes(liveHtml, calendarScoreDateLabel(round), `live dashboard scoring calendar ${round.round_id} score date`);
  includes(
    liveHtml,
    `${portfolioCount} model portfolio${portfolioCount === 1 ? "" : "s"} locked and waiting for official scoring.`,
    `live dashboard scoring calendar ${round.round_id} portfolio count`
  );
}

const resultStates = ["weekly", "monthly"].map(resultTrackState);
const latestPublishedResult = resultStates
  .filter((state) => state.latestResultRound && state.winner)
  .sort((left, right) => (right.latestResultRound?.exit_date ?? "").localeCompare(left.latestResultRound?.exit_date ?? ""))[0];
const liveRoundLabel = resultStates
  .map((state) => state.pendingRound?.round_id)
  .filter(Boolean)
  .join(" / ") || "None";

includes(leaderboardsHtml, "Benchmark status", "leaderboards index status panel");
includes(leaderboardsHtml, liveRoundLabel, "leaderboards index latest live label");
for (const state of resultStates) {
  const context = `leaderboards index ${state.track} track card`;
  includes(leaderboardsHtml, `${state.label} track`, context);
  includes(leaderboardsHtml, `${state.label} result`, `${context} latest route`);
  includes(leaderboardsHtml, `${state.label} aggregate`, `${context} aggregate route`);
  includes(leaderboardsHtml, state.latestResultRound?.round_id ?? "Pending", `${context} latest result label`);
  includes(leaderboardsHtml, state.pendingRound?.round_id ?? "None", `${context} pending round label`);
  includes(leaderboardsHtml, state.track === "weekly" ? "One market week" : "One market month", `${context} horizon`);

  const featuredSet = featuredBenchmarkSetForTrack(state.track);
  if (featuredSet?.leader) {
    includes(leaderboardsHtml, `${featuredSet.leader.label} Leads`, `${context} leader title`);
    includes(leaderboardsHtml, scoreLabel(featuredSet.leader.capitalbench_score), `${context} CapitalBench Score`);
    includes(leaderboardsHtml, providerLabelForModel(featuredSet.leader.model_id), `${context} provider`);
    includes(leaderboardsHtml, `${featuredSet.comparison.comparison_round_count} rounds`, `${context} route completed count`);
  } else {
    includes(leaderboardsHtml, `${state.label} Track`, `${context} pending title`);
    includes(leaderboardsHtml, "Waiting for the first completed score", `${context} pending copy`);
    includes(leaderboardsHtml, "Waiting for first score", `${context} pending status`);
    includes(leaderboardsHtml, "Not ready", `${context} aggregate route state`);
  }

  if (state.latestResultRound) {
    includes(leaderboardsHtml, `${state.latestResultRound.round_id}, ${trackWindowLabel(state.latestResultRound)}`, `${context} latest route description`);
  }
  if (state.pendingRound) {
    if (!state.latestResultRound) {
      includes(leaderboardsHtml, `${state.pendingRound.round_id} is live. ${scoreEtaLine(state.pendingRound)}`, `${context} pending route description`);
    }
    includes(leaderboardsHtml, scoreEtaLine(state.pendingRound), `${context} live score eta`);
    includes(leaderboardsHtml, trackWindowLabel(state.pendingRound), `${context} live window`);
    includes(leaderboardsHtml, state.pendingRound.official_run_id, `${context} live run id`);
  }
  if (state.cumulative.comparison.comparison_round_count > 0) {
    includes(
      leaderboardsHtml,
      `${state.cumulative.comparison.comparison_round_count} all-available ${state.label.toLowerCase()} round`,
      `${context} aggregate route description`
    );
  }
}

if (latestPublishedResult?.latestResultRound && latestPublishedResult.winner) {
  const context = "leaderboards index latest published result";
  const latestRound = latestPublishedResult.latestResultRound;
  const returnRows = apiReadModel.returns.filter(
    (row) => row.round_id === latestRound.round_id && row.run_id === latestRound.official_run_id
  );
  includes(leaderboardsHtml, "Most Recent Published Result", context);
  includes(leaderboardsHtml, `${latestPublishedResult.label} Portfolio Returns`, context);
  includes(leaderboardsHtml, latestRound.round_id, `${context} round id`);
  includes(leaderboardsHtml, trackWindowLabel(latestRound), `${context} window`);
  includes(leaderboardsHtml, modelLabel(latestPublishedResult.winner.model_id), `${context} winner`);
  includes(leaderboardsHtml, percentPointLabel(latestPublishedResult.winner.portfolio_return_pct), `${context} winner return`);
  includes(leaderboardsHtml, `<span><strong>Models</strong>${latestPublishedResult.leaderboard.length}</span>`, `${context} model count`);
  includes(leaderboardsHtml, `<span><strong>Eligible assets</strong>${returnRows.length}</span>`, `${context} eligible asset count`);
}

const monthlyState = resultTrackState("monthly");
if (monthlyState.pendingRound && !monthlyState.latestResultRound) {
  const context = "latest monthly page pending state";
  includes(latestMonthlyHtml, "No monthly result has been published yet", context);
  includes(latestMonthlyHtml, monthlyState.pendingRound.round_id, `${context} round id`);
  includes(latestMonthlyHtml, monthlyState.pendingRound.official_run_id, `${context} run id`);
  includes(latestMonthlyHtml, monthlyState.pendingRound.entry_date, `${context} entry date`);
  includes(latestMonthlyHtml, monthlyState.pendingRound.exit_date, `${context} exit date`);
  includes(latestMonthlyHtml, "No Monthly Score Yet", context);
  includes(latestMonthlyHtml, "Current monthly portfolios", context);
  const portfolios = roundPortfolios(monthlyState.pendingRound);
  for (const portfolio of portfolios) {
    const portfolioContext = `${context} portfolio ${portfolio.model_id}`;
    includes(latestMonthlyHtml, modelLabel(portfolio.model_id), portfolioContext);
    includes(latestMonthlyHtml, portfolio.selected_option_id, portfolioContext);
    for (const allocation of portfolio.allocations ?? []) {
      includes(latestMonthlyHtml, allocation.option_id, `${portfolioContext} allocation ${allocation.option_id}`);
      includes(latestMonthlyHtml, allocationPctLabel(allocation.allocation_pct), `${portfolioContext} allocation ${allocation.option_id} pct`);
    }
  }
}
const latestResolvedMonthlyRound = latestRound("monthly", "resolved");
const latestMonthlyDisplayRound = latestResolvedMonthlyRound ?? latestActiveMonthly;
if (latestResolvedMonthlyRound) {
  validateLeaderboardTableIsland(latestMonthlyHtml, latestResolvedMonthlyRound, "latest monthly page");
  validateLatestOfficialResultsBrowser(latestMonthlyHtml, "monthly", "latest monthly page official result browser");
  includes(
    latestMonthlyHtml,
    'Browse Monthly <span class="no-orphan">Official Results</span>',
    "latest monthly page official result browser heading"
  );
  includes(latestMonthlyHtml, "Full monthly history", "latest monthly page official result browser cumulative link");

  const monthlyHeroIndex = latestMonthlyHtml.indexOf("Latest published monthly result");
  const monthlyBrowserIndex = latestMonthlyHtml.indexOf('Browse Monthly <span class="no-orphan">Official Results</span>');
  const monthlyLeaderboardIndex = latestMonthlyHtml.indexOf("Official monthly leaderboard");
  if (monthlyHeroIndex === -1) failures.push("latest monthly page missing latest result hero");
  if (monthlyBrowserIndex === -1) failures.push("latest monthly page missing official result browser");
  if (monthlyLeaderboardIndex === -1) failures.push("latest monthly page missing leaderboard section");
  if (monthlyHeroIndex !== -1 && monthlyBrowserIndex !== -1 && monthlyBrowserIndex < monthlyHeroIndex) {
    failures.push("latest monthly page official result browser appears before latest result hero");
  }
  if (monthlyBrowserIndex !== -1 && monthlyLeaderboardIndex !== -1 && monthlyBrowserIndex > monthlyLeaderboardIndex) {
    failures.push("latest monthly page official result browser appears after leaderboard section");
  }
}
if (latestMonthlyDisplayRound) {
  validateOfficialPicksIsland(latestMonthlyHtml, latestMonthlyDisplayRound, "latest monthly page");
}

const roundDecisionDates = apiReadModel.rounds.map((round) => round.decision_date).filter(Boolean).sort();
const roundsIndexDataset = datasetJsonLd(roundsIndexHtml, "rounds index JSON-LD");
expectEqual(roundsIndexDataset.datePublished, roundDecisionDates[0], "rounds index JSON-LD datePublished");
expectEqual(roundsIndexDataset.dateModified, roundDecisionDates.at(-1), "rounds index JSON-LD dateModified");

for (const round of apiReadModel.rounds) {
  const context = `rounds index ${round.round_id}`;
  includes(roundsIndexHtml, round.round_id, context);
  includes(roundsIndexHtml, `/rounds/${round.round_id}/`, `${context} proof link`);
  includes(roundsIndexHtml, roundTrackLabel(round), `${context} track`);
  includes(roundsIndexHtml, publicRoundStatusLabel(round), `${context} status`);
  includes(roundsIndexHtml, dateOnly(round.decision_deadline_utc), `${context} decision deadline`);
  includes(roundsIndexHtml, round.horizon, `${context} horizon`);
  includes(roundsIndexHtml, dateOnly(round.exit_date), `${context} exit date`);
  includes(roundsIndexHtml, round.methodology_version, `${context} methodology`);
  includes(roundsIndexHtml, round.official_run_id, `${context} official run`);
}

const universeVersions = loadUniverseVersions();
const latestUniverse = universeVersions[0];
validateRoundsIndexIsland(roundsIndexHtml);
validateUniverseTableIsland(universeHtml);
if (latestUniverse) {
  includes(universeHtml, latestUniverse.label, "universe page latest label");
  includes(universeHtml, `${latestUniverse.rows.length} total choices for new public rounds`, "universe page latest count");
  includes(universeHtml, `${latestUniverse.label} Option Table`, "universe page latest table title");
}
if (apiReadModel.current_universe_round_id) {
  includes(universeHtml, apiReadModel.current_universe_round_id, "universe page current round");
}
const universeRoundDates = apiReadModel.rounds
  .filter((round) => round.universe_version)
  .map((round) => round.decision_date)
  .filter(Boolean)
  .sort();
const currentUniverseRound = apiReadModel.rounds.find((round) => round.round_id === apiReadModel.current_universe_round_id);
const universeDataset = datasetJsonLd(universeHtml, "universe page JSON-LD");
expectEqual(universeDataset.datePublished, universeRoundDates[0], "universe page JSON-LD datePublished");
expectEqual(
  universeDataset.dateModified,
  currentUniverseRound?.decision_date ?? universeRoundDates.at(-1),
  "universe page JSON-LD dateModified"
);
for (const version of universeVersions) {
  const context = `universe page version ${version.label}`;
  includes(universeHtml, version.status, `${context} status`);
  includes(universeHtml, version.label, `${context} label`);
  includes(universeHtml, `${version.rows.length} options: ${version.detail}`, `${context} count and detail`);
  includes(universeHtml, version.file, `${context} file`);
}
for (const asset of latestUniverse?.rows ?? []) {
  const context = `universe page latest asset ${asset.option_id}`;
  includes(universeHtml, asset.option_id, `${context} option id`);
  includesAny(universeHtml, [asset.label, htmlText(asset.label)], `${context} name`);
  if (asset.ticker) includes(universeHtml, asset.ticker, `${context} ticker`);
  includes(universeHtml, asset.asset_class, `${context} asset class`);
  includes(universeHtml, asset.category, `${context} group`);
  includes(universeHtml, asset.risk_bucket, `${context} risk bucket`);
}

if (latestUniverse) {
  includes(methodologyHtml, `Universe ${latestUniverse.label}`, "methodology latest universe label");
  includes(methodologyHtml, `list has ${latestUniverse.rows.length} choices`, "methodology latest universe count");
}
for (const version of universeVersions.slice(1)) {
  includes(methodologyHtml, `${version.label} with ${version.rows.length} choices`, `methodology universe version ${version.label}`);
}
includes(methodologyHtml, "Model Behavior Labels And Pills", "methodology behavior profile section");
includes(methodologyHtml, apiReadModel.model_behavior?.methodology?.version ?? "", "methodology behavior profile version");
includes(methodologyHtml, "/models/patterns/#methodology", "methodology detailed behavior method link");
includes(methodologyHtml, "Realized returns and ranks", "methodology behavior outcome separation");

for (const [context, html] of [
  ["methodology", methodologyHtml],
  ["scoring", scoringHtml]
]) {
  includes(html, "100 * portfolio_return / oracle_return", `${context} CapitalBench Score formula`);
  includes(html, "max_possible_return - portfolio_return", `${context} regret formula`);
  includes(html, "portfolio_return - sp500_return", `${context} S&P formula`);
  includes(html, "summed model returns", `${context} cumulative score aggregation explanation`);
  includesAny(html, ["comparison sets", "Comparison Sets", "Comparison Set"], `${context} comparison set scope`);
  includesAny(html, ["All-available history", "all-available history", "All Available History"], `${context} all available history scope`);
  includesAny(html, ["misses a round", "missed rounds", "misses a resolved round"], `${context} missed round fairness scope`);
}
includes(scoringHtml, "Below 0:", "scoring score scale explanation");
includes(scoringHtml, "portfolio returns 3.93%", "scoring portfolio return example");
includes(scoringHtml, "score is 85.1", "scoring bounded score example");

includes(apiHtml, "cumulative rows divide total model return by total oracle return", "API docs cumulative CapitalBench Score definition");
includes(apiHtml, "cumulative rows report the average per-test oracle return", "API docs cumulative max possible definition");
includes(apiHtml, "/v1/risk-appetite", "API docs risk appetite endpoint");

const latestActiveWeeklyRound = latestRound("weekly", "active");
if (latestActiveWeeklyRound) includes(apiHtml, `/v1/rounds/${latestActiveWeeklyRound.round_id}/concentration`, "API docs concentration example");

const activePositioningApi = await dataApiBody("/api/v1/positioning/active?track=all&group_by=asset");
const activePositioningTop = activePositioningApi.data?.[0];
includes(apiHtml, htmlText("GET /v1/positioning/active?track=all&group_by=asset"), "API docs active positioning path");
includesJsonField(apiHtml, "portfolio_count", activePositioningApi.portfolio_count, "API docs active positioning portfolio count");
if (activePositioningTop) {
  includesJsonField(apiHtml, "key", activePositioningTop.key, "API docs active positioning top key");
  includesJsonField(apiHtml, "allocation_pct", activePositioningTop.allocation_pct, "API docs active positioning top allocation");
}

const assetHoldersApi = await dataApiBody("/api/v1/assets/SEMICONDUCTORS/model-holders?scope=active&track=weekly");
const assetHoldersTop = assetHoldersApi.data?.[0];
includes(apiHtml, htmlText("GET /v1/assets/SEMICONDUCTORS/model-holders?scope=active&track=weekly"), "API docs asset holders path");
includesJsonField(apiHtml, "portfolio_count", assetHoldersApi.portfolio_count, "API docs asset holders portfolio count");
if (assetHoldersTop) {
  includesJsonField(apiHtml, "key", assetHoldersTop.key, "API docs asset holders top model");
  includesJsonField(apiHtml, "allocation_pct", assetHoldersTop.allocation_pct, "API docs asset holders top allocation");
}

const livePerformanceApi = await dataApiBody("/api/v1/live/performance?track=all");
const livePerformanceTop = livePerformanceApi.data?.[0];
includes(apiHtml, htmlText("GET /v1/live/performance?track=all"), "API docs live performance path");
includesJsonField(apiHtml, "latest_price_date", livePerformanceApi.latest_price_date, "API docs live performance latest price date");
includesJsonField(apiHtml, "round_count", livePerformanceApi.round_count, "API docs live performance round count");
if (livePerformanceTop) {
  includesJsonField(apiHtml, "model_id", livePerformanceTop.model_id, "API docs live performance top model");
  includesJsonField(apiHtml, "portfolio_return_pct", livePerformanceTop.portfolio_return_pct, "API docs live performance top portfolio return");
  includesJsonField(apiHtml, "sp500_return_pct", livePerformanceTop.sp500_return_pct, "API docs live performance top S&P return");
  includesJsonField(apiHtml, "alpha_pp", livePerformanceTop.alpha_pp, "API docs live performance top alpha");
}

const riskAppetiteApi = await dataApiBody("/api/v1/risk-appetite");
includes(apiHtml, htmlText("GET /v1/risk-appetite"), "API docs risk appetite example path");
includesJsonField(
  apiHtml,
  "methodology_version",
  riskAppetiteApi.methodology_version,
  "API docs risk appetite methodology version"
);
includesJsonField(
  apiHtml,
  "score",
  riskAppetiteApi.current_decision_pulse?.score,
  "API docs risk appetite current score"
);
includesJsonField(
  apiHtml,
  "portfolio_count",
  riskAppetiteApi.outstanding_live_book?.portfolio_count,
  "API docs risk appetite outstanding portfolio count"
);
const riskDecisionHistoryExample = riskAppetiteApi.history?.decision_pulse?.at(-1);
const riskOutstandingHistoryExample = riskAppetiteApi.history?.outstanding_live_book?.at(-1);
if (riskDecisionHistoryExample) {
  includesJsonField(apiHtml, "date", riskDecisionHistoryExample.date, "API docs risk appetite history date");
  includesJsonField(
    apiHtml,
    "combined_score",
    riskDecisionHistoryExample.combined_score,
    "API docs risk appetite history combined score"
  );
}
if (riskOutstandingHistoryExample) {
  includesJsonField(
    apiHtml,
    "portfolio_count",
    riskOutstandingHistoryExample.portfolio_count,
    "API docs risk appetite history portfolio count"
  );
}

const latestWeeklyApi = await dataApiBody("/api/v1/leaderboards/latest?track=weekly");
const latestWeeklyApiTop = latestWeeklyApi.data?.[0];
includes(apiHtml, htmlText("GET /v1/leaderboards/latest?track=weekly"), "API docs latest weekly leaderboard path");
includesJsonField(apiHtml, "round_id", latestWeeklyApi.round_id, "API docs latest weekly round id");
if (latestWeeklyApiTop) {
  includesJsonField(apiHtml, "model_id", latestWeeklyApiTop.model_id, "API docs latest weekly top model");
  includesJsonField(apiHtml, "portfolio_return_pct", latestWeeklyApiTop.portfolio_return_pct, "API docs latest weekly top portfolio return");
  includesJsonField(apiHtml, "max_possible_return_pct", latestWeeklyApiTop.max_possible_return_pct, "API docs latest weekly max possible");
  includesJsonField(apiHtml, "capitalbench_score", latestWeeklyApiTop.capitalbench_score, "API docs latest weekly top score");
}

if (latestActiveWeeklyRound) {
  const concentrationPath = `/api/v1/rounds/${latestActiveWeeklyRound.round_id}/concentration`;
  const concentrationApi = await dataApiBody(concentrationPath);
  const concentrationTop = concentrationApi.assets?.[0];
  includes(apiHtml, concentrationPath.replace(/^\/api/, ""), "API docs round concentration path");
  includesJsonField(apiHtml, "round_id", concentrationApi.round_id, "API docs round concentration round id");
  includesJsonField(apiHtml, "model_count", concentrationApi.model_count, "API docs round concentration model count");
  if (concentrationTop) {
    includesJsonField(apiHtml, "option_id", concentrationTop.option_id, "API docs round concentration top option");
    includesJsonField(apiHtml, "allocation_pct", concentrationTop.allocation_pct, "API docs round concentration top allocation");
  }
}

const benchmarkStatus = buildBenchmarkStatus(apiReadModel);
const benchmarkTicker = buildBenchmarkTickerTape(apiReadModel);
const tickerCurrentRiskDateLabel = currentRiskDateLabel(apiReadModel.risk_appetite?.current_decision_pulse, "Latest live portfolios");
for (const [html, context] of [
  [indexHtml, "homepage benchmark ticker"],
  [apiHtml, "API page benchmark ticker"]
]) {
  includes(html, "CapitalBench Live", context);
  includes(html, "AI benchmark tape", `${context} brand value`);
  includes(html, "AI Positioning", `${context} risk item`);
  includes(html, tickerCurrentRiskDateLabel, `${context} risk date`);
  includes(html, "Model Agreement", `${context} agreement item`);
  includes(html, "Crowded Position", `${context} crowded position item`);
  includes(html, "Biggest Shift", `${context} positioning shift item`);
  if (benchmarkTicker.items.some((item) => item.key === "live-performance")) {
    includes(html, "Open Portfolio Leader", `${context} open portfolio leader item`);
    includes(html, "interim result, not yet scored", `${context} open portfolio disclaimer`);
  }
  includes(html, "Latest Weekly", `${context} latest official item`);
  includes(html, "Full Weekly History", `${context} cumulative item`);
  includes(html, "Data", `${context} data chip`);
  includes(html, "audited", `${context} audit coverage`);
  for (const item of benchmarkTicker.items) {
    includesAny(html, htmlTextVariants(item.label), `${context} ticker label ${item.key}`);
    includesAny(html, htmlTextVariants(item.value), `${context} ticker value ${item.key}`);
  }
  includesAny(html, htmlTextVariants(benchmarkTicker.data.value), `${context} data price value`);
  includesAny(html, htmlTextVariants(benchmarkTicker.data.detail), `${context} data audit detail`);
}
if (
  benchmarkStatus.nextScoreDate &&
  benchmarkStatus.latestPriceDate &&
  benchmarkStatus.nextScoreDate <= benchmarkStatus.latestPriceDate
) {
  failures.push(
    `freshness bar next scheduled score ${benchmarkStatus.nextScoreDate} is not after latest price close ${benchmarkStatus.latestPriceDate}`
  );
}

includes(
  indexHtml,
  'The benchmark <span class="hero-title-bridge">for AI capital</span> <span class="hero-title-tail">allocation</span>',
  "homepage hero title"
);
includes(
  indexHtml,
  "See how AI models perform against each other, how they invest and take risk, and how they perform in the real market.",
  "homepage hero positioning copy"
);
includes(indexHtml, "See how AI models", "homepage hero rotating copy prefix");
includes(indexHtml, "perform against each other.", "homepage hero rotating comparison phrase");
includes(indexHtml, "invest and take risk.", "homepage hero rotating behavior phrase");
includes(indexHtml, "perform in the real market.", "homepage hero rotating performance phrase");
includesAny(indexHtml, htmlTextVariants("Open Live Positions & Returns"), "homepage hero live dashboard CTA");
includes(indexHtml, "Get score alerts", "homepage hero score alert CTA");
includes(indexHtml, "Request API access", "homepage hero API CTA");
includes(indexHtml, 'What are AI models doing <span class="no-orphan">right now?</span>', "homepage AI positioning heading");
includes(indexHtml, 'Which models are <span class="no-orphan">performing best?</span>', "homepage model performance heading");
includes(indexHtml, "Choose benchmark score horizon", "homepage scorecard tablist");
includes(indexHtml, 'data-track-scorecard-tab="weekly"', "homepage weekly scorecard tab");
includes(indexHtml, 'data-track-scorecard-tab="monthly"', "homepage monthly scorecard tab");
includes(indexHtml, 'data-track-scorecard-panel="weekly"', "homepage weekly scorecard panel");
includes(indexHtml, 'data-track-scorecard-panel="monthly"', "homepage monthly scorecard panel");
const monthlyScorecardTabIndex = indexHtml.indexOf('data-track-scorecard-tab="monthly"');
const weeklyScorecardTabIndex = indexHtml.indexOf('data-track-scorecard-tab="weekly"');
if (monthlyScorecardTabIndex !== -1 && weeklyScorecardTabIndex !== -1 && monthlyScorecardTabIndex > weeklyScorecardTabIndex) {
  failures.push("homepage model performance scorecard tabs show weekly before monthly");
}
const aiPositioningIndex = indexHtml.indexOf('id="ai-positioning"');
const methodologyIndex = indexHtml.indexOf('id="how-it-works"');
const modelPerformanceIndex = indexHtml.indexOf('id="track-scorecards"');
const latestOfficialIndex = indexHtml.indexOf("data-latest-official-results");
const weeklyScorecardIndex = indexHtml.indexOf("Full-History Weekly Scores");
if (aiPositioningIndex === -1) failures.push("homepage AI positioning anchor missing");
if (methodologyIndex === -1) failures.push("homepage methodology anchor missing");
if (modelPerformanceIndex === -1) failures.push("homepage model performance section missing");
if (latestOfficialIndex === -1) failures.push("homepage latest official results controller missing");
if (methodologyIndex !== -1 && modelPerformanceIndex !== -1 && methodologyIndex < modelPerformanceIndex) {
  failures.push("homepage methodology section appears before benchmark results");
}
if (methodologyIndex !== -1 && weeklyScorecardIndex !== -1 && methodologyIndex < weeklyScorecardIndex) {
  failures.push("homepage methodology section appears before full-history weekly scores");
}
if (aiPositioningIndex !== -1 && modelPerformanceIndex !== -1 && modelPerformanceIndex > aiPositioningIndex) {
  failures.push("homepage model performance section appears after AI positioning");
}
if (latestOfficialIndex !== -1 && modelPerformanceIndex !== -1 && latestOfficialIndex < modelPerformanceIndex) {
  failures.push("homepage latest official results appear before model performance");
}
if (aiPositioningIndex !== -1 && methodologyIndex !== -1 && methodologyIndex < aiPositioningIndex) {
  failures.push("homepage methodology section appears before AI positioning");
}

includes(indexHtml, 'What happened in the latest <span class="no-orphan">scored rounds?</span>', "homepage latest official results heading");
includes(indexHtml, "Finished monthly and weekly rounds scored against real market returns.", "homepage latest official results purpose");
includes(indexHtml, 'data-latest-official-results', "homepage latest official results controller");
includes(indexHtml, 'data-latest-official-prev', "homepage latest official previous control");
includes(indexHtml, 'data-latest-official-next', "homepage latest official next control");
excludes(indexHtml, "Most Recent Finished Round", "homepage latest official old heading");
const latestMonthlyOfficialTabIndex = indexHtml.indexOf('data-latest-official-tab="monthly"');
const latestWeeklyOfficialTabIndex = indexHtml.indexOf('data-latest-official-tab="weekly"');
if (
  latestMonthlyOfficialTabIndex !== -1 &&
  latestWeeklyOfficialTabIndex !== -1 &&
  latestMonthlyOfficialTabIndex > latestWeeklyOfficialTabIndex
) {
  failures.push("homepage latest official result tabs show weekly before monthly");
}
includes(indexHtml, "Monthly and weekly are separate comparison tracks.", "homepage short horizon note");
includes(indexHtml, "Read scoring rules", "homepage scoring rules CTA");
includes(indexHtml, 'What makes each model <span class="no-orphan">test comparable?</span>', "homepage trust proof heading");
includes(indexHtml, 'What evidence supports <span class="no-orphan">each score?</span>', "homepage evidence panel heading");

for (const track of ["weekly", "monthly"]) {
  const label = trackLabel(track);
  const context = `homepage latest official ${track} result`;
  const resolvedRounds = apiReadModel.rounds
    .filter(
      (round) =>
        round.track === track &&
        round.status === "resolved" &&
        apiReadModel.results.some((row) => row.round_id === round.round_id && row.run_id === round.official_run_id)
    )
    .sort((left, right) => roundSortKey(right).localeCompare(roundSortKey(left)));
  if (resolvedRounds.length === 0) continue;

  includes(indexHtml, `data-latest-official-tab="${track}"`, `${context} tab`);
  includes(indexHtml, `<strong>${label}</strong><span>${resolvedRounds.length} completed`, `${context} tab count`);
  includes(indexHtml, `aria-label="Previous ${track} result"`, `${context} previous button`);
  includes(indexHtml, `aria-label="Next ${track} result"`, `${context} next button`);
  includes(indexHtml, `<b data-latest-official-position>1</b> of ${resolvedRounds.length}`, `${context} position`);

  const latestRound = resolvedRounds[0];
  const resultRows = apiReadModel.results
    .filter((row) => row.round_id === latestRound.round_id && row.run_id === latestRound.official_run_id)
    .sort((left, right) => left.rank - right.rank);
  const returnRows = apiReadModel.returns.filter((row) => row.round_id === latestRound.round_id && row.run_id === latestRound.official_run_id);
  const benchmarkReturn = returnRows.find((row) => row.is_benchmark)?.return_pct;
  const maxReturnRow = [...returnRows]
    .filter((row) => typeof row.return_pct === "number")
    .sort((left, right) => right.return_pct - left.return_pct)[0];
  const allocationRows = apiReadModel.allocations.filter((row) => row.round_id === latestRound.round_id && row.run_id === latestRound.official_run_id);

  includes(indexHtml, `${label} result scored ${dateLabel(latestRound.exit_date)}`, `${context} title`);
  includes(indexHtml, `Audit ID: ${latestRound.round_id}`, `${context} audit id`);
  includes(indexHtml, `<span><strong>Scored</strong>${dateLabel(latestRound.exit_date)}</span>`, `${context} scored date`);
  includes(indexHtml, `<span><strong>Window</strong>${dateLabel(latestRound.entry_date)} to ${dateLabel(latestRound.exit_date)}</span>`, `${context} window`);
  includes(indexHtml, `<span><strong>Models</strong>${resultRows.length}</span>`, `${context} model count`);
  includes(indexHtml, `<span><strong>Asset choices</strong>${returnRows.length}</span>`, `${context} asset count`);
  includes(indexHtml, `<span><strong>Leader</strong>${modelLabel(resultRows[0]?.model_id)}</span>`, `${context} leader`);
  includes(indexHtml, `<span><strong>Horizon</strong>${label}</span>`, `${context} track label`);
  includes(indexHtml, `${label} official result`, `${context} chart label`);
  includes(indexHtml, "S&amp;P 500 benchmark", `${context} chart benchmark legend`);

  if (resolvedRounds.length > 1) {
    const oldestRound = resolvedRounds.at(-1);
    includes(indexHtml, `${label} result scored ${dateLabel(oldestRound.exit_date)}`, `${context} older result rendered`);
  }

  if (typeof benchmarkReturn === "number") {
    includes(indexHtml, percentPointLabel(benchmarkReturn), `${context} S&P 500 return`);
    includes(indexHtml, "Benchmark return over the same scoring window", `${context} S&P 500 reference`);
  } else {
    failures.push(`${context} missing benchmark return in generated data`);
  }

  if (maxReturnRow) {
    includes(indexHtml, "Maximum possible return", `${context} max possible legend`);
    includes(indexHtml, "Max possible", `${context} max possible row`);
    includes(indexHtml, percentPointLabel(maxReturnRow.return_pct), `${context} max possible return`);
    includes(indexHtml, `100% ${htmlText(assetDisplay(maxReturnRow))} hindsight ceiling`, `${context} max possible label`);
    if (typeof benchmarkReturn === "number") {
      includes(indexHtml, signedPpLabel(maxReturnRow.return_pct - benchmarkReturn), `${context} max possible minus S&P`);
    }
  } else {
    failures.push(`${context} missing max-return row in generated data`);
  }

  for (const row of resultRows) {
    const modelContext = `${context} ${row.model_id}`;
    includes(indexHtml, modelLabel(row.model_id), modelContext);
    includes(indexHtml, percentPointLabel(row.portfolio_return_pct), `${modelContext} portfolio return`);
    includes(indexHtml, signedPpLabel(row.alpha_pp), `${modelContext} alpha`);
    includes(indexHtml, htmlText(`${modelLabel(row.model_id)}: ${percentPointLabel(row.portfolio_return_pct)}.`), `${modelContext} chart tooltip`);

    const modelAllocations = allocationRows
      .filter((allocation) => allocation.model_id === row.model_id)
      .sort((left, right) => left.allocation_rank - right.allocation_rank || right.allocation_bps - left.allocation_bps);
    if (modelAllocations.length === 0) {
      failures.push(`${modelContext} has no allocation rows`);
    }
    for (const allocation of modelAllocations) {
      const allocationContext = `${modelContext} allocation ${allocation.option_id}`;
      const shortLabel = allocation.ticker || allocation.label || allocation.option_id;
      includesAny(indexHtml, htmlTextVariants(assetDisplay(allocation)), `${allocationContext} full label`);
      includesAny(indexHtml, htmlTextVariants(shortLabel), `${allocationContext} short label`);
      includes(indexHtml, allocationPctLabel(allocation.allocation_pct), `${allocationContext} allocation pct`);
    }
  }
}

for (const track of ["weekly", "monthly"]) {
  const state = buildHomepageTrackState(track);
  if (!state) continue;
  const label = track === "weekly" ? "Weekly" : "Monthly";
  const context = `live dashboard latest ${track} model portfolios`;
  const { round, portfolios, assets, top_asset: topAsset } = state;

  includes(liveHtml, `${label} model portfolios`, context);
  includes(liveHtml, round.round_id, `${context} round id`);
  includes(liveHtml, `${round.entry_date} to ${round.exit_date}`, `${context} score window`);
  includes(liveHtml, trackStatusLabel(round), `${context} status`);

  if (portfolios.length > 0) {
    for (const portfolio of portfolios) {
      const portfolioContext = `${context} ${portfolio.model_id}`;
      includes(liveHtml, modelLabel(portfolio.model_id), portfolioContext);
      for (const allocation of portfolio.allocations ?? []) {
        includesAny(liveHtml, htmlTextVariants(optionShortDisplay(allocation)), `${portfolioContext} allocation ${allocation.option_id} label`);
        includes(liveHtml, allocationPctLabel(allocation.allocation_pct), `${portfolioContext} allocation ${allocation.option_id}`);
      }
    }

    if (topAsset) {
      includesAny(liveHtml, [optionDisplay(topAsset), htmlText(optionDisplay(topAsset))], `${context} shared top allocation`);
      includes(liveHtml, `Average across ${portfolios.length} frozen model portfolios.`, `${context} model count`);
    } else {
      failures.push(`${context} has portfolios but no concentration top asset`);
    }
    includes(liveHtml, `Top 3 <strong>${allocationPctLabel(state.top_three_share_pct)}</strong>`, `${context} top-three concentration`);
    includes(liveHtml, `Spread <strong>${state.effective_asset_count.toFixed(1)} assets</strong>`, `${context} effective asset count`);

    for (const asset of assets.slice(0, 4)) {
      includesAny(liveHtml, [optionDisplay(asset), htmlText(optionDisplay(asset))], `${context} exposure ${asset.option_id}`);
      includes(liveHtml, allocationPctLabel(asset.average_pct), `${context} exposure ${asset.option_id} average allocation`);
    }
  } else {
    includes(liveHtml, `No model portfolios yet.`, context);
  }
}

validateLivePerformanceIsland(liveHtml);
validateActiveExposureIsland(liveHtml);
const liveRisk = apiReadModel.risk_appetite;
const livePulse = liveRisk.current_decision_pulse;
const homepageCurrentRiskDateLabel = currentRiskDateLabel(livePulse, "Latest live portfolios");
const liveCurrentRiskDateLabel = currentRiskDateLabel(livePulse, "Latest open portfolios");
const riskAppetiteCurrentRiskDateLabel = currentRiskDateLabel(livePulse, "Latest active portfolios");
includes(indexHtml, "Current risk appetite", "homepage current risk appetite");
includes(indexHtml, homepageCurrentRiskDateLabel, "homepage current risk date");
includes(liveHtml, liveCurrentRiskDateLabel, "live dashboard current risk date");
includes(indexHtml, "/risk-appetite", "homepage model risk methodology link");
includes(indexHtml, "View historical risk trend", "homepage model risk history link");
includes(indexHtml, pulseScore(livePulse.score), "homepage model risk combined score");
includes(indexHtml, signedPulseChangeLabel(livePulse.change_from_previous), "homepage model risk change");
includes(indexHtml, livePulse.agreement.label, "homepage model risk agreement");
includes(indexHtml, livePulse.regime, "homepage model risk regime");
includes(indexHtml, pulseScore(liveRisk.outstanding_live_book.score), "homepage outstanding live-book risk score");
for (const asset of livePulse.top_assets.slice(0, 6)) {
  includes(indexHtml, asset.ticker || asset.option_id, `homepage model risk driver ${asset.option_id}`);
  includes(indexHtml, pctValue(asset.allocation_pct), `homepage model risk driver allocation ${asset.option_id}`);
}
for (const regime of livePulse.regime_exposure.slice(0, 5)) {
  includes(indexHtml, regime.label, `homepage model risk regime ${regime.key}`);
  includes(indexHtml, pctValue(regime.allocation_pct), `homepage model risk regime allocation ${regime.key}`);
}

const riskConfig = parseYamlText(readRepoText("configs", "asset_risk_model.yaml")) ?? {};
includes(riskAppetiteHtml, "AI Risk Appetite", "risk appetite page title");
includes(riskAppetiteHtml, `methodology v${riskConfig.version}`, "risk appetite methodology version");
includes(riskAppetiteHtml, "Current risk appetite", "risk appetite current risk label");
includes(riskAppetiteHtml, riskAppetiteCurrentRiskDateLabel, "risk appetite current risk date");
includes(riskAppetiteHtml, pulseDateLabel(livePulse.weekly, "Latest weekly decision"), "risk appetite weekly risk date");
includes(riskAppetiteHtml, pulseDateLabel(livePulse.monthly, "Latest monthly decision"), "risk appetite monthly risk date");
includes(riskAppetiteHtml, pulseScore(livePulse.score), "risk appetite current score");
includes(riskAppetiteHtml, pulseScore(livePulse.weekly?.score), "risk appetite weekly score");
includes(riskAppetiteHtml, pulseScore(livePulse.monthly?.score), "risk appetite monthly score");
includes(riskAppetiteHtml, pulseScore(liveRisk.outstanding_live_book.score), "risk appetite outstanding score");
includes(riskAppetiteHtml, signedPulseChangeLabel(livePulse.change_from_previous), "risk appetite change");
includes(riskAppetiteHtml, livePulse.regime, "risk appetite regime");
includes(riskAppetiteHtml, livePulse.agreement.label, "risk appetite agreement");
includes(riskAppetiteHtml, "Tight means below 5", "risk appetite agreement tight threshold");
includes(riskAppetiteHtml, "Mixed means 5 to 12 points", "risk appetite agreement mixed threshold");
includes(riskAppetiteHtml, "Divided means above 12 points", "risk appetite agreement divided threshold");
includes(riskAppetiteHtml, "Historical AI Risk Appetite", "risk appetite historical chart");
includes(riskAppetiteHtml, "Pulse", "risk appetite pulse tab");
includes(riskAppetiteHtml, "Agreement", "risk appetite agreement tab");
includes(riskAppetiteHtml, "Regime Mix", "risk appetite regime tab");
includes(riskAppetiteHtml, "Live Book", "risk appetite live-book tab");
includes(
  riskAppetiteHtml,
  "Historical points are reconstructed only from portfolios and dates in the public record.",
  "risk appetite historical scope note"
);
includes(riskAppetiteHtml, "Portfolio Pulse = 50 + 50 × Σ(allocation weight × asset risk-on loading)", "risk appetite portfolio formula");
includes(riskAppetiteHtml, "Combined Pulse = 50% × Weekly Pulse + 50% × Monthly Pulse", "risk appetite combined formula");
includes(riskAppetiteHtml, `${liveRisk.outstanding_live_book.portfolio_count} unresolved portfolios`, "risk appetite outstanding portfolio count");
includes(riskAppetiteHtml, "How Risk Metrics Feed Behavior Profiles", "risk appetite model behavior methodology");
includes(riskAppetiteHtml, "Round-to-round turnover equals one-half of the summed absolute allocation change", "risk appetite behavior turnover formula");
const riskHistoryProps = astroIslandProps(riskAppetiteHtml, "RiskAppetiteHistoryChart");
const renderedDecisionHistory = Array.isArray(riskHistoryProps.decisionHistory) ? riskHistoryProps.decisionHistory : [];
const renderedOutstandingHistory = Array.isArray(riskHistoryProps.outstandingHistory)
  ? riskHistoryProps.outstandingHistory
  : [];
expectEqual(
  renderedDecisionHistory.length,
  liveRisk.history.decision_pulse.length,
  "risk appetite chart decision-history point count"
);
expectEqual(
  renderedOutstandingHistory.length,
  liveRisk.history.outstanding_live_book.length,
  "risk appetite chart outstanding-history point count"
);
const latestDecisionHistory = liveRisk.history.decision_pulse.at(-1);
const latestRenderedDecisionHistory = renderedDecisionHistory.at(-1);
const latestOutstandingHistory = liveRisk.history.outstanding_live_book.at(-1);
const latestRenderedOutstandingHistory = renderedOutstandingHistory.at(-1);
if (latestDecisionHistory && latestRenderedDecisionHistory) {
  expectEqual(latestRenderedDecisionHistory.date, latestDecisionHistory.date, "risk appetite chart latest decision date");
  expectClose(
    latestRenderedDecisionHistory.combined_score,
    latestDecisionHistory.combined_score,
    "risk appetite chart latest decision score"
  );
}
if (latestOutstandingHistory && latestRenderedOutstandingHistory) {
  expectEqual(
    latestRenderedOutstandingHistory.date,
    latestOutstandingHistory.date,
    "risk appetite chart latest outstanding date"
  );
  expectEqual(
    latestRenderedOutstandingHistory.portfolio_count,
    latestOutstandingHistory.portfolio_count,
    "risk appetite chart latest outstanding portfolio count"
  );
}
expectEqual(riskHistoryProps.scale?.minimum, liveRisk.scale.minimum, "risk appetite chart scale minimum");
expectEqual(riskHistoryProps.scale?.maximum, liveRisk.scale.maximum, "risk appetite chart scale maximum");
includes(indexHtml, "Model Risk Benchmark", "homepage model risk benchmark title");
includes(riskAppetiteHtml, "Model Risk Benchmark", "risk appetite model risk benchmark title");
includes(riskAppetiteHtml, "Higher means more risk-seeking, not better.", "risk appetite benchmark direction note");
for (const profile of apiReadModel.model_behavior?.profiles ?? []) {
  const modelContext = `model risk benchmark ${profile.model_id}`;
  const overallScore = pulseScore(profile.metrics?.average_risk_pulse);
  const portfolioCount = String(profile.sample?.portfolio_count ?? 0);
  includes(indexHtml, profile.label, `homepage ${modelContext} label`);
  includes(indexHtml, overallScore, `homepage ${modelContext} score`);
  includes(indexHtml, portfolioCount, `homepage ${modelContext} portfolio count`);
  includes(riskAppetiteHtml, profile.label, `risk appetite ${modelContext} label`);
  includes(riskAppetiteHtml, overallScore, `risk appetite ${modelContext} score`);
  includes(riskAppetiteHtml, portfolioCount, `risk appetite ${modelContext} portfolio count`);
}
for (const asset of livePulse.top_assets.slice(0, 10)) {
  includesAny(riskAppetiteHtml, [asset.label, htmlText(asset.label)], `risk appetite driver ${asset.option_id}`);
  includes(riskAppetiteHtml, riskPagePct(asset.allocation_pct), `risk appetite driver allocation ${asset.option_id}`);
}
for (const [optionId, definition] of Object.entries(riskConfig.assets ?? {})) {
  const asset = apiReadModel.assets.find((row) => row.option_id === optionId);
  includesAny(
    riskAppetiteHtml,
    [asset?.label ?? optionId, htmlText(asset?.label ?? optionId)],
    `risk appetite asset definition ${optionId}`
  );
  includes(
    riskAppetiteHtml,
    `${Number(definition.risk_on_loading) > 0 ? "+" : ""}${Number(definition.risk_on_loading).toFixed(2)}`,
    `risk appetite asset loading ${optionId}`
  );
}
const largestActiveExposure = activeExposure.rows[0];
if (largestActiveExposure) {
  includes(liveHtml, "Live AI positioning", "live dashboard active exposure");
  const largestActiveExposureSentence = `${assetDisplay(largestActiveExposure)} is the largest live allocation.`;
  includesAny(
    liveHtml,
    [largestActiveExposureSentence, htmlText(largestActiveExposureSentence)],
    "live dashboard active exposure top asset"
  );
  includes(liveHtml, compactExposurePct(largestActiveExposure.exposure_pct), "live dashboard active exposure top percentage");
  includesAny(
    liveHtml,
    [
      `${largestActiveExposure.portfolios.size} of ${activeExposure.portfolio_count}`,
      `${largestActiveExposure.portfolios.size}<!-- --> of <!-- -->${activeExposure.portfolio_count}`
    ],
    "live dashboard active exposure holder count"
  );
  includes(liveHtml, compactExposurePct(largestActiveExposure.weekly_share_pct), "live dashboard active exposure weekly share");
  includes(liveHtml, compactExposurePct(largestActiveExposure.monthly_share_pct), "live dashboard active exposure monthly share");
  includes(liveHtml, "Top allocations", "live dashboard active exposure scope");
}

const livePerformance = buildLivePerformanceSummary();
if (livePerformance.modelRows.length > 0) {
  const liveLeader = livePerformance.modelRows[0];
  includes(liveHtml, "Current Frozen Model Portfolios", "live dashboard frozen portfolios heading");
  includes(liveHtml, "Current Scoring Calendar", "live dashboard scoring calendar heading");
  includes(liveHtml, "Live Portfolio Returns", "live dashboard live performance");
  includes(liveHtml, String(livePerformance.open_round_count), "live dashboard live performance open round count");
  includes(liveHtml, shortDate(livePerformance.latest_price_date), "live dashboard live performance latest close");
  includes(liveHtml, shortDate(livePerformance.next_final_date), "live dashboard live performance next final date");
  if (livePerformance.next_final_date && livePerformance.latest_price_date && livePerformance.next_final_date <= livePerformance.latest_price_date) {
    failures.push(
      `live dashboard live performance next final date ${livePerformance.next_final_date} is not after latest close ${livePerformance.latest_price_date}`
    );
  }
  includes(liveHtml, liveLeader.label, "live dashboard live performance leader");
  includes(liveHtml, signedPercentPointLabel(liveLeader.return_pct), "live dashboard live performance leader return");
  includes(liveHtml, signedPercentPointLabel(liveLeader.benchmark_return_pct), "live dashboard live performance leader benchmark return");
  includes(liveHtml, signedPercentPointLabel(liveLeader.alpha_pp), "live dashboard live performance leader alpha");
  includes(liveHtml, signedPercentPointLabel(livePerformance.benchmark_return_pct), "live dashboard live performance S&P 500 return");
  includes(liveHtml, "Interim returns use live rounds only", "live dashboard live performance scope");
  includes(indexHtml, 'What is still <span class="no-orphan">in progress?</span>', "homepage live dashboard teaser heading");
  includesAny(indexHtml, htmlTextVariants("Open Live Positions & Returns"), "homepage live dashboard teaser CTA");
}

const latestResolvedWeeklyRound = latestRound("weekly", "resolved");
if (latestResolvedWeeklyRound) {
  const latestWeeklyHtml = readHtml("leaderboards/latest-weekly/index.html");
  validateLeaderboardTableIsland(latestWeeklyHtml, latestResolvedWeeklyRound, "latest weekly page");
  validateLatestOfficialResultsBrowser(latestWeeklyHtml, "weekly", "latest weekly page official result browser");
  includes(
    latestWeeklyHtml,
    'Browse Weekly <span class="no-orphan">Official Results</span>',
    "latest weekly page official result browser heading"
  );
  includes(latestWeeklyHtml, "Full weekly history", "latest weekly page official result browser cumulative link");
  const weeklyReadoutIndex = latestWeeklyHtml.indexOf("Investor readout");
  const weeklyBrowserIndex = latestWeeklyHtml.indexOf('Browse Weekly <span class="no-orphan">Official Results</span>');
  const weeklyProofIndex = latestWeeklyHtml.indexOf("Audit and data links");
  if (weeklyReadoutIndex === -1) failures.push("latest weekly page missing investor readout");
  if (weeklyBrowserIndex === -1) failures.push("latest weekly page missing official result browser");
  if (weeklyProofIndex === -1) failures.push("latest weekly page missing audit/data links");
  if (weeklyReadoutIndex !== -1 && weeklyBrowserIndex !== -1 && weeklyBrowserIndex < weeklyReadoutIndex) {
    failures.push("latest weekly page official result browser appears before investor readout");
  }
  if (weeklyBrowserIndex !== -1 && weeklyProofIndex !== -1 && weeklyBrowserIndex > weeklyProofIndex) {
    failures.push("latest weekly page official result browser appears after audit/data links");
  }
  const latestWeeklyDisplayRound = latestResolvedWeeklyRound ?? latestActiveWeeklyRound;
  if (latestWeeklyDisplayRound) validateOfficialPicksIsland(latestWeeklyHtml, latestWeeklyDisplayRound, "latest weekly page");
  const latestWeeklyRows = apiReadModel.results
    .filter((row) => row.round_id === latestResolvedWeeklyRound.round_id && row.run_id === latestResolvedWeeklyRound.official_run_id)
    .sort((left, right) => left.rank - right.rank);
  const latestWeeklyWinner = latestWeeklyRows[0];
  const latestWeeklyMaxReturnRow = apiReadModel.returns
    .filter((row) => row.round_id === latestResolvedWeeklyRound.round_id && row.run_id === latestResolvedWeeklyRound.official_run_id)
    .sort((left, right) => Number(right.return_pct ?? -Infinity) - Number(left.return_pct ?? -Infinity))[0];
  includes(latestWeeklyHtml, latestResolvedWeeklyRound.entry_date, "latest weekly page entry date");
  includes(latestWeeklyHtml, latestResolvedWeeklyRound.exit_date, "latest weekly page exit date");
  includes(latestWeeklyHtml, latestResolvedWeeklyRound.round_id, "latest weekly page resolved round id");
  if (latestWeeklyWinner) {
    includes(latestWeeklyHtml, modelLabel(latestWeeklyWinner.model_id), "latest weekly page winner");
    includes(latestWeeklyHtml, percentPointLabel(latestWeeklyWinner.portfolio_return_pct), "latest weekly page winner return");
    includes(latestWeeklyHtml, percentPointLabel(latestWeeklyWinner.benchmark_return_pct), "latest weekly page benchmark return");
    includes(latestWeeklyHtml, "CapitalBench Score", "latest weekly page score audit label");
    includes(latestWeeklyHtml, "vs max possible", "latest weekly page score scale label");
    includes(
      latestWeeklyHtml,
      "100 matches the maximum possible return; negative scores preserve the size of a loss.",
      "latest weekly page score scale explanation"
    );
    includes(latestWeeklyHtml, scoreLabel(latestWeeklyWinner.capitalbench_score), "latest weekly page winner score audit");
    includes(
      latestWeeklyHtml,
      `portfolio ${percentPointLabel(latestWeeklyWinner.portfolio_return_pct)} · best asset ${percentPointLabel(latestWeeklyWinner.max_possible_return_pct)}`,
      "latest weekly page score audit formula values"
    );
  }
  for (const row of latestWeeklyRows) {
    includes(latestWeeklyHtml, modelLabel(row.model_id), `latest weekly page result ${row.model_id}`);
    includes(latestWeeklyHtml, row.selected_option_id, `latest weekly page primary pick ${row.model_id}`);
    includes(latestWeeklyHtml, percentPointLabel(row.portfolio_return_pct), `latest weekly page portfolio return ${row.model_id}`);
    includes(latestWeeklyHtml, percentPointLabel(row.benchmark_return_pct), `latest weekly page benchmark return ${row.model_id}`);
    includes(latestWeeklyHtml, signedPpLabel(row.alpha_pp), `latest weekly page alpha ${row.model_id}`);
    includes(latestWeeklyHtml, percentPointLabel(row.regret_vs_best_option_pct), `latest weekly page regret ${row.model_id}`);
    includes(latestWeeklyHtml, "CapitalBench Score audit", `latest weekly page score audit ${row.model_id}`);
    includesCollapsed(
      latestWeeklyHtml,
      `score ${scoreLabel(row.capitalbench_score)} · portfolio ${percentPointLabel(row.portfolio_return_pct)} · max possible ${percentPointLabel(row.max_possible_return_pct)}: ${assetDisplay(latestWeeklyMaxReturnRow)}`,
      `latest weekly page score formula ${row.model_id}`
    );
  }
  const weeklyScorecard = expectedScorecardData("weekly");
  const weeklyCumulative = weeklyScorecard.cumulative;
  const weeklyLeader = weeklyCumulative.data.find((row) => row.is_rank_eligible);
  const weeklyBenchmarkScore = weeklyScorecard.normalizedRows.find((row) => row.key === "sp500");
  includes(latestWeeklyHtml, "Main Benchmark Scale", "latest weekly page oracle score panel");
  includes(latestWeeklyHtml, "Latest Round CapitalBench Score", "latest weekly page latest oracle tab");
  includes(latestWeeklyHtml, "Full-History Weekly CapitalBench Score", "latest weekly page full-history oracle tab");
  includes(latestWeeklyHtml, "Max possible is always 100", "latest weekly page oracle scale explanation");
  includes(latestWeeklyHtml, "Cumulative Weekly Results", "latest weekly page cumulative context");
  includes(latestWeeklyHtml, "CapitalBench Score By Completed Weekly Round", "latest weekly page weekly trend");
  includes(
    latestWeeklyHtml,
    "CapitalBench Score = total portfolio return / total max-possible return × 100.",
    "latest weekly page cumulative table formula"
  );
  includes(latestWeeklyHtml, `${weeklyCumulative.comparison.comparison_round_count} completed rounds`, "latest weekly page cumulative round count");
  if (weeklyLeader) {
    includes(latestWeeklyHtml, weeklyLeader.label, "latest weekly page cumulative leader");
    includes(latestWeeklyHtml, scoreLabel(weeklyLeader.capitalbench_score), "latest weekly page cumulative leader score");
  }
  if (weeklyBenchmarkScore && typeof weeklyBenchmarkScore.value === "number") {
    includes(latestWeeklyHtml, scoreLabel(weeklyBenchmarkScore.value), "latest weekly page cumulative S&P 500 score");
  }
  includes(latestWeeklyHtml, "100.0", "latest weekly page max possible score");
  for (const roundId of weeklyCumulative.comparison.comparison_round_ids) {
    includes(latestWeeklyHtml, roundId, `latest weekly page cumulative round ${roundId}`);
  }
  for (const row of weeklyCumulative.data) {
    includes(latestWeeklyHtml, row.label, `latest weekly page cumulative row ${row.model_id}`);
    includes(latestWeeklyHtml, scoreLabel(row.capitalbench_score), `latest weekly page cumulative score ${row.model_id}`);
    includes(latestWeeklyHtml, `${row.tests_included}/${row.tests_required} weekly rounds`, `latest weekly page cumulative scope ${row.model_id}`);
  }
  if (latestActiveWeeklyRound && latestActiveWeeklyRound.round_id !== latestResolvedWeeklyRound.round_id) {
    includes(latestWeeklyHtml, latestActiveWeeklyRound.round_id, "latest weekly page current active round");
  }
}

for (const round of apiReadModel.rounds) {
  const context = `round page ${round.round_id}`;
  const html = readHtml(`rounds/${round.round_id}/index.html`);
  includes(html, round.round_id, context);
  includes(html, round.official_run_id, context);
  includes(html, round.entry_date, context);
  includes(html, round.exit_date, context);
  includes(html, publicRoundStatusLabel(round), context);
  const roundDataset = datasetJsonLd(html, `${context} JSON-LD`);
  const roundPublishedDate = round.decision_date || round.entry_date;
  const roundPerformanceDates = (apiReadModel.interim_performance ?? [])
    .filter((row) => row.round_id === round.round_id && row.run_id === round.official_run_id)
    .map((row) => row.price_date || row.target_date);
  const roundModifiedDate = latestDate([
    roundPublishedDate,
    round.status === "resolved" ? round.exit_date : undefined,
    ...roundPerformanceDates
  ]);
  expectEqual(roundDataset.datePublished, roundPublishedDate, `${context} JSON-LD datePublished`);
  expectEqual(roundDataset.dateModified, roundModifiedDate, `${context} JSON-LD dateModified`);
  expectEqual(roundDataset.temporalCoverage, `${round.entry_date}/${round.exit_date}`, `${context} JSON-LD temporalCoverage`);
  validateOfficialPicksIsland(html, round, context);
  validateLeaderboardTableIsland(html, round, context);
  validateRoundPerformanceIsland(html, round, context);
  validateRoundTableIslands(html, round, context);

  const portfolios = apiReadModel.portfolios.filter(
    (portfolio) => portfolio.round_id === round.round_id && portfolio.run_id === round.official_run_id
  );
  if (portfolios.length !== round.model_count) {
    failures.push(`${context} model_count ${round.model_count} does not match generated portfolio count ${portfolios.length}`);
  }
  const optionCount = roundOptionCount(round.round_id);
  const entryPriceRows = roundEntryPriceRows(round.round_id);
  const proofFileCount = roundProofFileCount(round);
  const decisionNoun = "portfolios";
  if (proofFileCount !== null) {
    includes(html, `${proofFileCount} public audit hashes`, `${context} audit hash count`);
    includes(html, `${proofFileCount} artifacts published`, `${context} audit artifact count`);
  }
  if (round.status === "draft") {
    includes(html, "Official provider submissions have not been collected yet.", `${context} draft portfolio state`);
  } else {
    includes(html, `${portfolios.length} valid model ${decisionNoun}`, `${context} valid model portfolio count`);
  }
  if (entryPriceRows.length > 0) includes(html, `${entryPriceRows.length} starting-price rows published`, `${context} entry price count`);
  if (optionCount !== null) {
    includes(html, `${optionCount} saved choices`, `${context} saved choice count`);
    includes(html, `${optionCount} model-facing choices`, `${context} model-facing choice count`);
  }

  const primaryPick = primaryPickCounts(portfolios);
  if (primaryPick) {
    const [optionId, count] = primaryPick;
    includes(html, optionId, `${context} most common primary pick`);
    includes(html, `${count} of ${portfolios.length} models selected`, `${context} most common allocation count`);
    const consensusPrice = entryPriceRows.find((row) => row.option_id === optionId);
    if (consensusPrice?.price !== undefined) includes(html, `$${consensusPrice.price.toFixed(2)}`, `${context} consensus start price`);
  }

  const concentration = buildRoundConcentration(round);
  if (concentration.assets.length > 0) {
    includes(html, "Where Models Concentrated In This Round", `${context} consensus section`);
    includes(html, allocationPctLabel(concentration.top_asset_share_pct), `${context} consensus top exposure pct`);
    includes(html, allocationPctLabel(concentration.top_three_share_pct), `${context} consensus top-three pct`);
    includes(html, effectiveSpreadLabel(concentration.effective_asset_count), `${context} consensus effective spread`);
    includes(html, `Average allocation across ${concentration.model_count} model portfolios`, `${context} consensus model count`);
    for (const asset of concentration.assets.slice(0, 8)) {
      const assetContext = `${context} consensus asset ${asset.option_id}`;
      includesAny(html, [optionDisplay(asset), htmlText(optionDisplay(asset))], `${assetContext} label`);
      includes(html, allocationPctLabel(asset.average_pct), `${assetContext} average allocation`);
      includes(html, `${asset.holders.length} model${asset.holders.length === 1 ? "" : "s"}`, `${assetContext} holder count`);
      for (const holder of asset.holders.slice(0, 4)) {
        includes(html, modelLabel(holder.model_id), `${assetContext} holder ${holder.model_id}`);
        includes(html, allocationPctLabel(holder.allocation_pct), `${assetContext} holder ${holder.model_id} allocation`);
      }
    }
  }

  for (const portfolio of portfolios) {
    includes(html, modelLabel(portfolio.model_id), `${context} portfolio ${portfolio.model_id}`);
    includes(html, portfolio.selected_option_id, `${context} portfolio ${portfolio.model_id}`);
    for (const allocation of portfolio.allocations) {
      includes(html, allocation.option_id, `${context} allocation ${portfolio.model_id}/${allocation.option_id}`);
      includesAny(html, allocationLabels(allocation.allocation_pct), `${context} allocation ${portfolio.model_id}/${allocation.option_id}`);
    }
  }

  const resultRows = apiReadModel.results
    .filter((row) => row.round_id === round.round_id && row.run_id === round.official_run_id)
    .sort((left, right) => left.rank - right.rank);
  if (round.status === "resolved") {
    if (resultRows.length === 0) failures.push(`${context} is resolved but has no generated result rows`);
    const returns = apiReadModel.returns.filter((row) => row.round_id === round.round_id && row.run_id === round.official_run_id);
    const benchmark = returns.find((row) => row.is_benchmark);
    const maxReturnRow = [...returns].sort((left, right) => Number(right.return_pct ?? -Infinity) - Number(left.return_pct ?? -Infinity))[0];
    const maxReturn = maxReturnRow?.return_pct ?? -Infinity;
    if (benchmark) includes(html, percentPointLabel(benchmark.return_pct), `${context} S&P 500 result`);
    if (Number.isFinite(maxReturn)) includes(html, percentPointLabel(maxReturn), `${context} max possible result`);
    includes(html, `${returns.length} entry and exit price rows support the final score`, `${context} scoring price row count`);
    includes(html, "What Moved During The Round", `${context} realized asset returns section`);
    for (const row of [...returns].sort((left, right) => left.rank - right.rank).slice(0, 12)) {
      const returnContext = `${context} realized return ${row.option_id}`;
      includes(html, row.option_id, returnContext);
      includesAny(html, htmlTextVariants(row.label), `${returnContext} label`);
      if (row.ticker) includes(html, row.ticker, `${returnContext} ticker`);
      includes(html, percentPointLabel(row.return_pct), `${returnContext} return`);
      if (row.entry_price !== null && row.entry_price !== undefined) {
        includes(html, publicPrice(row.entry_price), `${returnContext} entry price`);
      }
      if (row.exit_price !== null && row.exit_price !== undefined) {
        includes(html, publicPrice(row.exit_price), `${returnContext} exit price`);
      }
    }
    for (const row of resultRows) {
      includes(html, modelLabel(row.model_id), `${context} result ${row.model_id}`);
      includes(html, percentPointLabel(row.portfolio_return_pct), `${context} result ${row.model_id}`);
      includes(html, percentPointLabel(row.benchmark_return_pct), `${context} result ${row.model_id} benchmark`);
      includes(html, signedPpLabel(row.alpha_pp), `${context} result ${row.model_id} alpha`);
      includes(html, percentPointLabel(row.regret_vs_best_option_pct), `${context} result ${row.model_id} regret`);
      includes(html, "CapitalBench Score audit", `${context} CapitalBench Score audit`);
      includes(
        html,
        "100 matches the oracle return; negative scores preserve the size of a loss.",
        `${context} CapitalBench Score scale explanation`
      );
      includesCollapsed(
        html,
        `score ${scoreLabel(row.capitalbench_score)} · portfolio ${percentPointLabel(row.portfolio_return_pct)} · oracle ${percentPointLabel(row.max_possible_return_pct)}: ${assetDisplay(maxReturnRow)}`,
        `${context} result ${row.model_id} CapitalBench Score formula`
      );
    }
    for (const allocation of roundAllocations(round)) {
      const returnRow = returns.find((row) => row.option_id === allocation.option_id);
      if (!returnRow) continue;
      const contribution = (allocation.allocation_pct / 100) * returnRow.return_pct;
      const attributionContext = `${context} attribution ${allocation.model_id}/${allocation.option_id}`;
      includes(html, modelLabel(allocation.model_id), attributionContext);
      includes(html, allocation.option_id, attributionContext);
      includes(html, allocationPctLabel(allocation.allocation_pct), `${attributionContext} allocation`);
      includes(html, percentPointLabel(returnRow.return_pct), `${attributionContext} option return`);
      includes(html, percentPointLabel(contribution), `${attributionContext} contribution`);
    }
  } else if (resultRows.length > 0) {
    failures.push(`${context} is not resolved but has generated result rows`);
  } else {
    const performance = latestRoundPerformanceSnapshot(round);
    includes(html, "Live Portfolio And S&amp;P 500 Returns", `${context} live performance section`);
    if (performance.is_renderable) {
      includes(html, `${dateLabel(performance.latest_date)} snapshot`, `${context} live latest snapshot`);
      for (const row of performance.latest_rows) {
        const performanceContext = `${context} live performance ${row.model_id}`;
        includes(html, modelLabel(row.model_id), performanceContext);
        includes(html, providerLabelForModel(row.model_id), `${performanceContext} provider`);
        includes(html, signedPercentPointLabel(row.model_return_pct), `${performanceContext} portfolio return`);
        includes(html, signedPercentPointLabel(row.sp500_return_pct), `${performanceContext} S&P 500 return`);
        includes(html, signedPercentPointLabel(row.alpha_pp), `${performanceContext} alpha`);
        includes(html, row.selected_option_id, `${performanceContext} primary pick`);
      }
    } else {
      includes(html, "Live chart pending", `${context} live performance pending state`);
    }
  }
}

const patternReport = apiReadModel.model_behavior?.pattern_report;
includes(modelPatternsHtml, "How The AI Allocators Differ", "model patterns page title");
includes(modelPatternsHtml, "Distinct Behavior By Model", "model patterns comparison section");
includes(modelPatternsHtml, "Behavior Metrics In One Table", "model patterns key numbers section");
includes(modelPatternsHtml, "How Differently Does Each Model Invest?", "model patterns Portfolio Difference section");
includes(modelPatternsHtml, "Which Models Follow Recent Winners?", "model patterns recent-winner section");
includes(modelPatternsHtml, "How Behavior Labels And Pills Are Determined", "model patterns methodology section");
if (patternReport) {
  includes(modelPatternsHtml, patternReport.llm_provenance?.prompt_version ?? "", "model patterns prompt provenance");
  includes(modelPatternsHtml, patternReport.data_as_of ? dateLabel(patternReport.data_as_of) : "n/a", "model patterns data_as_of");
  const providerLogos = {
    anthropic: "/labs/icons/claude-icon.svg",
    google: "/labs/icons/gemini-icon.svg",
    openai: "/labs/icons/openai-icon.svg",
    xai: "/labs/icons/xai-icon.svg"
  };
  for (const row of patternReport.rows ?? []) {
    const context = `model patterns page ${row.model_id}`;
    includes(modelPatternsHtml, row.label, context);
    includes(modelPatternsHtml, row.provider_label, `${context} provider`);
    const provider = apiReadModel.models.find((model) => model.model_id === row.model_id)?.provider;
    if (providerLogos[provider]) {
      includes(modelPatternsHtml, providerLogos[provider], `${context} provider logo`);
    }
    includesAny(modelPatternsHtml, [row.behavior_summary, htmlText(row.behavior_summary)], `${context} behavior summary`);
    includes(modelPatternsHtml, `${numberLabel(row.key_numbers.risk_taking_score, 1)} / 100`, `${context} risk-taking score`);
    includes(modelPatternsHtml, numberLabel(row.key_numbers.average_holding_count, 2), `${context} average holding count`);
    includes(modelPatternsHtml, pctValue(row.key_numbers.average_top_allocation_pct), `${context} average top holding`);
    const recentWinner = row.recent_winner?.current_methodology;
    const portfolioDifference = row.portfolio_difference?.current_methodology;
    if (row.lifecycle_status !== "retired" && typeof portfolioDifference?.average_difference_score === "number") {
      includes(
        modelPatternsHtml,
        `${numberLabel(portfolioDifference.average_difference_score, 1)}% would need to change`,
        `${context} Portfolio Difference explanation`
      );
      for (const track of row.lifecycle_status === "retired" ? [] : ["combined", "monthly", "weekly"]) {
        const trackSummary = track === "combined" ? portfolioDifference.combined : portfolioDifference.tracks?.[track];
        if (typeof trackSummary?.average_difference_score !== "number") continue;
        includes(modelPatternsHtml, numberLabel(trackSummary.average_difference_score, 1), `${context} ${track} Portfolio Difference score`);
        includes(modelPatternsHtml, `${trackSummary.observation_count} same-round comparisons`, `${context} ${track} Portfolio Difference sample`);
      }
    }
    if (typeof recentWinner?.average_tilt_score === "number") {
      includes(
        modelPatternsHtml,
        `Recent winners ${numberLabel(recentWinner.average_tilt_score, 0)}`,
        `${context} recent-winner comparison pill`
      );
      for (const track of row.lifecycle_status === "retired" ? [] : ["combined", "monthly", "weekly"]) {
        const trackSummary = track === "combined" ? recentWinner.combined : recentWinner.tracks?.[track];
        if (typeof trackSummary?.average_tilt_score !== "number") continue;
        const trackContext = `${context} ${track} recent-winner`;
        includes(modelPatternsHtml, numberLabel(trackSummary.average_tilt_score, 1), `${trackContext} score`);
        includes(
          modelPatternsHtml,
          `${Math.round(trackSummary.average_top_quintile_allocation_pct)}% in top 20%`,
          `${trackContext} top quintile`
        );
        includes(modelPatternsHtml, `${trackSummary.observation_count} portfolios`, `${trackContext} sample`);
      }
    }
    if (row.sample_caveat) includesAny(modelPatternsHtml, [row.sample_caveat, htmlText(row.sample_caveat)], `${context} sample caveat`);
    for (const pill of (row.pills ?? []).slice(0, 2)) {
      includesAny(modelPatternsHtml, htmlTextVariants(pill.label), `${context} pill ${pill.key}`);
    }
    for (const asset of (row.top_assets ?? []).slice(0, 3)) {
      includesAny(modelPatternsHtml, [asset.display, htmlText(asset.display)], `${context} top asset ${asset.option_id}`);
    }
  }
  for (const row of (patternReport.rows ?? []).filter((item) => item.lifecycle_status !== "retired")) {
    const context = `homepage behavior profile ${row.model_id}`;
    includes(indexHtml, row.archetype?.label ?? "", `${context} archetype`);
    for (const pill of row.pills ?? []) {
      includesAny(indexHtml, htmlTextVariants(pill.label), `${context} ${pill.role} pill`);
    }
  }
  includes(modelPatternsHtml, patternReport.methodology?.version ?? "", "model patterns behavior method version");
  includes(modelPatternsHtml, "median behavior-metric value of the other models in that same round", "model patterns peer normalization method");
  includes(modelPatternsHtml, "Published materiality floors", "model patterns materiality floors");
  includes(modelPatternsHtml, "Realized returns, ranks, ineligible or pilot runs", "model patterns headline exclusions");
  includes(modelPatternsHtml, "42% of allocation would need to change", "model patterns Portfolio Difference definition");
  includes(modelPatternsHtml, "not copying or influence", "model patterns Portfolio Difference limit");
  includes(modelPatternsHtml, "future returns never enter the calculation", "model patterns recent-winner outcome exclusion");
  includes(modelPatternsHtml, "Combined gives monthly and weekly behavior equal weight", "model patterns recent-winner combined explanation");
  for (const finding of patternReport.comparative_findings ?? []) {
    includesAny(modelPatternsHtml, [finding.title, htmlText(finding.title)], `model patterns finding ${finding.key} title`);
    includesAny(modelPatternsHtml, [finding.body, htmlText(finding.body)], `model patterns finding ${finding.key} body`);
  }
} else {
  failures.push("model patterns page cannot be validated because pattern_report is missing");
}

for (const model of apiReadModel.models) {
  const directoryContext = `models index ${model.model_id}`;
  includes(modelsIndexHtml, model.label, directoryContext);
  includes(modelsIndexHtml, model.model_id, directoryContext);
  includes(modelsIndexHtml, model.provider_label, directoryContext);

  const directoryLive = modelLiveExposure(model.model_id);
  const directoryCompletedCount = apiReadModel.results.filter((row) => row.model_id === model.model_id).length;
  includes(modelsIndexHtml, `<strong>${directoryLive.portfolio_count}</strong>`, `${directoryContext} live portfolio count`);
  includes(modelsIndexHtml, `<strong>${directoryCompletedCount}</strong>`, `${directoryContext} completed count`);
  if (directoryLive.top_holding) {
    const topHoldingLabel = `${assetDisplay(directoryLive.top_holding)} ${modelDirectoryPctValue(directoryLive.top_holding.exposure_pct)}`;
    includesAny(
      modelsIndexHtml,
      [topHoldingLabel, htmlText(topHoldingLabel)],
      `${directoryContext} top live holding`
    );
  }

  const directoryStyle = apiReadModel.model_styles.find((row) => row.model_id === model.model_id);
  if (directoryStyle) {
    includes(modelsIndexHtml, directoryStyle.risk_appetite_label, `${directoryContext} risk label`);
    if (typeof directoryStyle.risk_appetite_score === "number") {
      includes(modelsIndexHtml, modelRiskScoreValue(directoryStyle.risk_appetite_score), `${directoryContext} risk score`);
    }
  }
  const directoryBehavior = apiReadModel.model_behavior?.profiles?.find((row) => row.model_id === model.model_id);
  if (directoryBehavior) {
    includes(modelsIndexHtml, directoryBehavior.archetype.label, `${directoryContext} behavior archetype`);
    includes(modelsIndexHtml, directoryBehavior.metrics.average_risk_pulse.toFixed(1), `${directoryContext} behavior risk-taking`);
    includes(modelsIndexHtml, pctValue(directoryBehavior.metrics.average_top_allocation_pct), `${directoryContext} behavior top holding`);
    for (const pill of (directoryBehavior.behavior_v2?.pills ?? []).slice(0, 3)) {
      includesAny(modelsIndexHtml, htmlTextVariants(pill.label), `${directoryContext} behavior pill ${pill.key}`);
    }
  }

  const weeklyAlpha = modelAverageAlpha(model.model_id, "weekly");
  const monthlyAlpha = modelAverageAlpha(model.model_id, "monthly");
  if (weeklyAlpha !== null) includes(modelsIndexHtml, signedPercentPointLabel(weeklyAlpha), `${directoryContext} weekly alpha`);
  if (monthlyAlpha !== null) includes(modelsIndexHtml, signedPercentPointLabel(monthlyAlpha), `${directoryContext} monthly alpha`);

  const context = `model page ${model.model_id}`;
  const html = readHtml(`models/${model.model_id}/index.html`);
  validateModelLiveHoldingsIsland(html, model.model_id, context);
  includes(html, model.label, context);
  includes(html, model.model_id, context);
  includes(html, model.provider_label, context);
  includes(html, "How Does This Model Tend To Invest?", `${context} portfolio pattern section`);
  includes(html, "What Is This Model Holding Now?", `${context} current holdings section`);
  includes(html, "How Has This Model Performed?", `${context} completed results section`);
  includes(html, "What Did It Choose In Each Round?", `${context} round history section`);
  includes(html, 'href="#model-fingerprint"', `${context} portfolio pattern navigation`);
  includes(html, 'href="#model-results"', `${context} results navigation`);
  includes(html, 'href="#model-history"', `${context} round history navigation`);

  const portfolios = apiReadModel.portfolios.filter((row) => row.model_id === model.model_id);
  const activePortfolios = portfolios.filter((row) => isRenderedPendingRow(row));
  const resolvedResults = apiReadModel.results.filter((row) => row.model_id === model.model_id);
  const activePortfolioCount = new Set(activePortfolios.map(uniquePortfolioKey)).size;
  const completedCount = new Set(resolvedResults.map((row) => row.round_id)).size;
  includes(html, `<strong>${activePortfolioCount}</strong>`, `${context} live portfolio count`);
  includes(html, `<strong>${completedCount}</strong>`, `${context} completed test count`);
  if (activePortfolioCount > 0) includes(html, "Live portfolios", context);

  const liveExposure = modelLiveExposure(model.model_id);
  if (liveExposure.portfolio_count > 0) {
    const openPortfolioLabel = liveExposure.portfolio_count === 1 ? "1 open portfolio" : `${liveExposure.portfolio_count} open portfolios`;
    includes(html, openPortfolioLabel, `${context} live holdings open portfolio label`);
    for (const holding of liveExposure.holdings.slice(0, 5)) {
      includesAny(
        html,
        [assetDisplay(holding), htmlText(assetDisplay(holding))],
        `${context} live holding ${holding.option_id} label`
      );
      includes(html, String(holding.exposure_pct), `${context} live holding ${holding.option_id} exposure prop`);
      includes(html, String(holding.portfolio_keys.size), `${context} live holding ${holding.option_id} portfolio count`);
    }
  }

  const modelLiveRows = latestLiveRows().filter((row) => row.model_id === model.model_id);
  if (modelLiveRows.length > 0) {
    includes(html, "How Are Its Open Portfolios Doing?", `${context} live mark-to-market section`);
    for (const row of modelLiveRows) {
      includes(html, row.round_id, `${context} live return round ${row.round_id}`);
      includes(html, row.price_date, `${context} live return price date ${row.round_id}`);
      includes(html, signedPercentPointLabel(row.model_return_pct), `${context} live portfolio return ${row.round_id}`);
      includes(html, signedPercentPointLabel(row.sp500_return_pct), `${context} live S&P 500 return ${row.round_id}`);
      includes(html, signedPpLabel(row.alpha_pp), `${context} live alpha ${row.round_id}`);
    }
    for (const track of ["weekly", "monthly"]) {
      const trackRows = modelLiveRows.filter((row) => row.track === track);
      if (trackRows.length === 0) continue;
      includes(html, signedPercentPointLabel(average(trackRows.map((row) => row.model_return_pct))), `${context} ${track} live average return`);
      includes(html, signedPercentPointLabel(average(trackRows.map((row) => row.sp500_return_pct))), `${context} ${track} live average S&P return`);
      includes(html, signedPpLabel(average(trackRows.map((row) => row.alpha_pp))), `${context} ${track} live average alpha`);
    }
  }

  for (const track of ["weekly", "monthly"]) {
    const summary = modelTrackSummary(model.model_id, track);
    if (summary.rows.length === 0) continue;
    includes(html, signedPercentPointLabel(summary.averageReturn), `${context} ${track} average return`);
    includes(html, signedPercentPointLabel(summary.averageSp500), `${context} ${track} average S&P return`);
    includes(html, signedPpLabel(summary.averageAlpha), `${context} ${track} average alpha`);
    if (summary.hitRate !== null) includes(html, pctValue(summary.hitRate), `${context} ${track} hit rate`);
    if (summary.averageRank !== null) includes(html, summary.averageRank.toFixed(1), `${context} ${track} average rank`);
    if (summary.bestRound) includes(html, summary.bestRound.round_id, `${context} ${track} best round`);
  }

  const modelBenchmarkSets = benchmarkSetsData.sets.filter((set) => set.model_ids.includes(model.model_id));
  if (modelBenchmarkSets.length > 0) {
    includes(html, "Where Does It Rank Against Comparable Models?", `${context} benchmark sets section`);
    includes(html, 'data-model-benchmark-sets', `${context} benchmark set tabs controller`);
    includes(html, 'data-model-set-filter="weekly"', `${context} weekly benchmark set filter`);
    includes(html, 'data-model-set-filter="monthly"', `${context} monthly benchmark set filter`);
    includes(html, 'data-model-set-filter="active"', `${context} active benchmark set filter`);
    for (const set of modelBenchmarkSets) {
      const setContext = `${context} benchmark set ${set.set_id}`;
      const setTitle = `${String(set.label).replace(/^(Weekly|Monthly) Set:\s*/, "")} roster`;
      includes(html, `/leaderboards/benchmark-sets/${set.set_id}/`, `${setContext} link`);
      includes(html, `data-model-set-tab="${set.set_id}"`, `${setContext} tab`);
      includes(html, setTitle, `${setContext} title`);
      includes(html, set.description, `${setContext} description`);
      includes(html, `${set.comparison.comparison_round_count} shared`, `${setContext} shared round count`);
      const row = set.data.find((item) => item.model_id === model.model_id);
      if (row) {
        includes(html, `#${row.rank}`, `${setContext} model rank`);
        includes(html, row.capitalbench_score.toFixed(1), `${setContext} model score`);
      } else {
        includes(html, "This set is waiting for its first shared resolved round.", `${setContext} waiting state`);
      }
    }
    if (modelBenchmarkSets.some((set) => set.data.some((row) => row.model_id === model.model_id))) {
      includes(html, "This model", `${context} focused model chart marker`);
    }
  }

  const style = apiReadModel.model_styles.find((row) => row.model_id === model.model_id);
  if (style) {
    includes(html, style.risk_appetite_label, `${context} risk label`);
    if (typeof style.risk_appetite_score === "number") {
      includes(html, modelRiskScoreValue(style.risk_appetite_score), `${context} risk score`);
    }
  }

  const behavior = apiReadModel.model_behavior?.profiles?.find((row) => row.model_id === model.model_id);
  if (behavior) {
    includes(html, "Typical approach", `${context} behavior section`);
    includes(html, behavior.archetype.label, `${context} behavior archetype`);
    includesAny(html, [behavior.archetype.description, htmlText(behavior.archetype.description)], `${context} behavior description`);
    includes(html, `${behavior.metrics.average_risk_pulse.toFixed(1)} / 100`, `${context} behavior risk score`);
    includes(html, pctValue(behavior.metrics.average_top_allocation_pct), `${context} behavior average top holding`);
    if (typeof behavior.portfolio_difference?.current_methodology?.average_difference_score === "number") {
      includes(html, "How different is this portfolio from the group?", `${context} Portfolio Difference section`);
      includes(html, "Portfolio Difference / Combined", `${context} Portfolio Difference combined label`);
      includes(
        html,
        numberLabel(behavior.portfolio_difference.current_methodology.average_difference_score, 1),
        `${context} Portfolio Difference score`
      );
      includes(html, "/models/patterns/#portfolio-difference-title", `${context} Portfolio Difference link`);
    }
    if (typeof behavior.turnover.average_turnover_pct === "number") {
      includes(html, pctValue(behavior.turnover.average_turnover_pct), `${context} behavior turnover`);
    }
    if (typeof behavior.recent_winner?.current_methodology?.average_tilt_score === "number") {
      includes(html, "Does this model follow recent winners?", `${context} recent-winner section`);
      includes(html, "Recent-winner tilt · Combined", `${context} recent-winner combined label`);
      includes(html, "Combined gives monthly and weekly behavior equal weight", `${context} recent-winner combined explanation`);
      includes(
        html,
        numberLabel(behavior.recent_winner.current_methodology.combined.average_tilt_score, 1),
        `${context} recent-winner score`
      );
    }
    includes(html, "/models/patterns/#methodology", `${context} behavior methodology link`);
    for (const pill of behavior.behavior_v2?.pills ?? []) {
      includesAny(html, htmlTextVariants(pill.label), `${context} behavior pill ${pill.key}`);
    }
    if (Number(behavior.behavior_v2?.decision_process?.structured_candidate_coverage_count ?? 0) > 0) {
      includes(html, "Structured decision process", `${context} decision process context`);
      includes(
        html,
        String(behavior.behavior_v2.decision_process.structured_candidate_coverage_count),
        `${context} decision process coverage`
      );
    }
    for (const asset of behavior.top_assets.slice(0, 3)) {
      includesAny(html, [asset.label, htmlText(asset.label)], `${context} behavior asset ${asset.option_id}`);
    }
  }

  const fingerprint = modelFingerprint(model.model_id);
  includes(html, "Most frequently held assets", `${context} fingerprint asset section`);
  includes(html, "Average allocation by category", `${context} fingerprint category section`);
  includes(html, `<strong>${fingerprint.portfolio_count}</strong>`, `${context} fingerprint saved portfolio count`);
  if (fingerprint.average_holding_count !== null) {
    includes(html, `<strong>${numberLabel(fingerprint.average_holding_count)}</strong>`, `${context} fingerprint average holding count`);
  }
  if (fingerprint.average_top_holding_pct !== null) {
    includes(html, `<strong>${pctValue(fingerprint.average_top_holding_pct)}</strong>`, `${context} fingerprint average top holding`);
  }
  if (fingerprint.most_common_top_holding) {
    includesAny(
      html,
      [assetDisplay(fingerprint.most_common_top_holding), htmlText(assetDisplay(fingerprint.most_common_top_holding))],
      `${context} fingerprint most common top holding`
    );
  }
  for (const asset of fingerprint.assets.slice(0, 7)) {
    const assetContext = `${context} fingerprint asset ${asset.option_id}`;
    includesAny(html, [assetDisplay(asset), htmlText(assetDisplay(asset))], `${assetContext} label`);
    includes(html, groupLabel(asset.category), `${assetContext} group`);
    includes(html, `${pctValue(asset.frequency_pct)} held`, `${assetContext} frequency`);
    includes(html, `${pctValue(asset.average_allocation_pct)} avg`, `${assetContext} average allocation`);
  }
  for (const category of fingerprint.categories.slice(0, 7)) {
    const categoryContext = `${context} fingerprint category ${category.group}`;
    includes(html, category.group, `${categoryContext} label`);
    includes(html, pctValue(category.average_allocation_pct), `${categoryContext} average allocation`);
  }

  for (const portfolio of modelHistoryRows(model.model_id)) {
    const historyContext = `${context} history ${portfolio.round_id}`;
    includes(html, portfolio.round_id, historyContext);
    includes(html, portfolio.run_id, `${historyContext} run id`);
    includes(html, portfolio.track, `${historyContext} track`);
    includes(html, `${portfolio.entry_date} to ${portfolio.exit_date}`, `${historyContext} window`);
    for (const allocation of portfolio.allocations.slice(0, 4)) {
      includes(html, `${allocation.option_id} ${pctValue(allocation.allocation_pct)}`, `${historyContext} summary holding ${allocation.option_id}`);
    }
    for (const allocation of portfolio.allocations) {
      includesAny(
        html,
        [
          `${assetDisplay(allocation)} ${pctValue(allocation.allocation_pct)}`,
          htmlText(`${assetDisplay(allocation)} ${pctValue(allocation.allocation_pct)}`)
        ],
        `${historyContext} full holding ${allocation.option_id}`
      );
    }
    if (portfolio.result) {
      includes(html, signedPpLabel(portfolio.result.alpha_pp), `${historyContext} result alpha`);
    } else {
      includes(html, portfolio.status === "active" ? "Pending" : "Not scored", `${historyContext} pending result`);
    }
    if (portfolio.rationale_summary) {
      includesAny(html, htmlTextVariants(portfolio.rationale_summary), `${historyContext} rationale`);
    }
    if (portfolio.parsed_file_path) {
      includes(html, portfolio.parsed_file_path, `${historyContext} parsed proof path`);
    }
    includes(
      html,
      `rounds/${portfolio.round_id}/runs/${portfolio.run_id}/submissions/raw/${portfolio.model_id}.json`,
      `${historyContext} raw proof path`
    );
  }
}

if (failures.length > 0) {
  console.error(failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}

console.log(JSON.stringify({ ok: true, rendered_data_checks: true }));
