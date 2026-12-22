import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { isAbsolute, join, relative, resolve, sep } from "node:path";
import { parse as parseYaml } from "yaml";
import {
  buildRiskAppetiteSnapshot,
  historicalRiskLabel
} from "../src/lib/riskAppetiteCore.js";
import { capitalBenchScore } from "../src/lib/capitalBenchScore.js";
import { buildBenchmarkEvidence } from "../src/lib/benchmarkEvidence.js";
import { comparisonOriginForRosterTransition } from "../src/lib/benchmarkSets.js";
import {
  MODEL_BEHAVIOR_METHOD_VERSION,
  MODEL_BEHAVIOR_VERSION,
  MODEL_PATTERN_REPORT_VERSION,
  behaviorMethodologyDefinitions,
  buildModelBehaviorV2,
  buildPortfolioDifferenceProfiles,
  buildRecentWinnerProfiles
} from "./lib/model-behavior-v2.mjs";

const repoRoot = resolve(process.cwd(), "../..");
const roundsRoot = join(repoRoot, "rounds");
const insightsRoot = join(repoRoot, "insights");
const outputPath = join(process.cwd(), "src", "generated", "apiReadModel.js");
const buildDate = new Date().toISOString().slice(0, 10);

const PROVIDER_LABELS = {
  anthropic: "Anthropic",
  google: "Google",
  openai: "OpenAI",
  xai: "xAI"
};

const MODEL_LABELS = {
  "anthropic-claude-fable-5": "Claude Fable 5",
  "anthropic-claude-fable-5-1": "Claude Fable 5.1",
  "anthropic-claude-opus-4-7": "Claude Opus 4.7",
  "anthropic-claude-opus-4-8": "Claude Opus 4.8",
  "anthropic-claude-opus-5": "Claude Opus 5",
  "anthropic-claude-opus-5-5": "Claude Opus 5.5",
  "anthropic-claude-opus-5-6": "Claude Opus 5.6",
  "google-gemini-3-1-pro": "Gemini 3.1 Pro",
  "google-gemini-4-argon": "Gemini 4 Argon",
  "openai-gpt-6-3-astra": "GPT-6.3 Astra",
  "anthropic-claude-fable-5-2": "Claude Fable 5.2",
  "google-gemini-4-carbon": "Gemini 4 Carbon",
  "xai-grok-4-7": "Grok 4.7",
  "google-gemini-4-neon": "Gemini 4 Neon",
  "openai-gpt-5-5": "GPT-5.5",
  "openai-gpt-5-6-sol": "GPT-5.6 Sol",
  "openai-gpt-6-astra": "GPT-6 Astra",
  "xai-grok-4-3": "Grok 4.3",
  "xai-grok-4-5": "Grok 4.5",
  "xai-grok-4-6": "Grok 4.6"
};

const PROVIDER_LOGOS = {
  anthropic: "/labs/icons/claude-icon.svg",
  google: "/labs/icons/gemini-icon.svg",
  openai: "/labs/icons/openai-icon.svg",
  xai: "/labs/icons/xai-icon.svg"
};
const MODEL_PATTERN_PROMPT_VERSION = "capitalbench_model_patterns_prompt_v2";

function readText(path) {
  if (!existsSync(path)) return "";
  return readFileSync(path, "utf8").trim();
}

function readJson(path, fallback = null) {
  if (!existsSync(path)) return fallback;
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return fallback;
  }
}

function readYaml(path, fallback = null) {
  if (!existsSync(path)) return fallback;
  try {
    return parseYaml(readFileSync(path, "utf8"));
  } catch {
    return fallback;
  }
}

const latestInsightPointerPath = join(insightsRoot, "latest_pointer.json");
const latestInsightPointer = existsSync(latestInsightPointerPath)
  ? JSON.parse(readFileSync(latestInsightPointerPath, "utf8"))
  : null;

function isPathWithin(root, candidate) {
  const relativePath = relative(root, candidate);
  return relativePath !== "" && relativePath !== ".." && !relativePath.startsWith(`..${sep}`) && !isAbsolute(relativePath);
}

function pointedInsightPath(href, label) {
  if (typeof href !== "string" || !href) throw new Error(`Latest insight pointer has no ${label}.`);
  const root = resolve(insightsRoot);
  const artifactPath = resolve(insightsRoot, href);
  if (!isPathWithin(root, artifactPath)) throw new Error(`Latest insight pointer has unsafe ${label}.`);
  if (!existsSync(artifactPath)) throw new Error(`Latest insight pointer ${label} does not exist: ${href}`);
  return artifactPath;
}

function fileSha256(path) {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function validateLatestInsightPointer() {
  if (!latestInsightPointer) return;
  if (latestInsightPointer.version !== "capitalbench_insights_pointer_v1") {
    throw new Error("Latest insight pointer has an unsupported version.");
  }
  const manifestPath = pointedInsightPath(latestInsightPointer.manifest_href, "manifest_href");
  if (fileSha256(manifestPath) !== latestInsightPointer.manifest_sha256) {
    throw new Error("Latest insight pointer manifest hash does not match.");
  }
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  for (const field of ["run_id", "run_date", "generated_at", "data_fingerprint", "build_fingerprint"]) {
    if (manifest[field] !== latestInsightPointer[field]) {
      throw new Error(`Latest insight pointer ${field} does not match its manifest.`);
    }
  }
  const pointerHashes = latestInsightPointer.output_hashes;
  const manifestHashes = manifest.output_hashes;
  if (!pointerHashes || !manifestHashes || JSON.stringify(pointerHashes) !== JSON.stringify(manifestHashes)) {
    throw new Error("Latest insight pointer output hashes do not match its manifest.");
  }
  const runRoot = resolve(manifestPath, "..");
  for (const [filename, expectedHash] of Object.entries(pointerHashes)) {
    const outputPath = resolve(runRoot, filename);
    if (!isPathWithin(runRoot, outputPath) || !existsSync(outputPath)) {
      throw new Error(`Latest insight run is missing hashed output: ${filename}`);
    }
    if (fileSha256(outputPath) !== expectedHash) {
      throw new Error(`Latest insight run hash mismatch: ${filename}`);
    }
  }
}

validateLatestInsightPointer();

function readPointedInsightArtifact(field, fallbackFilename) {
  if (latestInsightPointer) {
    const artifactPath = pointedInsightPath(latestInsightPointer[field], field);
    const payload = readJson(artifactPath, null);
    if (!payload) throw new Error(`Latest insight pointer ${field} is not valid JSON.`);
    return payload;
  }
  return readJson(join(insightsRoot, fallbackFilename), null);
}

function loadLatestInsights() {
  const payload = readPointedInsightArtifact("insights_href", "latest.json");
  if (!payload || !Array.isArray(payload.insights)) {
    return {
      status: "unavailable",
      engine_version: null,
      generated_at: null,
      data_as_of: null,
      insight_count: 0,
      insights: []
    };
  }
  return payload;
}

function loadMarketEnvironment() {
  const payload = readPointedInsightArtifact("market_environment_href", "market_environment_latest.json");
  if (!payload || !payload.tracks || typeof payload.tracks !== "object") {
    return {
      version: "capitalbench_market_environment_v1",
      engine_version: null,
      generated_at: null,
      data_as_of: null,
      status: "unavailable",
      thresholds: {},
      definitions: {},
      tracks: {}
    };
  }
  return payload;
}

const assetRiskModel = readYaml(join(repoRoot, "configs", "asset_risk_model.yaml"), {});
const assetRiskDefinitions = assetRiskModel.assets ?? {};
const productionModelConfig = readYaml(join(repoRoot, "configs", "models.v2.yaml"), {});
const productionModelConfigById = new Map(
  (Array.isArray(productionModelConfig.models) ? productionModelConfig.models : [])
    .filter((model) => model?.model_id)
    .map((model) => [String(model.model_id), model])
);
const benchmarkSetConfig = readYaml(join(repoRoot, "benchmark_sets.yaml"), {
  version: "benchmark_sets_v2",
  qualification_thresholds: { weekly: 6, monthly: 3 },
  sets: []
});
const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function normalizeModelIds(modelIds) {
  return Array.from(new Set(modelIds.map(String).filter(Boolean))).sort();
}

function rosterContains(definition, modelIds) {
  const definitionIds = new Set(definition.model_ids ?? []);
  return modelIds.every((modelId) => definitionIds.has(modelId));
}

function rosterEquals(definition, modelIds) {
  const definitionIds = normalizeModelIds(definition.model_ids ?? []);
  const normalizedModelIds = normalizeModelIds(modelIds);
  return definitionIds.length === normalizedModelIds.length && definitionIds.every((modelId, index) => modelId === normalizedModelIds[index]);
}

function officialRosterForRound(round, portfolios) {
  if (round.model_roster_version && round.expected_model_ids?.length) {
    return normalizeModelIds(round.expected_model_ids);
  }
  return normalizeModelIds(
    portfolios
      .filter((portfolio) => portfolio.round_id === round.round_id && portfolio.run_id === round.official_run_id)
      .map((portfolio) => portfolio.model_id)
  );
}

function retiredModelIdsAtRound(round) {
  const asOf = Date.parse(
    round.model_roster_frozen_at_utc || round.decision_deadline_utc || `${round.decision_date ?? ""}T23:59:59Z`
  );
  return Array.from(productionModelConfigById.entries())
    .filter(([, model]) => {
      const retiredAt = Date.parse(String(model.retired_at_utc ?? ""));
      return Number.isFinite(retiredAt) && (!Number.isFinite(asOf) || retiredAt <= asOf);
    })
    .map(([modelId]) => modelId);
}

function roundSortValue(round) {
  return `${round?.exit_date ?? ""}:${round?.decision_deadline_utc ?? ""}:${round?.round_id ?? ""}`;
}

function definitionStartsAtOrBeforeRound(definition, roundById, round) {
  const startRound = roundById.get(definition.started_round_id);
  if (!startRound) return false;
  if (startRound.track !== round.track) return false;
  return roundSortValue(startRound) <= roundSortValue(round);
}

function trackLabel(track) {
  return track === "weekly" ? "Weekly" : "Monthly";
}

function shortMonthDay(dateString) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(dateString ?? ""));
  if (!match) return String(dateString ?? "Unknown date");
  const monthIndex = Number(match[2]) - 1;
  return `${MONTH_LABELS[monthIndex] ?? match[2]} ${Number(match[3])}`;
}

