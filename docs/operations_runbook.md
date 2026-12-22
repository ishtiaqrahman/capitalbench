# CapitalBench Operations Runbook

This runbook covers the production path after a manually executed provider run.
It intentionally excludes provider keys, Supabase service keys, Cloudflare API
tokens, and raw provider responses.

## Production Systems

- Public site: `https://www.capitalbench.org/`
- GitHub repo: `ishtiaqrahman/capitalbench`
- Cloudflare Pages project: `capitalbench-web`
- Supabase project: dedicated CapitalBench production project
- Scheduled resolver: GitHub Actions workflow `CapitalBench Resolver`
- Scheduled interim refresh: GitHub Actions workflow `Interim Performance Refresh`
- Production health check: GitHub Actions workflow `Site Health`

## New Round Checklist

1. Create and freeze the round inputs.

   ```bash
   capitalbench init-round --round-id <round_id> --submission-format portfolio --horizon "one week|one month"
   capitalbench import-research --round rounds/<round_id> ...
   capitalbench fetch-universe-decision-context --round rounds/<round_id> ...
   capitalbench hash-round --round rounds/<round_id>
   ```

2. Run provider calls manually.

   ```bash
   capitalbench run-round \
     --round rounds/<round_id> \
     --models configs/models.v2.yaml \
     --run-id official-<yyyymmdd> \
     --run-type official \
     --allow-real-api-calls
   ```

   `configs/models.v2.yaml` is the production model registry. Each new
   Portfolio V3 round freezes the active model IDs in its own manifest. The
   runner rejects an official call before provider invocation if that exact
   frozen roster is incomplete or has unexpected models, and `accept-run`
   repeats the check before publication. The four-model experiment roster must
   never be used for a production portfolio round.

   Effective 2026-12-22T03:02:18Z (December 21 in Toronto), Claude Opus 5.6
   (`claude-opus-5-6`) replaces Opus 5.5 for new rounds only. Preserve frozen
   rosters and start a new comparison origin on first acceptance.

   For the December 14, 2026 round pair, the six-model roster was
   Claude Opus 5.5, Claude Fable 5.2, GPT-6.3 Astra, Gemini 4 Carbon,
   Gemini 4 Neon, and Grok 4.7. Fable 5.1, GPT-6 Astra, Gemini 4 Argon,
   Grok 4.5, and Grok 4.6 retire from new rounds on that date.

   Claude Opus 4.7 is retired from new rounds effective July 21, 2026. It
   remains in the registry and in historical data. Do not remove it from old
   manifests or results. Anthropic credentials are still required while Claude
   Opus 4.8, Claude Opus 5, Claude Fable 5, or Claude Fable 5.1 remains in the active frozen
   roster. Claude Opus 5 is forward-only beginning with the July 24, 2026
   weekly and monthly rounds and must not be backfilled.

   Claude Opus 5 is retired from new rounds effective `2026-09-23T04:52:20Z`
   (September 23, 2026 America/Toronto). Claude Opus 5.5 is its forward-only
   successor, using Anthropic API model ID `claude-opus-5-5`; do not rewrite or
   backfill older frozen rosters. Keep Opus 5's registry entry and every
   historical submission, result, profile, and comparison set.

   Claude Opus 4.8 is retired from new rounds effective August 19, 2026. Keep
   its registry entry and every historical submission, result, profile, and
   comparison set. Do not remove it from an already frozen roster or backfill
   its retirement into older rounds.

   Claude Fable 5 is retired from new rounds effective September 3, 2026 in
   America/Toronto and is retained for historical and retrospective use. Claude
   Fable 5.1 is its forward-only successor beginning with the September 3
   weekly and monthly rounds, using Anthropic API model ID
   `claude-fable-5-1`. Do not rewrite or backfill older frozen rosters.

