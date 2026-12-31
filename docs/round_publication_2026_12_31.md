# December 31, 2026 round publication

The [weekly](../rounds/CB-2026-12-31-1W/research/final_briefing.md) and [monthly](../rounds/CB-2026-12-31-1M/research/final_briefing.md) reports incorporate the December 31 unemployment insurance release and December 30 FOMC minutes. The [source ledger](../rounds/CB-2026-12-31-1M/research/market_fact_report.md) records publication lags, unavailable directional breadth and the earlier BLS schedule review.

These are intraday decisions. The research cutoff was 20:34:54 UTC on December 31 and the decision deadline was 20:55 UTC, five minutes before the entry close. Prior rounds generally used a premarket deadline. The December 31 closing prices were unknown when decisions were made. The weekly exit is January 7, 2027. January 31 falls on Sunday, so the monthly exit is February 1.

The option file matches the December 24 Tiingo validation. Tiingo supplied 50 histories before its hourly limit was reached. CapitalBench used its Yahoo Finance fallback for the other 19. All 69 securities have 296 sessions through December 30. The two horizons share observations and use separate risk and return windows.

All six weekly responses passed on the first attempt. Five monthly responses passed initially. Gemini 4 Neon used 2,519 reasoning tokens and 3,481 output tokens before its monthly response was truncated. The required dispersion_state field was missing. Only Neon received an increased allowance of 10,000 combined tokens for a single monthly format retry. The input, schema, low reasoning setting and timeout stayed fixed. Its first valid response joined the other five in the accepted monthly run. The original monthly run and retry remain ineligible separately.

All twelve response hashes and independently reconstructed portfolios matched. Both runs were accepted before the deadline. Scoring is scheduled for 23:30 UTC on each exit date.