function dateIdForRound(round) {
  const decisionMatch = /^(\d{4}-\d{2}-\d{2})/.exec(String(round?.decision_date ?? ""));
  if (decisionMatch) return decisionMatch[1];
  const roundMatch = /^CB-(\d{4})-(\d{2})-(\d{2})/.exec(String(round?.round_id ?? ""));
  if (roundMatch) return `${roundMatch[1]}-${roundMatch[2]}-${roundMatch[3]}`;
  return String(round?.round_id ?? "unknown").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function uniqueSetId(baseId, usedIds) {
  if (!usedIds.has(baseId)) return baseId;
  let suffix = 2;
  while (usedIds.has(`${baseId}-${suffix}`)) suffix += 1;
  return `${baseId}-${suffix}`;
}

function configuredBenchmarkSetDefinitions() {
  return Array.isArray(benchmarkSetConfig.sets)
    ? benchmarkSetConfig.sets
        .map((set) => {
          const startedRoundId = String(set.started_round_id ?? "");
          return {
            set_id: String(set.set_id ?? ""),
            track: String(set.track ?? ""),
            label: String(set.label ?? set.set_id ?? ""),
            short_label: String(set.short_label ?? set.label ?? set.set_id ?? ""),
            description: String(set.description ?? ""),
            started_round_id: startedRoundId,
            comparison_origin_round_id: String(set.comparison_origin_round_id ?? startedRoundId),
            roster_policy: String(set.roster_policy ?? "contains"),
            model_roster_version: set.model_roster_version ? String(set.model_roster_version) : null,
            model_ids: normalizeModelIds(Array.isArray(set.model_ids) ? set.model_ids : [])
          };
        })
        .filter((set) => set.set_id && ["weekly", "monthly"].includes(set.track) && set.model_ids.length > 0)
    : [];
}

function autoBenchmarkSetDescription(round, modelIds) {
  return `${trackLabel(round.track)} comparison set automatically opened when the ${shortMonthDay(round.decision_date)} official roster first required a new equal-run benchmark group across ${modelIds.length} models.`;
}

function buildBenchmarkSetDefinitions({ rounds, portfolios }) {
  const definitions = configuredBenchmarkSetDefinitions();
  const roundById = new Map(rounds.map((round) => [round.round_id, round]));
  const usedIds = new Set(definitions.map((set) => set.set_id));
  const definitionsByTrack = new Map([
    ["weekly", definitions.filter((set) => set.track === "weekly")],
    ["monthly", definitions.filter((set) => set.track === "monthly")]
  ]);
  const previousRosterByTrack = new Map();

  const chronologicalRounds = [...rounds]
    .filter((round) => ["weekly", "monthly"].includes(round.track) && round.official_run_id)
    .sort((left, right) => roundSortValue(left).localeCompare(roundSortValue(right)));

  for (const round of chronologicalRounds) {
    const modelIds = officialRosterForRound(round, portfolios);
    if (modelIds.length === 0) continue;

    const trackDefinitions = definitionsByTrack.get(round.track) ?? [];
    const previousModelIds = previousRosterByTrack.get(round.track) ?? [];
    const hasFrozenRoster = Boolean(round.model_roster_version);
    const coveredByStartedSet = trackDefinitions.some(
      (definition) =>
        definitionStartsAtOrBeforeRound(definition, roundById, round) &&
        (hasFrozenRoster ? rosterEquals(definition, modelIds) : rosterContains(definition, modelIds))
    );
    previousRosterByTrack.set(round.track, modelIds);
    if (coveredByStartedSet) continue;

    const previousDefinition = [...trackDefinitions]
      .filter(
        (definition) =>
          definitionStartsAtOrBeforeRound(definition, roundById, round) && rosterEquals(definition, previousModelIds)
      )
      .sort((left, right) => {
        const leftStart = roundById.get(left.started_round_id);
        const rightStart = roundById.get(right.started_round_id);
        return roundSortValue(rightStart).localeCompare(roundSortValue(leftStart));
      })[0];
    const inheritedOrigin = hasFrozenRoster
      ? comparisonOriginForRosterTransition({
          currentModelIds: modelIds,
          previousDefinition,
          retiredModelIds: retiredModelIdsAtRound(round)
        })
      : null;

    const baseId = `${round.track}-set-${dateIdForRound(round)}`;
    const setId = uniqueSetId(baseId, usedIds);
    usedIds.add(setId);
    const definition = {
      set_id: setId,
      track: round.track,
      label: `${trackLabel(round.track)} Set: ${shortMonthDay(round.decision_date)}, ${String(round.decision_date).slice(0, 4)}`,
      short_label: `${shortMonthDay(round.decision_date)} ${trackLabel(round.track)}`,
      description: autoBenchmarkSetDescription(round, modelIds),
      started_round_id: round.round_id,
      comparison_origin_round_id: inheritedOrigin || round.round_id,
      roster_policy: hasFrozenRoster ? "frozen" : "contains",
      model_roster_version: round.model_roster_version || null,
      model_ids: modelIds
    };
    definitions.push(definition);
    trackDefinitions.push(definition);
    definitionsByTrack.set(round.track, trackDefinitions);
  }

  return definitions;
}

function assetRiskDefinition(optionId) {
  const definition = assetRiskDefinitions[optionId];
  if (!definition) throw new Error(`Missing asset-risk definition for ${optionId}`);
  return definition;
}

function inferUniverseVersion(roundPath, manifestVersion) {
  if (manifestVersion) return manifestVersion;
  const optionsText = readText(join(roundPath, "options.yaml"));
  if (!optionsText) return "";
  const universeRoot = join(repoRoot, "configs", "universes");
  if (!existsSync(universeRoot)) return "";
  for (const filename of readdirSync(universeRoot).filter((item) => /^capitalbench_universe_.*\.yaml$/.test(item)).sort().reverse()) {
    if (readText(join(universeRoot, filename)) === optionsText) return filename.replace(/\.yaml$/, "");
  }
  return "";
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

function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length === 0) return [];
  const headers = parseCsvLine(lines[0]);
  return lines.slice(1).map((line) => {
    const cells = parseCsvLine(line);
    return Object.fromEntries(headers.map((header, index) => [header, cells[index] ?? ""]));
  });
}

function percentileRanksByOption(rows) {
  const ordered = rows
    .filter((row) => row.option_id && finiteNumber(row.value))
    .sort((left, right) => left.value - right.value || left.option_id.localeCompare(right.option_id));
  const ranks = new Map();
  if (!ordered.length) return ranks;
  const denominator = Math.max(ordered.length - 1, 1);
  let cursor = 0;
  while (cursor < ordered.length) {
    let end = cursor + 1;
    while (end < ordered.length && ordered[end].value === ordered[cursor].value) end += 1;
    const percentile = ordered.length === 1 ? 50 : (((cursor + end - 1) / 2) / denominator) * 100;
    for (let index = cursor; index < end; index += 1) ranks.set(ordered[index].option_id, percentile);
    cursor = end;
  }
  return ranks;
}

function loadRecentWinnerContext(roundPath, track) {
  const decisionContextPath = join(roundPath, "market_data", "universe_decision_context.csv");
  const trailingReturnsPath = join(roundPath, "market_data", "universe_trailing_returns.csv");
  let sourcePath = "";
  let source = "";
  let valueField = "";
  let windowLabel = "";
  if (existsSync(decisionContextPath)) {
    sourcePath = decisionContextPath;
    source = "universe_decision_context";
    valueField = track === "weekly" ? "active_return_5s" : "active_return_21s";
    windowLabel = track === "weekly" ? "5 trading sessions relative to SPY" : "21 trading sessions relative to SPY";
  } else if (existsSync(trailingReturnsPath)) {
    sourcePath = trailingReturnsPath;
    source = "universe_trailing_returns";
    valueField = track === "weekly" ? "return_7d" : "return_30d";
    windowLabel = track === "weekly" ? "7-day trailing return" : "30-day trailing return";
  } else {
    return null;
  }
  const values = parseCsv(readText(sourcePath))
    .map((row) => ({
      option_id: String(row.option_id ?? ""),
      value: numberValue(row[valueField])
    }))
    .filter(
      (row) =>
        row.option_id &&
        !["SP500", "CASH"].includes(row.option_id.toUpperCase()) &&
        finiteNumber(row.value)
    );
  if (values.length < 10) return null;
  const percentileByOptionId = percentileRanksByOption(values);
  const topCount = Math.max(1, Math.ceil(values.length * 0.2));
  const topQuintileIds = new Set(
    [...values]
      .sort((left, right) => right.value - left.value || left.option_id.localeCompare(right.option_id))
      .slice(0, topCount)
      .map((row) => row.option_id)
  );
  return {
    source,
    value_field: valueField,
    window_label: windowLabel,
    option_count: values.length,
    percentile_by_option_id: percentileByOptionId,
    top_quintile_ids: topQuintileIds
  };
}

function recentWinnerPortfolioMetrics(allocations, context, assetsById) {
  if (!context || !allocations.length) {
    return {
      tilt_score: null,
      top_quintile_allocation_pct: null,
      context_coverage_pct: null
    };
  }
  const totalPct = allocations.reduce((total, allocation) => total + allocation.allocation_pct, 0);
  if (totalPct <= 0) {
    return {
      tilt_score: null,
      top_quintile_allocation_pct: null,
      context_coverage_pct: null
    };
  }
  let coveredPct = 0;
  let weightedScore = 0;
  let topQuintilePct = 0;
  for (const allocation of allocations) {
    const optionId = String(allocation.option_id);
    const asset = assetsById.get(optionId);
    const neutral = optionId === "SP500" || optionId === "CASH" || Boolean(asset?.is_cash);
    const percentile = neutral ? 50 : context.percentile_by_option_id.get(optionId);
    if (!finiteNumber(percentile)) continue;
    coveredPct += allocation.allocation_pct;
    weightedScore += allocation.allocation_pct * percentile;
    if (context.top_quintile_ids.has(optionId)) topQuintilePct += allocation.allocation_pct;
  }
  const coveragePct = (coveredPct / totalPct) * 100;
  if (coveragePct < 90) {
    return {
      tilt_score: null,
      top_quintile_allocation_pct: null,
      context_coverage_pct: coveragePct
    };
  }
  return {
    tilt_score: weightedScore / coveredPct,
    top_quintile_allocation_pct: (topQuintilePct / totalPct) * 100,
    context_coverage_pct: coveragePct
  };
}

function numberValue(value) {
  if (value === undefined || value === null || value === "") return null;
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : null;
}

function boolValue(value) {
  return String(value ?? "").toLowerCase() === "true";
}

function isBenchmarkOption(optionId, value) {
  return Boolean(value) || String(optionId ?? "").toUpperCase() === "SP500";
}

function percentReturnValue(value) {
  const numeric = numberValue(value);
  return numeric === null ? null : numeric * 100;
}

function maxPossibleReturnPct(roundPath, selectedRun) {
  const rows = parseCsv(readText(join(roundPath, "runs", selectedRun.run_id, "results", "returns.csv")));
  const values = rows.map((row) => percentReturnValue(row.return)).filter((value) => typeof value === "number");
  return values.length ? Math.max(...values) : null;
}

function modelLabel(modelId) {
  if (MODEL_LABELS[modelId]) return MODEL_LABELS[modelId];
  return modelId
    .replace(/^openai-/, "")
    .replace(/^anthropic-/, "")
    .replace(/^google-/, "")
    .replace(/^xai-/, "")
    .split("-")
    .filter(Boolean)
    .map((part) => {
      if (part === "gpt") return "GPT";
      if (/^\d+$/.test(part)) return part;
      return part.length <= 3 ? part.toUpperCase() : part[0].toUpperCase() + part.slice(1);
    })
    .join(" ");
}

function publicOfficialRuns(roundPath) {
  const runsPath = join(roundPath, "runs");
  if (!existsSync(runsPath)) return [];
  return readdirSync(runsPath, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => ({
      run_id: entry.name,
      manifest: readYaml(join(runsPath, entry.name, "run_manifest.yaml"), {})
    }))
    .filter((run) => {
      return (
        run.manifest.run_type === "official" &&
        run.manifest.official_score_eligible === true &&
        Number(run.manifest.invalid_submissions ?? 0) === 0
      );
    })
    .sort((a, b) => {
      if (a.manifest.operator_selected_official && !b.manifest.operator_selected_official) return -1;
      if (!a.manifest.operator_selected_official && b.manifest.operator_selected_official) return 1;
      return a.run_id.localeCompare(b.run_id);
    });
}

function trackFromRound(round) {
  const id = String(round.round_id ?? "").toUpperCase();
  const horizon = String(round.horizon ?? "").toLowerCase();
  if (id.endsWith("-1W") || horizon.includes("week")) return "weekly";
  if (id.endsWith("-1M") || horizon.includes("month")) return "monthly";
  return round.horizon_days && round.horizon_days <= 10 ? "weekly" : "monthly";
}

function horizonDays(entryDate, exitDate) {
  const start = Date.parse(`${entryDate}T00:00:00Z`);
  const end = Date.parse(`${exitDate}T00:00:00Z`);
  if (!Number.isFinite(start) || !Number.isFinite(end)) return null;
  return Math.round((end - start) / 86_400_000);
}

function roundStatus({ hasResults, exitDate, automationStatus }) {
  if (hasResults) return "resolved";
  if (automationStatus === "cancelled") return "archived";
  return exitDate && exitDate < buildDate ? "overdue" : "active";
}

function loadOptions(roundPath, currentOptionIds, roundId) {
  const yaml = readYaml(join(roundPath, "options.yaml"), {});
  const options = Array.isArray(yaml.options) ? yaml.options : [];
  return options
    .filter((option) => option.include_in_universe !== false)
    .map((option, index) => {
      const optionId = String(option.id ?? option.option_id ?? "");
      return {
        option_id: optionId,
        label: String(option.name ?? option.label ?? optionId),
        ticker: String(option.symbol ?? option.asset_symbol ?? ""),
        asset_class: String(option.asset_class ?? "unknown"),
        category: String(option.option_group ?? option.category ?? "unknown"),
        risk_bucket: String(option.risk_bucket ?? "medium"),
        is_cash: Boolean(option.is_cash),
        is_benchmark: isBenchmarkOption(optionId, option.is_benchmark),
        sort_order: index + 1,
        first_seen_round_id: roundId,
        latest_round_id: roundId,
        in_current_universe: currentOptionIds ? currentOptionIds.has(optionId) : false
      };
    })
    .filter((option) => option.option_id);
}

function primaryOptionId(payload) {
  if (payload.selected_option_id) return payload.selected_option_id;
  const allocations = Array.isArray(payload.portfolio) ? payload.portfolio : [];
  const [primary] = [...allocations].sort((a, b) => {
    const aBps = typeof a.allocation_bps === "number" ? a.allocation_bps : Number(a.allocation_pct ?? 0) * 100;
    const bBps = typeof b.allocation_bps === "number" ? b.allocation_bps : Number(b.allocation_pct ?? 0) * 100;
    return bBps - aBps;
  });
  return primary?.option_id ?? "";
}

function decisionAllocations(payload) {
  if (Array.isArray(payload.portfolio) && payload.portfolio.length > 0) {
    return payload.portfolio
      .filter((allocation) => allocation.option_id)
      .map((allocation) => {
        const allocationBps =
          typeof allocation.allocation_bps === "number"
            ? allocation.allocation_bps
            : Number(allocation.allocation_pct ?? 0) * 100;
        return {
          option_id: String(allocation.option_id),
          allocation_bps: allocationBps,
          allocation_pct: allocationBps / 100,
          rationale: allocation.rationale ? String(allocation.rationale) : ""
        };
      });
  }
  if (!payload.selected_option_id) return [];
  return [
    {
      option_id: String(payload.selected_option_id),
      allocation_bps: 10_000,
      allocation_pct: 100,
      rationale: payload.rationale_summary ? String(payload.rationale_summary) : ""
    }
  ];
}

function riskScore(optionId) {
  return Number(assetRiskDefinition(optionId).risk_score_1_5);
}