3. Validate the run.

   Grok 4.3 is permanently retired from future rounds by operator direction
   effective `2026-10-18T02:19:42Z` (October 17 in America/Toronto), with no
   designated successor. Keep its enabled registry entry for frozen historical
   rosters and research. Newly initialized rounds exclude it; never remove it
   from already frozen rounds or rewrite results or comparison sets.

   Gemini 3.1 Pro is retired forward-only effective `2026-10-14T20:38:28Z`.
   Its successor is Gemini 4 Argon (`google-gemini-4-argon`, API model
   `gemini-4-argon`) with low thinking and no temperature parameter. Keep
   the benchmark's 6,000-token/180-second limits, tools disabled, and no
   continuation calls. Do not rewrite existing frozen rosters or backfill
   Argon; its first accepted roster starts a new comparison origin.

   GPT-5.6 SOL is retired from new rounds effective `2026-09-05T02:40:00Z`
   (September 4, 2026 in America/Toronto). Its forward-only successor is
   GPT-6 Astra, API model `gpt-6-astra`, using `reasoning_effort: low` and
   omitting temperature. Preserve SOL's historical artifacts and frozen
   rosters. Astra first participates in the September 4 weekly and monthly
   rounds and starts a new comparison origin in each track.

   ```bash
   capitalbench validate-submissions \
     --round rounds/<round_id> \
     --run-id official-<yyyymmdd>

   capitalbench list-runs --round rounds/<round_id>
   ```

4. Accept only one official valid run.

   ```bash
   capitalbench accept-run \
     --round rounds/<round_id> \
     --run-id official-<yyyymmdd>
   ```

   Acceptance must pass the gate: official run type, not mock, official-score
   eligible, zero invalid submissions, valid submission count matching enabled
   model count, matching round hashes, and required round files present.

5. Confirm the automation job exists.

   ```bash
   capitalbench automation-status --rounds-dir rounds
   ```

6. Commit and push accepted round metadata if the acceptance command changed
   tracked files.

   ```bash
   python scripts/public_repo_audit.py
   git status --short
   git add rounds/<round_id>
   git commit -m "Accept <round_id> official run"
   git push
   ```

## Resolution Path

The scheduled GitHub resolver runs every 30 minutes and processes one job per
workflow invocation so a failed round cannot prevent another round's completed
artifacts from being committed. When a job is due, it:

1. Claims the due automation job.
2. Fetches exit prices.
3. Scores the accepted official run.
4. Publishes the round report.
5. Updates latest and cumulative leaderboards.
6. Syncs public rows to Supabase.
7. Commits generated artifacts.
8. Builds and deploys `apps/web` to Cloudflare Pages.

Check status:

```bash
gh run list --repo ishtiaqrahman/capitalbench --workflow "CapitalBench Resolver" --limit 5
gh run view <run_id> --repo ishtiaqrahman/capitalbench --log
```

## Interim Weekly And Monthly Charts

The scheduled interim refresh runs after U.S. market close on market weekdays.
It fetches or reuses one full-universe daily price snapshot, updates every
active weekly or monthly round whose timeline includes that close date, syncs public rows
to Supabase when credentials are configured, commits changed artifacts, and
deploys the website only when generated files changed.

Manual reuse-only refresh:

```bash
capitalbench update-interim-performance \
  --rounds-dir rounds \
  --snapshot-date YYYY-MM-DD \
  --track all \
  --skip-fetch
```

Manual fetch-and-refresh:

```bash
capitalbench update-interim-performance \
  --rounds-dir rounds \
  --snapshot-date YYYY-MM-DD \
  --track all
```

The command reuses full-universe `entry_prices.csv` and `exit_prices.csv`
packages from other rounds as eligible snapshots. That keeps free-tier Tiingo
usage low: one new daily full-universe pull can update all active weekly and
monthly charts.

When a daily snapshot matches a newly accepted round's entry date, the command
also promotes that same full-universe package to `prices/entry_prices.csv` and
publishes the day-zero baseline. If Tiingo is unavailable or its key is absent,
the snapshot fetch automatically falls back to Yahoo adjusted-close data.

## Insights Refresh

