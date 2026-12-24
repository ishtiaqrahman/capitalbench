# December 24, 2026 round publication

Both Portfolio V3 rounds use the December 23 close for trailing prices and research available by December 24 at 07:26:10 UTC. All 69 securities passed fresh Tiingo validation. The [source ledger](../rounds/CB-2026-12-24-1W/research/market_fact_report.md) distinguishes index levels, trading activity and the missing advance/decline count. The [weekly](../rounds/CB-2026-12-24-1W/research/final_briefing.md) and [monthly](../rounds/CB-2026-12-24-1M/research/final_briefing.md) briefings cover releases within their respective horizons.

The [NYSE calendar](https://www.nyse.com/markets/hours-calendars) sets a 1 p.m. Eastern close on December 24. Both portfolios enter at that close. Weekly positions exit December 31. January 24 falls on Sunday, so the monthly exit is Monday, January 25, 2027. Entry and exit prices are pending at publication.

Five participants submitted valid first decisions in each round. Gemini 4 Neon reached its 6,000-token combined reasoning and output limit in both calls and omitted the required dispersion_state field. The format retries increased only Neon's ceiling to 10,000 tokens, giving it more generation capacity than the other participants. The frozen inputs, schema, low reasoning setting and 180-second timeout stayed unchanged.

Both retries passed. The accepted runs preserve the first valid decision per model and identify every source in assembly_provenance.json. Source runs remain ineligible. Independent calculations from the raw rankings and probabilities matched all twelve allocations. Both jobs are scheduled for 23:30 UTC on the respective exit dates.