function riskLabel(score) {
  return historicalRiskLabel(score);
}

function average(values) {
  const finite = values.filter((value) => typeof value === "number" && Number.isFinite(value));
  return finite.length > 0 ? finite.reduce((total, value) => total + value, 0) / finite.length : null;
}

function median(values) {
  const finite = values.filter((value) => typeof value === "number" && Number.isFinite(value)).sort((a, b) => a - b);
  if (finite.length === 0) return null;
  const middle = Math.floor(finite.length / 2);
  return finite.length % 2 ? finite[middle] : (finite[middle - 1] + finite[middle]) / 2;
}

function standardDeviation(values) {
  const finite = values.filter((value) => typeof value === "number" && Number.isFinite(value));
  const mean = average(finite);
  if (mean === null) return null;
  return Math.sqrt(finite.reduce((total, value) => total + (value - mean) ** 2, 0) / finite.length);
}

function isDefensive(optionId) {
  return Boolean(assetRiskDefinition(optionId).defensive);
}

function isTechnology(optionId) {
  return Boolean(assetRiskDefinition(optionId).technology);
}

function isCashDuration(optionId, assetsById) {
  const asset = assetsById.get(optionId);
  const regime = String(assetRiskDefinition(optionId).regime_group ?? "");
  return Boolean(asset?.is_cash) || regime === "liquidity_defensive" || regime === "duration_credit";
}

function isInternational(optionId, assetsById) {
  const asset = assetsById.get(optionId);
  const regime = String(assetRiskDefinition(optionId).regime_group ?? "");
  const category = String(asset?.category ?? "");
  return regime === "international_equity" || category === "country_equity" || category === "international_equity";
}

function isRealAsset(optionId, assetsById) {
  const asset = assetsById.get(optionId);
  const regime = String(assetRiskDefinition(optionId).regime_group ?? "");
  const category = String(asset?.category ?? "");
  return regime === "real_assets_inflation" || category === "commodities" || category === "crypto";
}

function scoreRiskPulse(allocations) {
  const totalPct = allocations.reduce((total, allocation) => total + allocation.allocation_pct, 0);
  if (totalPct <= 0) return { risk_pulse: null, risk_score_1_5: null, risk_on_loading: null };
  let riskOnLoading = 0;
  let riskScore1To5 = 0;
  for (const allocation of allocations) {
    const weight = allocation.allocation_pct / totalPct;
    const definition = assetRiskDefinition(allocation.option_id);
    riskOnLoading += weight * Number(definition.risk_on_loading);
    riskScore1To5 += weight * Number(definition.risk_score_1_5);
  }
  return {
    risk_pulse: 50 + 50 * riskOnLoading,
    risk_score_1_5: riskScore1To5,
    risk_on_loading: riskOnLoading
  };
}

function portfolioKey(row) {
  return `${row.round_id}:${row.run_id}:${row.model_id}`;
}

function roundChronology(roundById, row) {
  const round = roundById.get(row.round_id);
  return `${round?.decision_deadline_utc ?? ""}:${round?.entry_date ?? row.entry_date ?? ""}:${row.round_id}:${row.run_id}`;
}

function scoredBehaviorPortfolios({ portfolios, rounds, assetsById }) {
  const roundById = new Map(rounds.map((round) => [round.round_id, round]));
  return portfolios
    .map((portfolio) => {
      const round = roundById.get(portfolio.round_id);
      const allocations = (portfolio.allocations ?? [])
        .filter((allocation) => allocation.option_id && typeof allocation.allocation_pct === "number" && allocation.allocation_pct > 0)
        .map((allocation) => ({
          option_id: allocation.option_id,
          label: allocation.label,
          ticker: allocation.ticker,
          category: allocation.category,
          allocation_pct: allocation.allocation_pct
        }));
      const totalPct = allocations.reduce((total, allocation) => total + allocation.allocation_pct, 0);
      if (totalPct <= 0) return null;
      const normalized = allocations.map((allocation) => ({
        ...allocation,
        allocation_pct: (allocation.allocation_pct / totalPct) * 100
      }));
      const risk = scoreRiskPulse(normalized);
      const topAllocation = Math.max(...normalized.map((allocation) => allocation.allocation_pct));
      const hhi = normalized.reduce((total, allocation) => total + (allocation.allocation_pct / 100) ** 2, 0);
      const highRiskPct = normalized
        .filter((allocation) => riskScore(allocation.option_id) >= 4)
        .reduce((total, allocation) => total + allocation.allocation_pct, 0);
      const defensivePct = normalized
        .filter((allocation) => isDefensive(allocation.option_id))
        .reduce((total, allocation) => total + allocation.allocation_pct, 0);
      const techPct = normalized
        .filter((allocation) => isTechnology(allocation.option_id))
        .reduce((total, allocation) => total + allocation.allocation_pct, 0);
      const cashDurationPct = normalized
        .filter((allocation) => isCashDuration(allocation.option_id, assetsById))
        .reduce((total, allocation) => total + allocation.allocation_pct, 0);
      const internationalPct = normalized
        .filter((allocation) => isInternational(allocation.option_id, assetsById))
        .reduce((total, allocation) => total + allocation.allocation_pct, 0);
      const realAssetsPct = normalized
        .filter((allocation) => isRealAsset(allocation.option_id, assetsById))
        .reduce((total, allocation) => total + allocation.allocation_pct, 0);
      const benchmarkPct = normalized
        .filter((allocation) => allocation.option_id === "SP500")
        .reduce((total, allocation) => total + allocation.allocation_pct, 0);
      return {
        key: portfolioKey(portfolio),
        round_id: portfolio.round_id,
        run_id: portfolio.run_id,
        model_id: portfolio.model_id,
        provider: portfolio.provider,
        track: portfolio.track,
        status: portfolio.status,
        entry_date: portfolio.entry_date,
        exit_date: portfolio.exit_date,
        decision_date: round?.decision_date ?? portfolio.entry_date,
        methodology_version: round?.methodology_version ?? "unknown",
        chronology: roundChronology(roundById, portfolio),
        holding_count: normalized.length,
        top_allocation_pct: topAllocation,
        concentration_hhi: hhi,
        effective_asset_count: hhi > 0 ? 1 / hhi : null,
        risk_pulse: risk.risk_pulse,
        risk_score_1_5: risk.risk_score_1_5,
        risk_on_loading: risk.risk_on_loading,
        high_risk_pct: highRiskPct,
        defensive_pct: defensivePct,
        tech_pct: techPct,
        cash_duration_pct: cashDurationPct,
        international_pct: internationalPct,
        real_assets_pct: realAssetsPct,
        benchmark_pct: benchmarkPct,
        candidate_count: portfolio.candidate_count,
        selected_candidate_count: portfolio.selected_candidate_count,
        candidate_includes_sp500: portfolio.candidate_includes_sp500,
        average_candidate_forecast_range_pct: portfolio.average_candidate_forecast_range_pct,
        expected_alpha_vs_sp500_pct: portfolio.expected_alpha_vs_sp500_pct,
        recent_winner_tilt_score: portfolio.recent_winner_tilt_score,
        recent_winner_top_quintile_pct: portfolio.recent_winner_top_quintile_pct,
        recent_winner_context_coverage_pct: portfolio.recent_winner_context_coverage_pct,
        recent_winner_context_source: portfolio.recent_winner_context_source,
        recent_winner_window_label: portfolio.recent_winner_window_label,
        submission_confidence: portfolio.confidence,
        key_risk_count:
          typeof portfolio.key_risk_count === "number" && Number.isFinite(portfolio.key_risk_count)
            ? portfolio.key_risk_count
            : null,
        allocations: normalized
      };
    })
    .filter(Boolean);
}

function cosineSimilarity(left, right) {
  const leftMap = new Map(left.allocations.map((allocation) => [allocation.option_id, allocation.allocation_pct / 100]));
  const rightMap = new Map(right.allocations.map((allocation) => [allocation.option_id, allocation.allocation_pct / 100]));
  const keys = new Set([...leftMap.keys(), ...rightMap.keys()]);
  let dot = 0;
  let leftNorm = 0;
  let rightNorm = 0;
  for (const key of keys) {
    const leftValue = leftMap.get(key) ?? 0;
    const rightValue = rightMap.get(key) ?? 0;
    dot += leftValue * rightValue;
    leftNorm += leftValue ** 2;
    rightNorm += rightValue ** 2;
  }
  if (leftNorm <= 0 || rightNorm <= 0) return null;
  return dot / Math.sqrt(leftNorm * rightNorm);
}

function vectorTurnover(left, right) {
  const leftMap = new Map(left.allocations.map((allocation) => [allocation.option_id, allocation.allocation_pct]));
  const rightMap = new Map(right.allocations.map((allocation) => [allocation.option_id, allocation.allocation_pct]));
  const keys = new Set([...leftMap.keys(), ...rightMap.keys()]);
  let grossChange = 0;
  for (const key of keys) {
    grossChange += Math.abs((rightMap.get(key) ?? 0) - (leftMap.get(key) ?? 0));
  }
  return grossChange / 2;
}

function aggregateBehaviorHoldings(rows, assetsById, limit = 6) {
  const byAsset = new Map();
  for (const row of rows) {
    for (const allocation of row.allocations) {
      const existing =
        byAsset.get(allocation.option_id) ??
        {
          option_id: allocation.option_id,
          label: assetsById.get(allocation.option_id)?.label ?? allocation.label ?? allocation.option_id,
          ticker: assetsById.get(allocation.option_id)?.ticker ?? allocation.ticker ?? "",
          category: assetsById.get(allocation.option_id)?.category ?? allocation.category ?? "unknown",
          allocation_values: [],
          portfolio_keys: new Set()
        };
      existing.allocation_values.push(allocation.allocation_pct);
      existing.portfolio_keys.add(row.key);
      byAsset.set(allocation.option_id, existing);
    }
  }
  const portfolioCount = rows.length || 1;
  return Array.from(byAsset.values())
    .map((row) => ({
      option_id: row.option_id,
      label: row.label,
      ticker: row.ticker,
      category: row.category,
      average_allocation_pct: row.allocation_values.reduce((total, value) => total + value, 0) / portfolioCount,
      frequency_pct: (row.portfolio_keys.size / portfolioCount) * 100
    }))
    .sort((a, b) => b.average_allocation_pct - a.average_allocation_pct || b.frequency_pct - a.frequency_pct || a.label.localeCompare(b.label))
    .slice(0, limit);
}

function aggregateBehaviorCategories(rows, assetsById, limit = 6) {
  const byCategory = new Map();
  for (const row of rows) {
    const rowCategories = new Map();
    for (const allocation of row.allocations) {
      const category = assetsById.get(allocation.option_id)?.category ?? allocation.category ?? "unknown";
      rowCategories.set(category, (rowCategories.get(category) ?? 0) + allocation.allocation_pct);
    }
    for (const [category, value] of rowCategories.entries()) {
      byCategory.set(category, (byCategory.get(category) ?? 0) + value);
    }
  }
  const divisor = rows.length || 1;
  return Array.from(byCategory.entries())
    .map(([category, value]) => ({ category, average_allocation_pct: value / divisor }))
    .sort((a, b) => b.average_allocation_pct - a.average_allocation_pct || a.category.localeCompare(b.category))
    .slice(0, limit);
}

function peerSimilarityStats(scoredRows) {
  const groups = new Map();
  const modelValues = new Map();
  const modelOutliers = new Map();
  const pairValues = new Map();
  for (const row of scoredRows) {
    const key = `${row.round_id}:${row.run_id}`;
    groups.set(key, [...(groups.get(key) ?? []), row]);
  }
  for (const rows of groups.values()) {
    if (rows.length < 2) continue;
    const roundModelValues = new Map();
    for (let leftIndex = 0; leftIndex < rows.length; leftIndex += 1) {
      for (let rightIndex = leftIndex + 1; rightIndex < rows.length; rightIndex += 1) {
        const left = rows[leftIndex];
        const right = rows[rightIndex];
        const similarity = cosineSimilarity(left, right);
        if (similarity === null) continue;
        modelValues.set(left.model_id, [...(modelValues.get(left.model_id) ?? []), similarity]);
        modelValues.set(right.model_id, [...(modelValues.get(right.model_id) ?? []), similarity]);
        roundModelValues.set(left.model_id, [...(roundModelValues.get(left.model_id) ?? []), similarity]);
        roundModelValues.set(right.model_id, [...(roundModelValues.get(right.model_id) ?? []), similarity]);
        const [a, b] = [left.model_id, right.model_id].sort();
        const pairKey = `${a}::${b}`;
        pairValues.set(pairKey, [...(pairValues.get(pairKey) ?? []), similarity]);
      }
    }
    const roundAverages = Array.from(roundModelValues.entries()).map(([modelId, values]) => ({
      model_id: modelId,
      average: average(values)
    }));
    const mean = average(roundAverages.map((row) => row.average));
    const deviation = standardDeviation(roundAverages.map((row) => row.average));
    if (mean !== null && deviation !== null && deviation > 0) {
      for (const row of roundAverages) {
        if (typeof row.average === "number" && row.average < mean - deviation) {
          modelOutliers.set(row.model_id, (modelOutliers.get(row.model_id) ?? 0) + 1);
        }
      }
    }
  }

  const modelStats = new Map();
  for (const [modelId, values] of modelValues.entries()) {
    const pairRows = Array.from(pairValues.entries())
      .filter(([key]) => key.split("::").includes(modelId))
      .map(([key, pair]) => {
        const [left, right] = key.split("::");
        return {
          peer_model_id: left === modelId ? right : left,
          average_similarity: average(pair),
          shared_round_count: pair.length
        };
      })
      .sort((a, b) => Number(b.average_similarity ?? -Infinity) - Number(a.average_similarity ?? -Infinity));
    const eligiblePeerRows = pairRows.filter((row) => row.shared_round_count >= 6);
    modelStats.set(modelId, {
      average_peer_similarity: average(values),
      similarity_observation_count: values.length,
      outlier_round_count: modelOutliers.get(modelId) ?? 0,
      closest_peer: eligiblePeerRows[0] ?? pairRows[0] ?? null
    });
  }

  const pairwise = Array.from(pairValues.entries())
    .map(([key, values]) => {
      const [left, right] = key.split("::");
      return {
        left_model_id: left,
        right_model_id: right,
        average_similarity: average(values),
        shared_round_count: values.length
      };
    })
    .sort((a, b) => Number(b.average_similarity ?? -Infinity) - Number(a.average_similarity ?? -Infinity));
  return { modelStats, pairwise };
}