Insights refresh inside the benchmark data-update workflows instead of running
as a separate clock-driven publisher.

Refresh points:

- `CapitalBench Resolver`, after any due official rounds are settled.
- `Interim Performance Refresh`, after live mark-to-market data is refreshed.

Both jobs share the `capitalbench-public-data-writer` lock. They build the input
in runner temp storage, compare data and build fingerprints with the atomic
latest pointer, generate deterministic insights with `--llm off`, validate the
immutable archive and current mirrors, then commit and deploy changed data.

Model behavior profiles are generated by the normal website read-model build,
not by the LLM. The `model_behavior` dataset updates whenever
`apps/web/scripts/generate-api-read-model.mjs` runs. The insights workflow may
publish narrative model-behavior insights from those same official portfolio
facts, but deterministic calculations remain the source of truth.

The model behavior pattern report at `/models/patterns` is generated from
`model_behavior.pattern_report`. It is rebuilt with the same read model and
contains a versioned NVIDIA prompt packet for optional wording assistance. The
LLM may rewrite summaries only from supplied metric keys, traits, top assets,
and sample caveats. If the LLM is unavailable or fails validation, the
deterministic summaries remain publishable.

Manual refresh:

```bash
capitalbench build-insights-input \
  --rounds-dir rounds \
  --output /tmp/capitalbench-insights-input.json \
  --run-date YYYY-MM-DD
capitalbench generate-insights \
  --input /tmp/capitalbench-insights-input.json \
  --output insights \
  --llm off
capitalbench validate-insights --insights-dir insights
```

Use `--force` on `generate-insights` only when you intentionally want to
republish insights for unchanged benchmark data, such as after an insight copy
or prompt-policy fix.

Use `--llm auto` or `--llm required` only for an intentional editorial rewrite
run; scheduled publication is deterministic.

## Manual Recovery

Retry a job. When Supabase credentials are configured, this updates both the
tracked local job file and the cloud queue row:

```bash
capitalbench automation-retry --round rounds/<round_id>
```

Resolve one accepted round immediately:

```bash
capitalbench automation-resolve \
  --rounds-dir rounds \
  --round-id <round_id> \
  --run-id <run_id>
```

Cancel a job only when replacing it with a corrected acceptance. When Supabase
credentials are configured, cancellation updates both local and cloud state:

```bash
capitalbench automation-cancel --round rounds/<round_id>
```

## Website Deployment

Normal production deployment is automatic on pushes to `main` that touch
`apps/web/**` or the web deploy workflow. Manual deployment:

```bash
gh workflow run deploy-web.yml --repo ishtiaqrahman/capitalbench
gh run list --repo ishtiaqrahman/capitalbench --workflow "Deploy Web" --limit 5
```

Required GitHub secrets:

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`
- `PUBLIC_SUPABASE_URL`
- `PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `TIINGO_API_KEY`

Never commit these values.

## Health Checks

The `Site Health` workflow checks the canonical hostname, apex redirect,
`robots.txt`, and `sitemap.xml` every 30 minutes.

Manual check:

```bash
gh workflow run site-health.yml --repo ishtiaqrahman/capitalbench
curl -I https://www.capitalbench.org/
curl -I https://capitalbench.org/
```

Expected:

- `https://www.capitalbench.org/` returns `200`
- `https://capitalbench.org/` returns `301` to `https://www.capitalbench.org/`

## Search Console

After launch, add `https://www.capitalbench.org/` in Google Search Console and
submit:

```text
https://www.capitalbench.org/sitemap.xml
```

## Token Rotation

If a Cloudflare token is exposed or suspected exposed:

1. Create a replacement token in Cloudflare with account-level Cloudflare Pages
   edit access for the CapitalBench account.
2. Replace the GitHub secret.

   ```bash
   gh secret set CLOUDFLARE_API_TOKEN --repo ishtiaqrahman/capitalbench
   ```

3. Revoke the old token in Cloudflare.
4. Run `Deploy Web` manually and verify production.