function turnoverStats(scoredRows) {
  const rowsByModelTrack = new Map();
  for (const row of scoredRows) {
    const key = `${row.model_id}:${row.track}`;
    rowsByModelTrack.set(key, [...(rowsByModelTrack.get(key) ?? []), row]);
  }
  const output = new Map();
  for (const [key, rows] of rowsByModelTrack.entries()) {
    const [modelId, track] = key.split(":");
    const sorted = [...rows].sort((a, b) => a.chronology.localeCompare(b.chronology));
    const values = [];
    for (let index = 1; index < sorted.length; index += 1) {
      values.push(vectorTurnover(sorted[index - 1], sorted[index]));
    }
    const existing =
      output.get(modelId) ??
      {
        all_values: [],
        weekly_values: [],
        monthly_values: []
      };
    existing.all_values.push(...values);
    existing[`${track}_values`]?.push(...values);
    output.set(modelId, existing);
  }
  return new Map(
    Array.from(output.entries()).map(([modelId, values]) => [
      modelId,
      {
        average_turnover_pct: average(values.all_values),
        weekly_turnover_pct: average(values.weekly_values),
        monthly_turnover_pct: average(values.monthly_values),
        turnover_observation_count: values.all_values.length
      }
    ])
  );
}

function performanceBehaviorStats(results) {
  const roundModelCounts = new Map();
  for (const row of results) {
    roundModelCounts.set(row.round_id, (roundModelCounts.get(row.round_id) ?? 0) + 1);
  }
  const byModel = new Map();
  for (const row of results) {
    const existing =
      byModel.get(row.model_id) ??
      {
        rows: [],
        returns: [],
        alphas: [],
        scores: [],
        ranks: [],
        regrets: [],
        confidence_rows: []
      };
    existing.rows.push(row);
    if (typeof row.portfolio_return_pct === "number") existing.returns.push(row.portfolio_return_pct);
    if (typeof row.alpha_pp === "number") existing.alphas.push(row.alpha_pp);
    if (typeof row.capitalbench_score === "number") existing.scores.push(row.capitalbench_score);
    if (typeof row.rank === "number") existing.ranks.push(row.rank);
    if (typeof row.regret_vs_best_option_pct === "number") existing.regrets.push(row.regret_vs_best_option_pct);
    if (typeof row.confidence === "number" && typeof row.portfolio_return_pct === "number") {
      existing.confidence_rows.push({ confidence: row.confidence, return_pct: row.portfolio_return_pct });
    }
    byModel.set(row.model_id, existing);
  }
  return new Map(
    Array.from(byModel.entries()).map(([modelId, values]) => {
      const confidenceMedian = median(values.confidence_rows.map((row) => row.confidence));
      const highConfidence = confidenceMedian === null ? [] : values.confidence_rows.filter((row) => row.confidence >= confidenceMedian);
      const lowConfidence = confidenceMedian === null ? [] : values.confidence_rows.filter((row) => row.confidence < confidenceMedian);
      const highReturn = average(highConfidence.map((row) => row.return_pct));
      const lowReturn = average(lowConfidence.map((row) => row.return_pct));
      return [
        modelId,
        {
          resolved_round_count: values.rows.length,
          average_return_pct: average(values.returns),
          average_alpha_pp: average(values.alphas),
          average_capitalbench_score: average(values.scores),
          average_rank: average(values.ranks),
          win_count: values.rows.filter((row) => row.rank === 1).length,
          last_count: values.rows.filter((row) => row.rank === roundModelCounts.get(row.round_id)).length,
          beat_sp500_count: values.rows.filter((row) => typeof row.alpha_pp === "number" && row.alpha_pp > 0).length,
          beat_sp500_rate_pct: values.rows.length
            ? (values.rows.filter((row) => typeof row.alpha_pp === "number" && row.alpha_pp > 0).length / values.rows.length) * 100
            : null,
          average_regret_vs_oracle_pct: average(values.regrets),
          confidence_calibration:
            values.confidence_rows.length >= 6 && highReturn !== null && lowReturn !== null
              ? {
                  median_confidence: confidenceMedian,
                  high_confidence_average_return_pct: highReturn,
                  low_confidence_average_return_pct: lowReturn,
                  high_minus_low_return_pp: highReturn - lowReturn,
                  observation_count: values.confidence_rows.length
                }
              : {
                  median_confidence: confidenceMedian,
                  high_confidence_average_return_pct: null,
                  low_confidence_average_return_pct: null,
                  high_minus_low_return_pp: null,
                  observation_count: values.confidence_rows.length
                }
        }
      ];
    })
  );
}

function behaviorArchetype({ sample, metrics, peer }) {
  if (sample.portfolio_count < 8) {
    return {
      label: "Early sample",
      description: "This model has too few saved official portfolios for a stable behavioral label.",
      confidence: "low"
    };
  }
  if (metrics.average_top_allocation_pct >= 37 && metrics.average_holding_count <= 4.1) {
    return {
      label: "High-conviction concentrator",
      description: "Usually expresses views through fewer holdings and a larger top position than peers.",
      confidence: "medium"
    };
  }
  if (metrics.average_risk_pulse >= 82 && metrics.high_risk_pct >= 82 && metrics.defensive_pct < 8) {
    return {
      label: "Aggressive upside hunter",
      description: "Often leans toward growth, momentum, and high-beta allocations with little defensive ballast.",
      confidence: "medium"
    };
  }
  if (metrics.defensive_pct >= 15 && metrics.average_holding_count >= 4.5) {
    return {
      label: "Risk-managed allocator",
      description: "Keeps more diversified portfolios and pairs risk assets with defensive exposure more often than peers.",
      confidence: "medium"
    };
  }
  if (typeof peer.average_peer_similarity === "number" && peer.average_peer_similarity < 0.52) {
    return {
      label: "Contrarian allocator",
      description: "Historically builds portfolios that overlap less with the rest of the model roster.",
      confidence: "medium"
    };
  }
  if (typeof peer.average_peer_similarity === "number" && peer.average_peer_similarity >= 0.64 && (metrics.tech_pct >= 45 || metrics.high_risk_pct >= 78)) {
    return {
      label: "Momentum consensus follower",
      description: "Tends to align with the model crowd while emphasizing growth, technology, or momentum exposure.",
      confidence: "medium"
    };
  }
  return {
    label: "Balanced allocator",
    description: "Shows a mixed profile without one dominant allocation behavior standing out yet.",
    confidence: "medium"
  };
}

function percentileValue(rows, modelId, getter, { lowerIsHigher = false } = {}) {
  const values = rows
    .map((row) => ({ model_id: row.model_id, value: getter(row) }))
    .filter((row) => typeof row.value === "number" && Number.isFinite(row.value));
  const target = values.find((row) => row.model_id === modelId);
  if (!target || values.length <= 1) return null;
  const comparableCount = values.filter((row) => (lowerIsHigher ? row.value >= target.value : row.value <= target.value)).length;
  return ((comparableCount - 1) / (values.length - 1)) * 100;
}

function finiteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

function roundedNumber(value, digits = 2) {
  if (!finiteNumber(value)) return null;
  return Number(value.toFixed(digits));
}

function percentLabel(value, digits = 1) {
  return finiteNumber(value) ? `${value.toFixed(digits)}%` : "n/a";
}

function scoreLabel(value, digits = 1) {
  return finiteNumber(value) ? value.toFixed(digits) : "n/a";
}

function assetDisplayName(asset) {
  const label = String(asset?.label ?? asset?.option_id ?? "Unknown asset");
  const ticker = String(asset?.ticker ?? "").trim();
  if (!ticker || label.includes(`(${ticker})`)) return label;
  return `${label} (${ticker})`;
}

function sha256Json(payload) {
  return createHash("sha256").update(JSON.stringify(payload)).digest("hex");
}

function modelPatternMetricDefinitions() {
  return [
    {
      key: "risk_taking_score",
      label: "Risk-taking score",
      unit: "0-100",
      definition:
        "Average allocation-weighted risk appetite across all official saved portfolios. Higher means more growth, momentum, cyclical, and high-risk exposure."
    },
    {
      key: "average_holding_count",
      label: "Avg holdings",
      unit: "count",
      definition: "Average number of non-zero assets in the model's official saved portfolios."
    },
    {
      key: "average_top_allocation_pct",
      label: "Avg top holding",
      unit: "percentage_points",
      definition: "Average size of the largest single holding in each official saved portfolio."
    },
    {
      key: "high_risk_pct",
      label: "High-risk allocation",
      unit: "percentage_points",
      definition: "Average allocation to assets rated as higher risk by the CapitalBench asset risk model."
    },
    {
      key: "defensive_pct",
      label: "Defensive allocation",
      unit: "percentage_points",
      definition: "Average allocation to cash, bonds, defensive sectors, and other lower-risk ballast."
    },
    {
      key: "tech_pct",
      label: "Technology allocation",
      unit: "percentage_points",
      definition: "Average allocation to technology, semiconductors, Nasdaq-style growth, and AI-linked technology exposure."
    },
    {
      key: "cash_duration_pct",
      label: "Cash/duration allocation",
      unit: "percentage_points",
      definition: "Average allocation to cash-like assets and duration-sensitive bond exposure."
    },
    {
      key: "international_pct",
      label: "International allocation",
      unit: "percentage_points",
      definition: "Average allocation to non-U.S. country, regional, or international equity exposure."
    },
    {
      key: "real_assets_pct",
      label: "Real assets allocation",
      unit: "percentage_points",
      definition: "Average allocation to commodities, crypto, energy, gold, and other inflation-linked or real-asset groups."
    },
    {
      key: "benchmark_pct",
      label: "S&P 500 core allocation",
      unit: "percentage_points",
      definition: "Average allocation to the S&P 500 benchmark option across official saved portfolios."
    },
    {
      key: "peer_similarity",
      label: "Peer overlap",
      unit: "0-1",
      definition: "Legacy API-only average cosine similarity between this model's allocation weights and peer model portfolios in the same rounds."
    },
    {
      key: "portfolio_difference",
      label: "Portfolio Difference",
      unit: "score_100",
      definition: "The percentage of allocation that would need to change to match the average portfolio selected by the other models in the same rounds."
    },
    {
      key: "average_turnover_pct",
      label: "Avg turnover",
      unit: "percentage_points",
      definition: "Average one-half summed absolute allocation change between consecutive same-track portfolios."
    },
    {
      key: "recent_winner_tilt_score",
      label: "Recent-winner tilt",
      unit: "score_100",
      definition: "Equal-weighted monthly and weekly allocation-weighted percentile rank of assets' pre-decision recent returns. A score of 50 is neutral; higher values lean toward recent winners."
    },
    {
      key: "recent_winner_top_quintile_pct",
      label: "Top recent-winner allocation",
      unit: "percentage_points",
      definition: "Equal-weighted monthly and weekly portfolio allocation to assets in the top 20% of the applicable pre-decision recent-return window."
    },
    {
      key: "average_rank",
      label: "Avg rank",
      unit: "rank",
      definition: "Average finishing rank across resolved rounds. Lower is better."
    },
    {
      key: "average_capitalbench_score",
      label: "Avg CapitalBench Score",
      unit: "points",
      definition: "Average model score versus the hindsight-best eligible asset in each resolved round."
    }
  ];
}

function modelPatternSampleStatus(profile) {
  const portfolioCount = Number(profile.sample?.portfolio_count ?? 0);
  const resolvedCount = Number(profile.sample?.resolved_round_count ?? 0);
  if (portfolioCount < 8) {
    return {
      label: "Early sample",
      caveat: `Only ${portfolioCount} official saved portfolio${portfolioCount === 1 ? "" : "s"} so far. Treat the behavior label as provisional.`
    };
  }
  if (resolvedCount < 3) {
    return {
      label: "Behavior sample",
      caveat: `Allocation behavior is measurable, but only ${resolvedCount} resolved result${resolvedCount === 1 ? "" : "s"} are available for performance comparisons.`
    };
  }
  return {
    label: "Established sample",
    caveat: null
  };
}

function modelPatternKeyNumbers(profile) {
  return {
    risk_taking_score: roundedNumber(profile.metrics?.average_risk_pulse, 2),
    average_holding_count: roundedNumber(profile.metrics?.average_holding_count, 2),
    average_top_allocation_pct: roundedNumber(profile.metrics?.average_top_allocation_pct, 2),
    high_risk_pct: roundedNumber(profile.metrics?.high_risk_pct, 2),
    defensive_pct: roundedNumber(profile.metrics?.defensive_pct, 2),
    tech_pct: roundedNumber(profile.metrics?.tech_pct, 2),
    cash_duration_pct: roundedNumber(profile.metrics?.cash_duration_pct, 2),
    international_pct: roundedNumber(profile.metrics?.international_pct, 2),
    real_assets_pct: roundedNumber(profile.metrics?.real_assets_pct, 2),
    benchmark_pct: roundedNumber(profile.metrics?.benchmark_pct, 2),
    portfolio_difference: roundedNumber(profile.portfolio_difference?.current_methodology?.average_difference_score, 2),
    peer_similarity: roundedNumber(profile.peer?.average_peer_similarity, 4),
    outlier_round_count: Number(profile.peer?.outlier_round_count ?? 0),
    average_turnover_pct: roundedNumber(profile.turnover?.average_turnover_pct, 2),
    recent_winner_tilt_score: roundedNumber(profile.recent_winner?.current_methodology?.average_tilt_score, 2),
    recent_winner_top_quintile_pct: roundedNumber(profile.recent_winner?.current_methodology?.average_top_quintile_allocation_pct, 2),
    recent_winner_peer_delta_points: roundedNumber(profile.recent_winner?.current_methodology?.median_peer_delta_points, 2),
    average_rank: roundedNumber(profile.performance?.average_rank, 2),
    first_place_count: Number(profile.performance?.win_count ?? 0),
    last_place_count: Number(profile.performance?.last_count ?? 0),
    beat_sp500_count: Number(profile.performance?.beat_sp500_count ?? 0),
    beat_sp500_rate_pct: roundedNumber(profile.performance?.beat_sp500_rate_pct, 2),
    average_alpha_pp: roundedNumber(profile.performance?.average_alpha_pp, 4),
    average_capitalbench_score: roundedNumber(profile.performance?.average_capitalbench_score, 2),
    resolved_round_count: Number(profile.performance?.resolved_round_count ?? 0),
    portfolio_count: Number(profile.sample?.portfolio_count ?? 0)
  };
}

function modelPatternTraits(profile, summary) {
  const metrics = profile.metrics ?? {};
  const performance = profile.performance ?? {};
  const portfolioDifference = profile.portfolio_difference?.current_methodology;
  const traits = [];
  const add = (key, label, evidence, metric_keys) => traits.push({ key, label, evidence, metric_keys });

  if (profile.sample?.portfolio_count < 8) {
    add("early_sample", "Early sample", "Fewer than 8 official saved portfolios.", ["portfolio_count"]);
  }
  if (summary.highest_risk_model_id === profile.model_id) {
    add("highest_risk", "Highest risk-taking", `${scoreLabel(metrics.average_risk_pulse)} / 100 average risk-taking score.`, ["risk_taking_score"]);
  }
  if (summary.most_concentrated_model_id === profile.model_id) {
    add("most_concentrated", "Most concentrated", `${percentLabel(metrics.average_top_allocation_pct)} average largest holding.`, ["average_top_allocation_pct"]);
  }
  if (summary.most_defensive_model_id === profile.model_id) {
    add("most_defensive", "Most defensive ballast", `${percentLabel(metrics.defensive_pct)} average defensive allocation.`, ["defensive_pct"]);
  }
  if (summary.lowest_turnover_model_id === profile.model_id) {
    add("lowest_turnover", "Lowest turnover", `${percentLabel(profile.turnover?.average_turnover_pct)} average turnover.`, ["average_turnover_pct"]);
  }
  if (summary.most_like_group_model_id === profile.model_id) {
    add("most_like_group", "Most like the group", `${scoreLabel(portfolioDifference?.average_difference_score)} / 100 Portfolio Difference, lowest in the active roster.`, ["portfolio_difference"]);
  }
  if (summary.most_different_model_id === profile.model_id) {
    add("most_different", "Most different", `${scoreLabel(portfolioDifference?.average_difference_score)} / 100 Portfolio Difference, highest in the active roster.`, ["portfolio_difference"]);
  }
  if (finiteNumber(metrics.tech_pct) && metrics.tech_pct >= 45) {
    add("technology_tilt", "Technology tilt", `${percentLabel(metrics.tech_pct)} average technology-linked allocation.`, ["tech_pct"]);
  }
  if (finiteNumber(metrics.international_pct) && metrics.international_pct >= 15) {
    add("international_tilt", "International tilt", `${percentLabel(metrics.international_pct)} average international allocation.`, ["international_pct"]);
  }
  if (finiteNumber(metrics.real_assets_pct) && metrics.real_assets_pct >= 15) {
    add("real_assets_tilt", "Real-asset tilt", `${percentLabel(metrics.real_assets_pct)} average real-asset allocation.`, ["real_assets_pct"]);
  }
  if (Number(performance.win_count ?? 0) >= 2 && Number(performance.last_count ?? 0) >= 2) {
    add("binary_results", "Binary results", `${performance.win_count} first-place finishes and ${performance.last_count} last-place finishes.`, ["first_place_count", "last_place_count"]);
  } else if (Number(performance.last_count ?? 0) >= 3) {
    add("fragile_results", "Fragile result profile", `${performance.last_count} last-place finishes across resolved rounds.`, ["last_place_count"]);
  }
  if (Number(performance.resolved_round_count ?? 0) >= 5 && Number(performance.win_count ?? 0) === 0 && Number(performance.last_count ?? 0) === 0) {
    add("middle_stable", "Middle-stable results", "No first-place or last-place finishes in resolved rounds.", ["first_place_count", "last_place_count"]);
  }
  if (traits.length === 0) {
    add(
      "balanced_profile",
      "Balanced profile",
      `${scoreLabel(metrics.average_risk_pulse)} / 100 average risk-taking, ${scoreLabel(metrics.average_holding_count, 2)} average holdings, and ${percentLabel(metrics.average_top_allocation_pct)} average largest holding.`,
      ["risk_taking_score", "average_holding_count", "average_top_allocation_pct"]
    );
  }
  return traits.slice(0, 8);
}

function deterministicModelPatternSummary(profile, traits) {
  const metrics = profile.metrics ?? {};
  const performance = profile.performance ?? {};
  const topAssets = (profile.top_assets ?? []).slice(0, 3).map(assetDisplayName).filter(Boolean);
  const sampleStatus = modelPatternSampleStatus(profile);
  if (sampleStatus.label === "Early sample") {
    return topAssets.length
      ? `Early allocations lean toward ${topAssets.join(", ")}. The behavioral read should stay provisional until more official portfolios resolve.`
      : "Early behavior sample is still building. The behavioral read should stay provisional until more official portfolios resolve.";
  }
  const traitKeys = new Set(traits.map((trait) => trait.key));
  if (traitKeys.has("highest_risk")) {
    const fragility =
      Number(performance.last_count ?? 0) >= 3
        ? ` Results have been fragile, with ${performance.last_count} last-place finishes.`
        : "";
    return `Most aggressive allocation profile. It averages ${scoreLabel(metrics.average_risk_pulse)} / 100 risk-taking, ${percentLabel(metrics.high_risk_pct)} high-risk exposure, and only ${percentLabel(metrics.defensive_pct)} defensive ballast.${fragility}`;
  }
  if (traitKeys.has("most_concentrated")) {
    return `Most concentrated structure. It averages ${scoreLabel(metrics.average_holding_count, 2)} holdings and a ${percentLabel(metrics.average_top_allocation_pct)} largest position, so its portfolios express fewer, higher-conviction views.`;
  }
  if (traitKeys.has("middle_stable")) {
    return `High-risk trend follower with steadier resolved outcomes. It averages ${percentLabel(metrics.tech_pct)} technology-linked exposure and has avoided both first-place and last-place finishes so far.`;
  }
  if (traitKeys.has("lowest_turnover") || traitKeys.has("most_defensive")) {
    return `More institutional allocation style. It keeps broader portfolios, carries ${percentLabel(metrics.defensive_pct)} defensive exposure on average, and changes positions less than more tactical peers.`;
  }
  if (profile.archetype?.label === "Risk-managed allocator") {
    return `Balanced, risk-managed profile. It combines growth exposure with more defensive ballast than the most aggressive models and uses relatively broad portfolios.`;
  }
  if (profile.archetype?.label === "High-conviction concentrator") {
    return `Concentrated high-conviction style. It uses fewer holdings than diversified peers and gives more weight to the largest position in each portfolio.`;
  }
  return `${profile.archetype?.label ?? "Allocation style"} profile. The current data shows ${scoreLabel(metrics.average_risk_pulse)} / 100 average risk-taking, ${percentLabel(metrics.defensive_pct)} defensive exposure, and ${percentLabel(metrics.average_top_allocation_pct)} average largest holding.`;
}

function buildModelPatternFindings(rows, summary) {
  const byId = new Map(rows.map((row) => [row.model_id, row]));
  const highestRisk = byId.get(summary.highest_risk_model_id);
  const mostConcentrated = byId.get(summary.most_concentrated_model_id);
  const mostDefensive = byId.get(summary.most_defensive_model_id);
  const lowestTurnover = byId.get(summary.lowest_turnover_model_id);
  const mostLikeGroup = byId.get(summary.most_like_group_model_id);
  const findings = [];
  if (highestRisk && mostConcentrated && highestRisk.model_id !== mostConcentrated.model_id) {
    findings.push({
      key: "risk_vs_structure",
      title: `${highestRisk.label} and ${mostConcentrated.label} are different in different ways`,
      body:
        `${highestRisk.label} stands out by risk appetite at ${scoreLabel(highestRisk.key_numbers.risk_taking_score)} / 100, while ` +
        `${mostConcentrated.label} stands out by portfolio structure with a ${percentLabel(mostConcentrated.key_numbers.average_top_allocation_pct)} average largest holding.`,
      model_ids: [highestRisk.model_id, mostConcentrated.model_id],
      supported_metric_keys: ["risk_taking_score", "average_top_allocation_pct"]
    });
  }
  if (mostDefensive || lowestTurnover) {
    const modelIds = Array.from(new Set([mostDefensive?.model_id, lowestTurnover?.model_id].filter(Boolean)));
    const names = modelIds.map((modelId) => byId.get(modelId)?.label).filter(Boolean).join(" and ");
    if (names) {
      findings.push({
        key: "institutional_ballast",
        title: `${names} look more risk-managed than the aggressive cohort`,
        body:
          `${mostDefensive ? `${mostDefensive.label} has the highest defensive allocation at ${percentLabel(mostDefensive.key_numbers.defensive_pct)}. ` : ""}` +
          `${lowestTurnover ? `${lowestTurnover.label} has the lowest measured turnover at ${percentLabel(lowestTurnover.key_numbers.average_turnover_pct)}.` : ""}`,
        model_ids: modelIds,
        supported_metric_keys: ["defensive_pct", "average_turnover_pct"]
      });
    }
  }
  if (mostLikeGroup) {
    findings.push({
      key: "portfolio_difference",
      title: `${mostLikeGroup.label} invests most like the group`,
      body:
        `${mostLikeGroup.label} has the lowest Portfolio Difference at ${scoreLabel(mostLikeGroup.key_numbers.portfolio_difference)} / 100. That is the share of allocation that would need to change to match the average portfolio of the other models.`,
      model_ids: [mostLikeGroup.model_id],
      supported_metric_keys: ["portfolio_difference"]
    });
  }
  return findings.slice(0, 5);
}

function buildModelPatternLlmPacket({ rows, findings, dataAsOf, generatedAt, dataFingerprint }) {
  return {
    version: "capitalbench_model_patterns_llm_input_v2",
    prompt_version: MODEL_PATTERN_PROMPT_VERSION,
    generated_at: generatedAt,
    data_as_of: dataAsOf,
    data_fingerprint: dataFingerprint,
    benchmark_context: {
      name: "CapitalBench",
      purpose: "Compare how AI models behave when making frozen public-market allocation decisions.",
      not_financial_advice: true
    },
    system_prompt:
      "You are the CapitalBench model behavior editor. Rewrite structured, deterministic model behavior summaries for clarity. Return only valid JSON. Do not add unsupported numbers, assets, model names, causes, market commentary, or investment advice. Every claim must be supported by provided metric keys.",
    style_rules: [
      "Use plain English for investors, capital allocators, traders, and AI researchers.",
      "Describe behavior, not recommendations.",
      "Use asset names before tickers, for example Semiconductors (SMH).",
      "Respect early-sample caveats.",
      "Keep each model summary under 55 words.",
      "Keep comparative finding bodies under 120 words.",
      "Do not introduce dates unless they are present in the packet."
    ],
    models: rows.map((row) => ({
      model_id: row.model_id,
      label: row.label,
      provider_label: row.provider_label,
      sample: row.sample,
      archetype: row.archetype,
      deterministic_summary: row.behavior_summary,
      traits: row.traits,
      pills: row.pills,
      key_numbers: row.key_numbers,
      top_assets: row.top_assets.map((asset) => asset.display),
      closest_peer: row.closest_peer
    })),
    comparative_candidates: findings,
    required_output_schema: {
      version: "capitalbench_model_patterns_llm_output_v2",
      model_summaries: [
        {
          model_id: "existing model_id",
          summary: "optional rewritten summary",
          supported_metric_keys: ["metric keys from that model row"],
          caveat: "optional caveat using only supplied sample data"
        }
      ],
      comparative_findings: [
        {
          title: "optional rewritten title",
          body: "optional rewritten body",
          model_ids: ["existing model ids"],
          supported_metric_keys: ["metric keys supporting the claim"]
        }
      ],
      rejected_claims: ["claims that could not be supported"]
    }
  };
}

function buildModelPatternReport({ profiles, pairwise, summary, dataAsOf, generatedAt }) {
  const rows = profiles.map((profile) => {
    const legacySampleStatus = modelPatternSampleStatus(profile);
    const behaviorV2 = profile.behavior_v2 ?? {};
    const sampleStatus = behaviorV2.confidence?.label ?? legacySampleStatus.label;
    const sampleCaveat =
      behaviorV2.confidence?.level === "low" || behaviorV2.confidence?.label === "Evolving pattern"
        ? behaviorV2.confidence?.reason
        : legacySampleStatus.caveat;
    const traits = Array.isArray(behaviorV2.traits) ? behaviorV2.traits : [];
    const keyNumbers = modelPatternKeyNumbers(profile);
    const topAssets = (profile.top_assets ?? []).slice(0, 5).map((asset) => ({
      ...asset,
      display: assetDisplayName(asset)
    }));
    const closestPeer = profile.peer?.closest_peer
      ? {
          ...profile.peer.closest_peer,
          label: MODEL_LABELS[profile.peer.closest_peer.peer_model_id] ?? modelLabel(profile.peer.closest_peer.peer_model_id),
          similarity_pct: finiteNumber(profile.peer.closest_peer.average_similarity)
            ? roundedNumber(profile.peer.closest_peer.average_similarity * 100, 2)
            : null
        }
      : null;
    return {
      model_id: profile.model_id,
      label: profile.label,
      provider: profile.provider,
      provider_label: profile.provider_label,
      lifecycle_status: profile.lifecycle_status,
      archetype: profile.archetype,
      sample_status: sampleStatus,
      sample_caveat: sampleCaveat,
      sample: profile.sample,
      behavior_summary: behaviorV2.behavior_summary ?? profile.archetype?.description ?? "Behavior evidence is building.",
      traits,
      pills: behaviorV2.pills ?? [],
      signals: behaviorV2.signals ?? {},
      qualifying_signals: behaviorV2.qualifying_signals ?? [],
      decision_process: behaviorV2.decision_process ?? {},
      recent_winner: profile.recent_winner,
      portfolio_difference: profile.portfolio_difference,
      key_numbers: keyNumbers,
      top_assets: topAssets,
      top_categories: (profile.top_categories ?? []).slice(0, 5),
      closest_peer: closestPeer,
      methodology_href: "/models/patterns/#methodology"
    };
  });
  const sortedRows = [...rows].sort(
    (a, b) =>
      Number(b.key_numbers.risk_taking_score ?? -Infinity) - Number(a.key_numbers.risk_taking_score ?? -Infinity) ||
      a.label.localeCompare(b.label)
  );
  const findings = buildModelPatternFindings(sortedRows, summary);
  const publicPayload = {
    version: MODEL_PATTERN_REPORT_VERSION,
    data_as_of: dataAsOf,
    summary,
    rows: sortedRows,
    comparative_findings: findings,
    pairwise_similarity: pairwise.slice(0, 12),
    metric_definitions: modelPatternMetricDefinitions(),
    methodology: behaviorMethodologyDefinitions(),
    sample_rules: {
      stable_behavior_min_portfolios: behaviorMethodologyDefinitions().rules.minimum_matched_portfolios,
      stable_behavior_min_decision_dates: behaviorMethodologyDefinitions().rules.minimum_independent_decision_dates,
      persistence_rate_pct: behaviorMethodologyDefinitions().rules.persistence_rate_pct,
      performance_context_min_resolved_rounds: 3,
      missing_round_policy: "Only eligible official saved portfolios present in the public benchmark data are classified.",
      outcome_separation_policy: "Realized returns and finishing ranks do not determine allocation-style labels or pills."
    }
  };
  const dataFingerprint = sha256Json(publicPayload);
  const llmPacket = buildModelPatternLlmPacket({
    rows: sortedRows,
    findings,
    dataAsOf,
    generatedAt,
    dataFingerprint
  });
  return {
    ...publicPayload,
    generated_at: generatedAt,
    data_fingerprint: dataFingerprint,
    llm_provenance: {
      status: "deterministic_source_of_truth",
      provider: "nvidia_nim",
      prompt_version: MODEL_PATTERN_PROMPT_VERSION,
      input_contract_version: llmPacket.version,
      output_contract_version: llmPacket.required_output_schema.version,
      rule: "NVIDIA may rewrite summaries only from supplied metrics; deterministic rows remain the source of truth."
    },
    llm_input_contract: llmPacket
  };
}

function buildModelBehavior({ models, rounds, portfolios, results, assetsById }) {
  const scoredRows = scoredBehaviorPortfolios({ portfolios, rounds, assetsById });
  const peer = peerSimilarityStats(scoredRows);
  const turnover = turnoverStats(scoredRows);
  const performance = performanceBehaviorStats(results);
  const recentWinner = buildRecentWinnerProfiles(scoredRows);
  const portfolioDifference = buildPortfolioDifferenceProfiles(scoredRows);
  const rowsByModel = new Map();
  for (const row of scoredRows) {
    rowsByModel.set(row.model_id, [...(rowsByModel.get(row.model_id) ?? []), row]);
  }

  const rawProfiles = models.map((model) => {
    const rows = rowsByModel.get(model.model_id) ?? [];
    const liveRows = rows.filter((row) => row.status === "active");
    const sortedRows = [...rows].sort((a, b) => a.chronology.localeCompare(b.chronology));
    const latestRows = liveRows.length ? liveRows : sortedRows.slice(-2);
    const priorRows = sortedRows.filter((row) => !new Set(latestRows.map((item) => item.key)).has(row.key)).slice(-latestRows.length || -1);
    const weeklyRows = rows.filter((row) => row.track === "weekly");
    const monthlyRows = rows.filter((row) => row.track === "monthly");
    const recentWinnerForModel = recentWinner.get(model.model_id) ?? {
      version: "capitalbench_recent_winner_tilt_v1",
      current_methodology_version: null,
      current_methodology: {
        observation_count: 0,
        decision_date_count: 0,
        average_tilt_score: null,
        average_top_quintile_allocation_pct: null,
        median_peer_delta_points: null,
        evidence: { status: "early_sample", label: "Not enough data", peer_label: "Early pattern", established: false },
        tracks: { weekly: {}, monthly: {} }
      },
      all_history: { observation_count: 0, decision_date_count: 0, tracks: { weekly: {}, monthly: {} } },
      latest_context_source: null,
      latest_window_label: null,
      methodology: {}
    };
    const portfolioDifferenceForModel = portfolioDifference.get(model.model_id) ?? {
      version: "capitalbench_portfolio_difference_v1",
      current_methodology_version: null,
      current_methodology: {
        observation_count: 0,
        decision_date_count: 0,
        track_count: 0,
        combined_available: false,
        weighting: "50% monthly + 50% weekly",
        monthly_weight_pct: null,
        weekly_weight_pct: null,
        availability_note: "Both monthly and weekly observations are required.",
        average_difference_score: null,
        average_shared_allocation_pct: null,
        average_peer_count: null,
        evidence: { status: "early_sample", label: "Not enough data", established: false },
        tracks: { weekly: {}, monthly: {} }
      },
      all_history: { observation_count: 0, decision_date_count: 0, tracks: { weekly: {}, monthly: {} } },
      methodology: {}
    };
    const sample = {
      portfolio_count: rows.length,
      weekly_portfolio_count: weeklyRows.length,
      monthly_portfolio_count: monthlyRows.length,
      active_portfolio_count: liveRows.length,
      resolved_round_count: performance.get(model.model_id)?.resolved_round_count ?? 0,
      first_round_id: sortedRows[0]?.round_id ?? null,
      latest_round_id: sortedRows.at(-1)?.round_id ?? null
    };
    const metrics = {
      average_risk_pulse: average(rows.map((row) => row.risk_pulse)),
      average_risk_score_1_5: average(rows.map((row) => row.risk_score_1_5)),
      weekly_risk_pulse: average(weeklyRows.map((row) => row.risk_pulse)),
      monthly_risk_pulse: average(monthlyRows.map((row) => row.risk_pulse)),
      horizon_risk_delta_points:
        average(monthlyRows.map((row) => row.risk_pulse)) !== null && average(weeklyRows.map((row) => row.risk_pulse)) !== null
          ? average(monthlyRows.map((row) => row.risk_pulse)) - average(weeklyRows.map((row) => row.risk_pulse))
          : null,
      high_risk_pct: average(rows.map((row) => row.high_risk_pct)) ?? 0,
      defensive_pct: average(rows.map((row) => row.defensive_pct)) ?? 0,
      tech_pct: average(rows.map((row) => row.tech_pct)) ?? 0,
      cash_duration_pct: average(rows.map((row) => row.cash_duration_pct)) ?? 0,
      international_pct: average(rows.map((row) => row.international_pct)) ?? 0,
      real_assets_pct: average(rows.map((row) => row.real_assets_pct)) ?? 0,
      benchmark_pct: average(rows.map((row) => row.benchmark_pct)) ?? 0,
      recent_winner_tilt_score: recentWinnerForModel.current_methodology.average_tilt_score,
      recent_winner_top_quintile_pct: recentWinnerForModel.current_methodology.average_top_quintile_allocation_pct,
      portfolio_difference_score: portfolioDifferenceForModel.current_methodology.average_difference_score,
      average_holding_count: average(rows.map((row) => row.holding_count)),
      average_top_allocation_pct: average(rows.map((row) => row.top_allocation_pct)),
      concentration_hhi: average(rows.map((row) => row.concentration_hhi)),
      effective_asset_count: average(rows.map((row) => row.effective_asset_count))
    };
    const peerStats = peer.modelStats.get(model.model_id) ?? {
      average_peer_similarity: null,
      similarity_observation_count: 0,
      outlier_round_count: 0,
      closest_peer: null
    };
    const turnoverStatsForModel = turnover.get(model.model_id) ?? {
      average_turnover_pct: null,
      weekly_turnover_pct: null,
      monthly_turnover_pct: null,
      turnover_observation_count: 0
    };
    const recentScore = average(latestRows.map((row) => row.risk_pulse));
    const priorScore = average(priorRows.map((row) => row.risk_pulse));
    const recent = {
      active_portfolio_count: liveRows.length,
      current_or_latest_risk_pulse: recentScore,
      previous_comparable_risk_pulse: priorScore,
      risk_pulse_change_points: recentScore !== null && priorScore !== null ? recentScore - priorScore : null,
      current_top_assets: aggregateBehaviorHoldings(liveRows, assetsById, 5),
      top_assets: aggregateBehaviorHoldings(latestRows, assetsById, 5)
    };
    const legacyArchetype = behaviorArchetype({ sample, metrics, peer: peerStats });
    return {
      model_id: model.model_id,
      label: model.label,
      provider: model.provider,
      provider_label: model.provider_label,
      lifecycle_status: model.lifecycle_status ?? "active",
      archetype: legacyArchetype,
      legacy_archetype: legacyArchetype,
      sample,
      metrics,
      peer: peerStats,
      turnover: turnoverStatsForModel,
      recent_winner: recentWinnerForModel,
      portfolio_difference: portfolioDifferenceForModel,
      performance: performance.get(model.model_id) ?? {
        resolved_round_count: 0,
        average_return_pct: null,
        average_alpha_pp: null,
        average_capitalbench_score: null,
        average_rank: null,
        win_count: 0,
        last_count: 0,
        beat_sp500_count: 0,
        beat_sp500_rate_pct: null,
        average_regret_vs_oracle_pct: null,
        confidence_calibration: {
          median_confidence: null,
          high_confidence_average_return_pct: null,
          low_confidence_average_return_pct: null,
          high_minus_low_return_pp: null,
          observation_count: 0
        }
      },
      recent,
      top_assets: aggregateBehaviorHoldings(rows, assetsById, 8),
      top_categories: aggregateBehaviorCategories(rows, assetsById, 8),
      methodology_href: "/models/patterns/#methodology"
    };
  });

  const activeRawProfiles = rawProfiles.filter((profile) => profile.lifecycle_status !== "retired");
  const profilesWithPercentiles = rawProfiles.map((profile) => {
    const cohort = profile.lifecycle_status === "retired" ? rawProfiles : activeRawProfiles;
    return {
      ...profile,
      peer_percentiles: {
        risk_pulse: percentileValue(cohort, profile.model_id, (row) => row.metrics.average_risk_pulse),
        concentration: percentileValue(cohort, profile.model_id, (row) => row.metrics.concentration_hhi),
        defensiveness: percentileValue(cohort, profile.model_id, (row) => row.metrics.defensive_pct),
        peer_similarity: percentileValue(cohort, profile.model_id, (row) => row.peer.average_peer_similarity),
        portfolio_difference: percentileValue(
          cohort,
          profile.model_id,
          (row) => row.portfolio_difference?.current_methodology?.average_difference_score
        ),
        turnover_stability: percentileValue(cohort, profile.model_id, (row) => row.turnover.average_turnover_pct, { lowerIsHigher: true }),
        recent_winner_tilt: percentileValue(cohort, profile.model_id, (row) => row.metrics.recent_winner_tilt_score),
        capitalbench_score: percentileValue(cohort, profile.model_id, (row) => row.performance.average_capitalbench_score)
      }
    };
  });
  const profiles = buildModelBehaviorV2({
    profiles: profilesWithPercentiles,
    scoredRows,
    models
  }).sort((a, b) => a.label.localeCompare(b.label));

  function leaderBy(sourceProfiles, getter, direction = "desc") {
    return [...sourceProfiles]
      .filter((profile) => typeof getter(profile) === "number" && Number.isFinite(getter(profile)))
      .sort((a, b) =>
        direction === "asc"
          ? getter(a) - getter(b) || a.label.localeCompare(b.label)
          : getter(b) - getter(a) || a.label.localeCompare(b.label)
      )[0] ?? null;
  }

  const dataAsOf = portfolios.map((portfolio) => portfolio.entry_date || portfolio.exit_date || "").filter(Boolean).sort().at(-1) ?? null;
  const generatedAt = new Date().toISOString();
  const activeProfiles = profiles.filter((profile) => profile.lifecycle_status !== "retired");
  const mostLikeGroup = leaderBy(
    activeProfiles,
    (row) => row.portfolio_difference?.current_methodology?.average_difference_score,
    "asc"
  );
  const mostDifferent = leaderBy(
    activeProfiles,
    (row) => row.portfolio_difference?.current_methodology?.average_difference_score
  );
  const summary = {
    model_count: profiles.length,
    active_model_count: activeProfiles.length,
    historical_model_count: profiles.length - activeProfiles.length,
    comparison_cohort: "active_models",
    portfolio_count: scoredRows.length,
    resolved_result_count: results.length,
    highest_risk_model_id: leaderBy(activeProfiles, (row) => row.metrics.average_risk_pulse)?.model_id ?? null,
    most_concentrated_model_id: leaderBy(activeProfiles, (row) => row.metrics.concentration_hhi)?.model_id ?? null,
    most_defensive_model_id: leaderBy(activeProfiles, (row) => row.metrics.defensive_pct)?.model_id ?? null,
    most_like_group_model_id: mostLikeGroup?.model_id ?? null,
    most_different_model_id: mostDifferent?.model_id ?? null,
    most_consensus_aligned_model_id: mostLikeGroup?.model_id ?? null,
    most_distinctive_model_id: mostDifferent?.model_id ?? null,
    lowest_turnover_model_id: leaderBy(activeProfiles, (row) => row.turnover.average_turnover_pct, "asc")?.model_id ?? null,
    highest_recent_winner_tilt_model_id: leaderBy(activeProfiles, (row) => row.metrics.recent_winner_tilt_score)?.model_id ?? null,
    lowest_recent_winner_tilt_model_id: leaderBy(activeProfiles, (row) => row.metrics.recent_winner_tilt_score, "asc")?.model_id ?? null
  };
  const legacySummary = {
    model_count: profiles.length,
    portfolio_count: scoredRows.length,
    resolved_result_count: results.length,
    highest_risk_model_id: leaderBy(profiles, (row) => row.metrics.average_risk_pulse)?.model_id ?? null,
    most_concentrated_model_id: leaderBy(profiles, (row) => row.metrics.concentration_hhi)?.model_id ?? null,
    most_defensive_model_id: leaderBy(profiles, (row) => row.metrics.defensive_pct)?.model_id ?? null,
    most_consensus_aligned_model_id: leaderBy(profiles, (row) => row.peer.average_peer_similarity)?.model_id ?? null,
    most_distinctive_model_id: leaderBy(profiles, (row) => row.peer.average_peer_similarity, "asc")?.model_id ?? null,
    lowest_turnover_model_id: leaderBy(profiles, (row) => row.turnover.average_turnover_pct, "asc")?.model_id ?? null,
    highest_recent_winner_tilt_model_id: leaderBy(profiles, (row) => row.metrics.recent_winner_tilt_score)?.model_id ?? null,
    lowest_recent_winner_tilt_model_id: leaderBy(profiles, (row) => row.metrics.recent_winner_tilt_score, "asc")?.model_id ?? null
  };
  const legacyProfiles = profiles.map((profile) => {
    const legacyProfile = { ...profile, archetype: profile.legacy_archetype };
    const traits = modelPatternTraits(legacyProfile, legacySummary);
    return {
      model_id: profile.model_id,
      label: profile.label,
      lifecycle_status: profile.lifecycle_status,
      archetype: profile.legacy_archetype,
      behavior_summary: deterministicModelPatternSummary(legacyProfile, traits),
      traits
    };
  });
  return {
    version: MODEL_BEHAVIOR_VERSION,
    method_version: MODEL_BEHAVIOR_METHOD_VERSION,
    generated_at: generatedAt,
    data_as_of: dataAsOf,
    methodology_href: "/models/patterns/#methodology",
    methodology: behaviorMethodologyDefinitions(),
    summary,
    profiles,
    pairwise_similarity: peer.pairwise,
    shadow_v1: {
      version: "model_behavior_v1",
      status: "shadow_comparison_only",
      summary: legacySummary,
      profiles: legacyProfiles,
      label_changes: profiles.map((profile) => ({
        model_id: profile.model_id,
        v1_label: profile.legacy_archetype?.label ?? null,
        v2_label: profile.archetype?.label ?? null,
        changed: profile.legacy_archetype?.label !== profile.archetype?.label
      }))
    },
    pattern_report: buildModelPatternReport({
      profiles,
      pairwise: peer.pairwise,
      summary,
      dataAsOf,
      generatedAt
    })
  };
}

function loadRound(row) {
  const roundPath = join(roundsRoot, row.name);
  const manifest = readYaml(join(roundPath, "manifest.yaml"), {});
  if (!manifest.round_id || manifest.publication_stream === "pilot") return null;
  const selectedRun = publicOfficialRuns(roundPath)[0];
  const resultsPath = selectedRun ? join(roundPath, "runs", selectedRun.run_id, "results", "leaderboard.csv") : "";
  const entryDate = String(manifest.entry_date ?? "");
  const exitDate = String(manifest.exit_date ?? "");
  const track = trackFromRound(manifest);
  const automationJob = readYaml(join(roundPath, "automation", "resolution_job.yaml"), {});
  const automationStatus = String(automationJob.status ?? "");
  const status =
    selectedRun || automationStatus === "cancelled"
      ? roundStatus({ hasResults: existsSync(resultsPath), exitDate, automationStatus })
      : "draft";
  const round = {
    round_id: String(manifest.round_id),
    title: String(manifest.title ?? manifest.round_id),
    description: String(manifest.description ?? "CapitalBench benchmark round."),
    track,
    status,
    decision_date: String(manifest.decision_date ?? ""),
    decision_deadline_utc: String(manifest.decision_deadline ?? ""),
    start_at: entryDate ? `${entryDate}T20:00:00Z` : null,
    end_at: exitDate ? `${exitDate}T20:00:00Z` : null,
    entry_date: entryDate,
    exit_date: exitDate,
    horizon: String(manifest.horizon ?? ""),
    horizon_days: horizonDays(entryDate, exitDate),
    methodology_version: selectedRun?.manifest.methodology_version ?? manifest.methodology_version ?? "",
    model_roster_version: String(manifest.model_roster_version ?? ""),
    model_roster_frozen_at_utc: String(manifest.model_roster_frozen_at_utc ?? ""),
    expected_model_ids: normalizeModelIds(Array.isArray(manifest.expected_model_ids) ? manifest.expected_model_ids : []),
    universe_version: inferUniverseVersion(roundPath, manifest.universe_version),
    submission_format: manifest.submission_format ?? "single_pick",
    official_run_id: selectedRun?.run_id ?? "",
    benchmark_option_id: "SP500",
    model_count: 0,
    proof: {
      round_page_url: `https://www.capitalbench.org/rounds/${manifest.round_id}/`,
      portfolio_file_url: null,
      hashes: readJson(join(roundPath, "hashes.json"), [])
    }
  };
  return { roundPath, round, selectedRun, recentWinnerContext: loadRecentWinnerContext(roundPath, track) };
}

function loadSubmissions({ roundPath, round, selectedRun, assetsById, recentWinnerContext }) {
  const parsedPath = join(roundPath, "runs", selectedRun.run_id, "submissions", "parsed");
  if (!existsSync(parsedPath)) return { portfolios: [], allocations: [] };
  const portfolios = [];
  const allocations = [];
  for (const filename of readdirSync(parsedPath).filter((item) => item.endsWith(".json")).sort()) {
    const payload = readJson(join(parsedPath, filename), {});
    if (!payload.model_id || !payload.provider) continue;
    const modelId = String(payload.model_id);
    const provider = String(payload.provider);
    const portfolioAllocations = decisionAllocations(payload);
    const candidateLedger = Array.isArray(payload.candidate_ledger) ? payload.candidate_ledger : [];
    const candidateForecastRanges = candidateLedger
      .map((candidate) => {
        const low = numberValue(candidate.forecast_low_pct);
        const high = numberValue(candidate.forecast_high_pct);
        return low === null || high === null ? null : high - low;
      })
      .filter((value) => typeof value === "number" && Number.isFinite(value));
    const recentWinner = recentWinnerPortfolioMetrics(portfolioAllocations, recentWinnerContext, assetsById);
    const portfolio = {
      round_id: round.round_id,
      run_id: selectedRun.run_id,
      model_id: modelId,
      provider,
      mode: String(payload.mode ?? selectedRun.manifest.mode ?? ""),
      run_type: String(payload.run_type ?? selectedRun.manifest.run_type ?? ""),
      track: round.track,
      status: round.status,
      entry_date: round.entry_date,
      exit_date: round.exit_date,
      submission_format: String(round.submission_format ?? (portfolioAllocations.length > 1 ? "portfolio" : "single_pick")),
      selected_option_id: primaryOptionId(payload),
      holding_count: portfolioAllocations.length || 1,
      confidence: numberValue(payload.confidence),
      candidate_count: candidateLedger.length || null,
      selected_candidate_count: candidateLedger.length
        ? candidateLedger.filter((candidate) => String(candidate.decision ?? "").toLowerCase() === "selected").length
        : null,
      candidate_includes_sp500: candidateLedger.length
        ? candidateLedger.some((candidate) => String(candidate.option_id ?? "") === "SP500")
        : null,
      average_candidate_forecast_range_pct: average(candidateForecastRanges),
      benchmark_expected_return_pct: numberValue(payload.benchmark_expected_return_pct),
      portfolio_expected_return_pct: numberValue(payload.portfolio_expected_return_pct),
      expected_alpha_vs_sp500_pct: numberValue(payload.expected_alpha_vs_sp500_pct),
      recent_winner_tilt_score: recentWinner.tilt_score,
      recent_winner_top_quintile_pct: recentWinner.top_quintile_allocation_pct,
      recent_winner_context_coverage_pct: recentWinner.context_coverage_pct,
      recent_winner_context_source: recentWinnerContext?.source ?? null,
      recent_winner_window_label: recentWinnerContext?.window_label ?? null,
      rationale_summary: String(payload.rationale_summary ?? payload.portfolio_rationale ?? ""),
      portfolio_rationale: String(payload.portfolio_rationale ?? ""),
      key_risk_count: Array.isArray(payload.key_risks) ? payload.key_risks.length : null,
      key_risks: Array.isArray(payload.key_risks) ? payload.key_risks.map(String) : [],
      parsed_file_path: `rounds/${round.round_id}/runs/${selectedRun.run_id}/submissions/parsed/${filename}`,
      allocations: portfolioAllocations.map((allocation, index) => {
        const asset = assetsById.get(allocation.option_id);
        return {
          option_id: allocation.option_id,
          label: asset?.label ?? allocation.option_id,
          ticker: asset?.ticker ?? "",
          category: asset?.category ?? "unknown",
          asset_class: asset?.asset_class ?? "unknown",
          allocation_pct: allocation.allocation_pct,
          allocation_bps: allocation.allocation_bps,
          allocation_rank: index + 1,
          rationale: allocation.rationale
        };
      })
    };
    portfolios.push(portfolio);
    for (const allocation of portfolio.allocations) {
      allocations.push({
        round_id: round.round_id,
        run_id: selectedRun.run_id,
        model_id: modelId,
        provider,
        track: round.track,
        status: round.status,
        entry_date: round.entry_date,
        exit_date: round.exit_date,
        option_id: allocation.option_id,
        label: allocation.label,
        ticker: allocation.ticker,
        category: allocation.category,
        asset_class: allocation.asset_class,
        allocation_pct: allocation.allocation_pct,
        allocation_bps: allocation.allocation_bps,
        allocation_rank: allocation.allocation_rank,
        rationale: allocation.rationale
      });
    }
  }
  return { portfolios, allocations };
}

function loadResults({ roundPath, round, selectedRun }) {
  const rows = parseCsv(readText(join(roundPath, "runs", selectedRun.run_id, "results", "leaderboard.csv")));
  const maxReturnPct = maxPossibleReturnPct(roundPath, selectedRun);
  return rows
    .map((row, index) => {
      const portfolioReturnPct = percentReturnValue(row.portfolio_return || row.selected_asset_return);
      return {
        round_id: row.round_id || round.round_id,
        run_id: selectedRun.run_id,
        track: round.track,
        model_id: row.model_id,
        provider: row.provider,
        rank: index + 1,
        selected_option_id: row.selected_option_id || "",
        submission_format: row.submission_format || "",
        holding_count: numberValue(row.holding_count),
        portfolio_return_pct: portfolioReturnPct,
        selected_asset_return_pct: percentReturnValue(row.selected_asset_return),
        benchmark_return_pct: percentReturnValue(row.sp500_return),
        alpha_pp: percentReturnValue(row.alpha_vs_sp500),
        max_possible_return_pct: maxReturnPct,
        capitalbench_score: capitalBenchScore(portfolioReturnPct, maxReturnPct),
        regret_vs_best_option_pct: percentReturnValue(row.regret_vs_best_option),
        rank_among_options: numberValue(row.rank_among_options),
        confidence: numberValue(row.confidence)
      };
    })
    .filter((row) => row.model_id && row.provider);
}

function loadReturns({ roundPath, round, selectedRun }) {
  return parseCsv(readText(join(roundPath, "runs", selectedRun.run_id, "results", "returns.csv")))
    .map((row) => ({
      round_id: round.round_id,
      run_id: selectedRun.run_id,
      track: round.track,
      option_id: row.option_id,
      label: row.label || row.option_id,
      ticker: row.asset_symbol || "",
      entry_price: numberValue(row.entry_price),
      exit_price: numberValue(row.exit_price),
      entry_price_source: row.entry_price_source || "",
      exit_price_source: row.exit_price_source || "",
      return_pct: percentReturnValue(row.return),
      rank: numberValue(row.rank),
      is_benchmark: isBenchmarkOption(row.option_id, boolValue(row.is_benchmark)),
      is_cash: boolValue(row.is_cash)
    }))
    .filter((row) => row.option_id);
}

function loadInterimPerformance({ roundPath, round, selectedRun }) {
  return parseCsv(readText(join(roundPath, "runs", selectedRun.run_id, "results", "weekly_performance.csv")))
    .map((row) => {
      const modelReturnPct = percentReturnValue(row.model_return);
      const sp500ReturnPct = percentReturnValue(row.sp500_return);
      const alphaPp = percentReturnValue(row.alpha_vs_sp500);
      return {
        round_id: row.round_id || round.round_id,
        run_id: row.run_id || selectedRun.run_id,
        track: round.track,
        status: round.status,
        entry_date: round.entry_date,
        exit_date: round.exit_date,
        model_id: row.model_id,
        provider: row.provider,
        target_date: row.target_date || "",
        price_date: row.price_date || row.target_date || "",
        days_elapsed: numberValue(row.days_elapsed),
        run_type: row.run_type || "",
        submission_format: row.submission_format || "",
        selected_option_id: row.selected_option_id || "",
        holding_count: numberValue(row.holding_count),
        model_return_pct: modelReturnPct,
        sp500_return_pct: sp500ReturnPct,
        alpha_pp: alphaPp,
        price_status: row.price_status || "",
        published: boolValue(row.published)
      };
    })
    .filter(
      (row) =>
        row.model_id &&
        row.provider &&
        row.target_date &&
        typeof row.model_return_pct === "number" &&
        typeof row.sp500_return_pct === "number" &&
        typeof row.alpha_pp === "number"
    );
}

function buildModelStyles(models, allocations, assetsById) {
  const styles = [];
  for (const model of models) {
    const rows = allocations.filter((row) => row.model_id === model.model_id);
    const portfolioKeys = new Set(rows.map((row) => `${row.round_id}:${row.run_id}:${row.model_id}`));
    const rowsByPortfolio = new Map();
    let highRiskPct = 0;
    let defensivePct = 0;
    let techPct = 0;
    let cashPct = 0;
    let equityPct = 0;
    let weightedRisk = 0;
    let totalPct = 0;
    const categoryPct = new Map();
    for (const row of rows) {
      const asset = assetsById.get(row.option_id);
      const portfolioKey = `${row.round_id}:${row.run_id}:${row.model_id}`;
      rowsByPortfolio.set(portfolioKey, [...(rowsByPortfolio.get(portfolioKey) ?? []), row]);
      const score = riskScore(row.option_id);
      weightedRisk += row.allocation_pct * score;
      totalPct += row.allocation_pct;
      if (score >= 4) highRiskPct += row.allocation_pct;
      if (isDefensive(row.option_id)) defensivePct += row.allocation_pct;
      if (isTechnology(row.option_id)) techPct += row.allocation_pct;
      if (asset?.is_cash) cashPct += row.allocation_pct;
      if (String(asset?.asset_class ?? "").toLowerCase() === "equity") equityPct += row.allocation_pct;
      const category = asset?.category ?? row.category ?? "unknown";
      categoryPct.set(category, (categoryPct.get(category) ?? 0) + row.allocation_pct);
    }
    const score = totalPct > 0 ? weightedRisk / totalPct : null;
    const sampleRoundCount = new Set(rows.map((row) => row.round_id)).size;
    const divisor = portfolioKeys.size || 1;
    styles.push({
      model_id: model.model_id,
      risk_appetite_score: score,
      risk_appetite_label: riskLabel(score),
      cash_allocation_pct: cashPct / divisor,
      equity_allocation_pct: equityPct / divisor,
      thematic_allocation_pct: techPct / divisor,
      high_risk_pct: highRiskPct / divisor,
      defensive_pct: defensivePct / divisor,
      tech_pct: techPct / divisor,
      top_category:
        Array.from(categoryPct.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null,
      sample_round_count: sampleRoundCount,
      portfolio_count: portfolioKeys.size
    });
  }
  return styles;
}

function buildReadModel() {
  if (!existsSync(roundsRoot)) throw new Error(`Rounds directory not found: ${roundsRoot}`);
  const roundRows = readdirSync(roundsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name.startsWith("CB-"))
    .map(loadRound)
    .filter(Boolean)
    .sort((a, b) => b.round.decision_deadline_utc.localeCompare(a.round.decision_deadline_utc));

  const latestRoundWithOptions = roundRows.find((item) => existsSync(join(item.roundPath, "options.yaml")));
  const currentOptionIds = new Set(loadOptions(latestRoundWithOptions?.roundPath ?? "", null, latestRoundWithOptions?.round.round_id ?? "").map((option) => option.option_id));
  const assetsById = new Map();
  for (const item of [...roundRows].reverse()) {
    for (const asset of loadOptions(item.roundPath, currentOptionIds, item.round.round_id)) {
      const existing = assetsById.get(asset.option_id);
      assetsById.set(asset.option_id, {
        ...existing,
        ...asset,
        first_seen_round_id: existing?.first_seen_round_id ?? item.round.round_id,
        latest_round_id: item.round.round_id,
        in_current_universe: currentOptionIds.has(asset.option_id)
      });
    }
  }

  const rounds = [];
  const portfolios = [];
  const allocations = [];
  const results = [];
  const returns = [];
  const interimPerformance = [];
  const proof = [];

  for (const item of roundRows) {
    const loaded = item.selectedRun ? loadSubmissions({ ...item, assetsById }) : { portfolios: [], allocations: [] };
    item.round.model_count = new Set(loaded.portfolios.map((portfolio) => portfolio.model_id)).size;
    rounds.push(item.round);
    portfolios.push(...loaded.portfolios);
    allocations.push(...loaded.allocations);
    if (!item.selectedRun) {
      proof.push({
        round_id: item.round.round_id,
        run_id: "",
        hashes: item.round.proof.hashes,
        round_page_url: item.round.proof.round_page_url
      });
      continue;
    }
    results.push(...loadResults(item));
    returns.push(...loadReturns(item));
    interimPerformance.push(...loadInterimPerformance(item));
    proof.push({
      round_id: item.round.round_id,
      run_id: item.selectedRun.run_id,
      hashes: item.round.proof.hashes,
      round_page_url: item.round.proof.round_page_url
    });
  }

  const modelMap = new Map();
  for (const portfolio of portfolios) {
    const existing = modelMap.get(portfolio.model_id);
    const modelRounds = portfolios.filter((row) => row.model_id === portfolio.model_id);
    const config = productionModelConfigById.get(portfolio.model_id) ?? {};
    const retiredAtUtc = config.retired_at_utc ? String(config.retired_at_utc) : null;
    const isRetired = Boolean(retiredAtUtc && Date.parse(retiredAtUtc) <= Date.now());
    modelMap.set(portfolio.model_id, {
      model_id: portfolio.model_id,
      label: modelLabel(portfolio.model_id),
      provider: portfolio.provider,
      provider_label: PROVIDER_LABELS[portfolio.provider] ?? portfolio.provider,
      logo_src: PROVIDER_LOGOS[portfolio.provider],
      active: modelRounds.some((row) => row.status === "active"),
      lifecycle_status: isRetired ? "retired" : "active",
      retired_at_utc: retiredAtUtc,
      retirement_reason: config.retirement_reason ? String(config.retirement_reason) : null,
      successor_model_id: config.successor_model_id ? String(config.successor_model_id) : null,
      first_round_id:
        existing?.first_round_id ??
        [...modelRounds].sort((a, b) => a.round_id.localeCompare(b.round_id))[0]?.round_id ??
        portfolio.round_id,
      latest_round_id:
        [...modelRounds].sort((a, b) => b.round_id.localeCompare(a.round_id))[0]?.round_id ??
        portfolio.round_id
    });
  }
  const models = Array.from(modelMap.values()).sort((a, b) => a.provider_label.localeCompare(b.provider_label) || a.label.localeCompare(b.label));
  const assets = Array.from(assetsById.values())
    .map((asset) => {
      const definition = assetRiskDefinition(asset.option_id);
      return {
        ...asset,
        risk_score_1_5: Number(definition.risk_score_1_5),
        risk_on_loading: Number(definition.risk_on_loading),
        risk_regime_group: definition.regime_group,
        defensive: Boolean(definition.defensive),
        technology: Boolean(definition.technology)
      };
    })
    .sort((a, b) => Number(a.sort_order ?? 9999) - Number(b.sort_order ?? 9999) || a.label.localeCompare(b.label));
  const modelStyles = buildModelStyles(models, allocations, assetsById);
  const modelBehavior = buildModelBehavior({ models, rounds, portfolios, results, assetsById });
  const riskAppetite = buildRiskAppetiteSnapshot({
    rounds,
    portfolios,
    assets,
    definitions: assetRiskDefinitions,
    version: String(assetRiskModel.version ?? "")
  });

  const generatedAt = new Date().toISOString();
  const benchmarkSetDefinitions = buildBenchmarkSetDefinitions({ rounds, portfolios });
  const readModel = {
    generated_at: generatedAt,
    api_version: "v1",
    source: "capitalbench_local_rounds",
    current_universe_round_id: latestRoundWithOptions?.round.round_id ?? null,
    benchmark_set_policy: {
      version: String(benchmarkSetConfig.version ?? "benchmark_sets_v2"),
      qualification_thresholds: {
        weekly: Number(benchmarkSetConfig.qualification_thresholds?.weekly ?? 6),
        monthly: Number(benchmarkSetConfig.qualification_thresholds?.monthly ?? 3)
      }
    },
    benchmark_set_definitions: benchmarkSetDefinitions,
    rounds,
    models,
    assets,
    portfolios,
    allocations,
    results,
    returns,
    interim_performance: interimPerformance,
    model_styles: modelStyles,
    model_behavior: modelBehavior,
    risk_appetite: riskAppetite,
    insights: loadLatestInsights(),
    market_environment: loadMarketEnvironment(),
    proof
  };
  return {
    ...readModel,
    benchmark_evidence: buildBenchmarkEvidence(readModel)
  };
}

const readModel = buildReadModel();
mkdirSync(join(process.cwd(), "src", "generated"), { recursive: true });
// Keep the literal for Astro type inference and avoid bundling a large object literal in Pages Functions.
writeFileSync(
  join(process.cwd(), "src", "generated", "workerReadModel.js"),
  `export default JSON.parse(${JSON.stringify(JSON.stringify(readModel))});\n`
);
writeFileSync(
  outputPath,
  `// Generated by scripts/generate-api-read-model.mjs. Do not edit by hand.\nexport const apiReadModel = ${JSON.stringify(readModel)};\nexport default apiReadModel;\n`
);

console.log(
  JSON.stringify({
    ok: true,
    outputPath,
    rounds: readModel.rounds.length,
    models: readModel.models.length,
    assets: readModel.assets.length,
    allocations: readModel.allocations.length,
    results: readModel.results.length
  })
);
