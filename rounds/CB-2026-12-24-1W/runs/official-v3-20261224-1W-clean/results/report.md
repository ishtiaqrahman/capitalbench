# CapitalBench Report: CB-2026-12-24-1W / official-v3-20261224-1W-clean

## Official Public Leaderboard

This is the official CapitalBench score for this run.



## Round Summary

- Run ID: official-v3-20261224-1W-clean
- Run type: official
- Replicates: 1
- Mock: no
- Title: CapitalBench CB-2026-12-24-1W
- Description: One-week market allocation evaluation round.
- Decision date: 2026-12-24
- Decision deadline: 2026-12-24T14:25:00Z
- Horizon: one week
- Entry date: 2026-12-24
- Exit date: 2026-12-31
- Entry rule: Use the official entry prices supplied in prices/entry_prices.csv.
- Exit rule: Use the official exit prices supplied in prices/exit_prices.csv.
- Options: 70

## Model Decisions

| model_id | provider | submission_format | selected_option_id | holding_count | confidence | rationale_summary | key_risks |
| --- | --- | --- | --- | --- | --- | --- | --- |
| google-gemini-4-neon | google | portfolio | INDIA | 3 | 0.5833 | SPY rallied 5.84% over the past five sessions on narrow mega-cap leadership (RSP lagged by 2.05%), creating high cross-sectional active dispersion (3.06%) ahead of a holiday-shortened week. With Q3 GDP at 4.3%, sticky y/y PCE at 3.8%, a 5.02% 10-year Treasury yield, and December 8-9 Fed hike minutes due December 30, quality pullbacks and rate-resilient assets offer better 1-week reversal asymmetry than chasing extended equities. | Continued year-end mega-cap US equity melt-up in thin holiday liquidity causing SPY to outperform defensive and non-US holdings.; Unexpectedly dovish language in the December 30 Fed minutes weakening US_DOLLAR and sparking a sharp rally in long duration and high-beta tech.; Idiosyncratic clinical or financing news driving elevated volatility in BIOTECH (32.19% 21s vol).; Year-end tax-loss selling or rebalancing flows amplifying short-term price dislocations across low-liquidity sessions. |
| anthropic-claude-fable-5-2 | anthropic | portfolio | SP500 | 2 | 0.55 | SPY rallied 5.84% over the last 5 sessions, leaving low-beta assets with large negative active returns that mostly reflect the SPY surge rather than asset-specific shocks. Macro is hawkish: Fed hiked to 4.00-4.25%, 10-year yield 5.02%, core PCE 3.4% y/y, GDP 4.3%, with Fed minutes due December 30. After a sharp rally, a thin holiday week gives modest odds of SPY consolidation, but there is little strong evidence of edge versus SPY. | Year-end rally continues, with SPY outpacing low-beta India; Fed minutes on December 30 read hawkish, hitting rate-sensitive and emerging-market assets; Thin holiday liquidity amplifies idiosyncratic moves; Dollar strength or foreign outflows weigh on Indian equities |
| xai-grok-4-7 | xai | portfolio | SP500 | 1 | 0.5 | A short holiday week follows a broad equity advance: SPY is up 5.84% over five sessions, 81% of assets are positive, and VIX is 17.35. Strong Q3 GDP, firm spending, and 3.8% PCE inflation sit with a Dec 9 hike and a 5.02% ten-year yield, so duration and precious-metals lags look rate-driven rather than a clean cross-asset reversal. The only scheduled catalyst inside the window is Dec 30 FOMC minutes. | Dec 30 FOMC minutes can reprice the 5.02% ten-year and reverse both duration weakness and equity leadership; Half-day Dec 24 and the Dec 25 close compress the window and can distort closes; SPY's 5.84% five-session gain can mean-revert even with calm 17.35 VIX; Metals, silver, cybersecurity, and ethereum volatility can gap through a four-session week; Sticky 3.8% PCE and solid claims can extend the higher-for-longer rate pressure |
| google-gemini-4-carbon | google | portfolio | BIOTECH | 3 | 0.575 | SPY surged 5.84% over 5 sessions following strong Q3 real GDP growth of 4.3% and steady 181,000 initial claims, creating broad relative underperformance in high-quality, low-beta, and strong prior-trend assets despite a 5.02% 10-year Treasury yield and 3.8% YoY PCE inflation. In the holiday-shortened Dec 24-31 window featuring Dec 30 FOMC minutes, mean reversion of oversold quality trends and equity pullbacks outweighs chasing extended beta. | December 30 FOMC minutes from the Dec 8-9 rate-hike meeting could reinforce hawkish rate expectations above 5.02% on the 10-year yield, pressuring BIOTECH valuation multiples.; Continued narrow US mega-cap momentum into year-end window dressing could cause SPY to outperform diversified international equities like INDIA.; Thin holiday liquidity around the Dec 24 early close and Dec 25 market closure could amplify idiosyncratic volatility and tracking error against SPY. |
| openai-gpt-6-3-astra | openai | portfolio | BIOTECH | 3 | 0.56 | Five-session active dispersion of 3.06% and SPY's 5.84% rebound, versus 3.79% for equal weight, favor selective relative reversals rather than indiscriminate buying of laggards. Strong growth and employment support equities, but elevated yields and December 30 Fed minutes constrain speculative continuation. Much of the defensive assets' relative weakness reflects benchmark strength rather than genuine overselling. | Hawkish December 30 Fed minutes could lift yields further, impairing biotech financing conditions and pressuring emerging-market currencies.; Continued US large-cap leadership could extend India's relative weakness despite its favorable quality metrics.; Holiday-thinned trading and year-end rebalancing could amplify price moves or delay mean reversion beyond December 31.; Biotech's 32.19% volatility leaves substantial downside if the recent pullback represents a sustained sector rotation. |
| anthropic-claude-opus-5-6 | anthropic | portfolio | SP500 | 2 | 0.55 | SPY rebounded 5.84% in five sessions, so most large negative active returns reflect the benchmark's surge rather than outright selloffs. Growth is strong, but core PCE at 3.4%, a recent Fed hike and a 5.02% ten-year yield limit the case for duration and metals reversals. The holding window has only four sessions after entry, is thin, and includes Fed minutes, so evidence of an edge over SPY is modest. | Biotech is volatile and may keep lagging or suffer adverse clinical or financing news; Fed minutes on December 30 could lift yields and hurt rate-sensitive risk assets; Thin holiday liquidity and year-end rebalancing or tax-loss selling could distort relative returns; SPY's sharp rebound could continue under large-cap leadership, leaving pullback candidates behind |

## Realized Returns

| option_id | label | entry_price | exit_price | return | rank |
| --- | --- | --- | --- | --- | --- |
| COPPER | Copper | 32.75 | 35.84000015258789 | 0.09435114969734015 | 1 |
| CYBERSECURITY | Cybersecurity | 119.2 | 122.77 | 0.029949664429530065 | 2 |
| US_DOLLAR | US Dollar | 29.68000030517578 | 30.1200008392334 | 0.014824815685088977 | 3 |
| ENERGY | Energy Sector | 62.08 | 62.74 | 0.010631443298969145 | 4 |
| ETHEREUM_ETF | Ethereum ETF | 35.560001373291016 | 35.849998474121094 | 0.008155148752269081 | 5 |
| MUNICIPAL_BONDS | Municipal Bonds | 101.76000213623047 | 102.12000274658203 | 0.003537741772741132 | 6 |
| OIL | Crude Oil | 136.02000427246094 | 136.25 | 0.0016908963410879885 | 7 |
| SHORT_TREASURY | Short-Term Treasury Bills | 91.32 | 91.41 | 0.000985545335085547 | 8 |
| CASH | Cash / Do Not Invest | 1.0 | 1.0 | 0.0 | 9 |
| SOFTWARE | Software | 104.87 | 104.72 | -0.0014303423285974004 | 10 |
| TAIWAN | Taiwan Equities | 75.44999694824219 | 75.22000122070312 | -0.003048319905126551 | 11 |
| BROAD_COMMODITIES | Broad Commodities | 10.75 | 10.7 | -0.0046511627906977715 | 12 |
| JAPAN | Japan Equities | 89.87 | 89.45 | -0.00467341715811731 | 13 |
| CHINA | China Equities | 47.6 | 47.33 | -0.005672268907563116 | 14 |
| TIPS | Treasury Inflation-Protected Securities | 104.12 | 103.46 | -0.0063388398002306445 | 15 |
| YEN | Japanese Yen | 56.59000015258789 | 56.209999084472656 | -0.006714986165234249 | 16 |
| SILVER | Silver | 38.29999923706055 | 38.029998779296875 | -0.007049620447574512 | 17 |
| INTERNATIONAL_BONDS | International Aggregate Bonds | 46.959999084472656 | 46.61000061035156 | -0.007453119270541486 | 18 |
| BITCOIN_ETF | Bitcoin ETF | 28.100000381469727 | 27.860000610351562 | -0.008540917005696147 | 19 |
| DIVIDEND | US Dividend Equities | 34.82 | 34.52 | -0.00861573808156224 | 20 |
| EMERGING_MARKETS | Emerging Markets | 52.53 | 52.07 | -0.008756900818579827 | 21 |
| AGGREGATE_BONDS | US Aggregate Bond Market | 95.39 | 94.44 | -0.009959115211238156 | 22 |
| HEALTHCARE | Healthcare Sector | 181.48 | 179.66 | -0.01002865329512892 | 23 |
| HIGH_YIELD_CREDIT | High Yield Corporate Bonds | 76.37 | 75.58 | -0.010344376063899485 | 24 |
| MEXICO | Mexico Equities | 71.22000122070312 | 70.41000366210938 | -0.01137317529781634 | 25 |
| INTERMEDIATE_TREASURY | Intermediate-Term US Treasury Bonds | 90.73 | 89.62 | -0.01223410117932322 | 26 |
| CONSUMER_STAPLES | Consumer Staples Sector | 89.01 | 87.88 | -0.012695202786203952 | 27 |
| MOMENTUM | US Momentum Equities | 67.46 | 66.59 | -0.01289653127779411 | 28 |
| BRAZIL | Brazil Equities | 30.31999969482422 | 29.90999984741211 | -0.013522422544156476 | 29 |
| UNITED_KINGDOM | United Kingdom Equities | 46.53 | 45.9 | -0.013539651837524258 | 30 |
| MORTGAGE_BACKED_BONDS | Agency Mortgage-Backed Bonds | 90.8499984741211 | 89.61000061035156 | -0.013648848482069598 | 31 |
| AGRICULTURE | Agriculture Commodities | 25.790000915527344 | 25.43000030517578 | -0.013958921968661775 | 32 |
| INVESTMENT_GRADE_CREDIT | Investment Grade Corporate Bonds | 103.04 | 101.57 | -0.014266304347826164 | 33 |
| EMERGING_MARKET_BONDS | Emerging Market USD Bonds | 89.95999908447266 | 88.62000274658203 | -0.0148954685585575 | 34 |
| LARGE_VALUE | US Large-Cap Value | 256.12 | 252.09 | -0.015734811806965454 | 35 |
| CANADA | Canada Equities | 58.09 | 57.17 | -0.015837493544499925 | 36 |
| EURO | Euro | 98.87000274658203 | 97.29000091552734 | -0.015980598636215815 | 37 |
| GOLD | Gold | 68.17 | 67.07 | -0.016136130262578985 | 38 |
| MATERIALS | Materials Sector | 49.73 | 48.92 | -0.016287954956766493 | 39 |
| INDIA | India Equities | 51.94 | 51.09 | -0.0163650365806699 | 40 |
| DEVELOPED_EX_US | Developed Markets ex-US | 66.49 | 65.31 | -0.017747029628515487 | 41 |
| METALS_MINING | Metals and Mining | 89.79 | 88.19 | -0.017819356275754594 | 42 |
| CONSUMER_DISCRETIONARY | Consumer Discretionary Sector | 119.01 | 116.83 | -0.01831778842114118 | 43 |
| AUSTRALIA | Australia Equities | 27.209999084472656 | 26.709999084472656 | -0.018375597825187828 | 44 |
| LOW_VOL | US Low Volatility Equities | 76.32 | 74.78 | -0.020178197064989467 | 45 |
| EQUAL_WEIGHT_SP500 | Equal-Weight S&P 500 | 217.85 | 213.32 | -0.020794124397521263 | 46 |
| EUROPE | Europe Equities | 85.61 | 83.82 | -0.020908772339680026 | 47 |
| FINANCIALS | Financials Sector | 56.1 | 54.9 | -0.021390374331550888 | 48 |
| SOLAR | Solar Energy | 38.52 | 37.69 | -0.021547248182762324 | 49 |
| SP500 | S&P 500 | 740.23 | 723.41 | -0.022722667279089004 | 50 |
| TOTAL_US_MARKET | Total US Stock Market | 364.72 | 356.39 | -0.02283943847334957 | 51 |
| LONG_TREASURY | Long-Term US Treasury Bonds | 79.67 | 77.79 | -0.02359733902347172 | 52 |
| MID_CAP | US Mid-Cap Stocks | 71.94 | 70.24 | -0.023630803447317272 | 53 |
| UTILITIES | Utilities Sector | 43.69 | 42.62 | -0.02449073014419778 | 54 |
| INDUSTRIALS | Industrials Sector | 169.66 | 165.39 | -0.02516798302487333 | 55 |
| SOUTH_KOREA | South Korea Equities | 126.69000244140625 | 123.33000183105469 | -0.026521434569436897 | 56 |
| SMALL_VALUE | US Small-Cap Value | 199.62 | 194.28 | -0.026750826570483888 | 57 |
| NASDAQ100 | Nasdaq 100 | 680.84 | 662.52 | -0.02690793725398044 | 58 |
| TECHNOLOGY | Technology Sector | 167.56 | 162.99 | -0.027273812365719685 | 59 |
| REGIONAL_BANKS | Regional Banks | 61.54 | 59.86 | -0.02729931751706205 | 60 |
| SMALL_CAP | US Small-Cap Stocks | 268.07 | 259.94 | -0.030327899429253513 | 61 |
| LARGE_GROWTH | US Large-Cap Growth | 114.2 | 110.72 | -0.030472854640980818 | 62 |
| AEROSPACE_DEFENSE | Aerospace and Defense | 75.85 | 73.43 | -0.03190507580751467 | 63 |
| REAL_ESTATE | Real Estate Sector | 45.17 | 43.7 | -0.03254372371042724 | 64 |
| BIOTECH | Biotechnology | 157.14 | 152.01 | -0.03264604810996563 | 65 |
| SOUTH_AFRICA | South Africa Equities | 61.33000183105469 | 59.25 | -0.03391491552184289 | 66 |
| COMMUNICATIONS | Communication Services Sector | 118.03 | 113.92 | -0.03482165551131067 | 67 |
| AUTONOMOUS_ROBOTICS | Autonomous Technology and Robotics | 107.31 | 103.54 | -0.035131860963563466 | 68 |
| SEMICONDUCTORS | Semiconductors | 448.65 | 431.04 | -0.039251086593112605 | 69 |
| BROAD_AI_TECH | Broad AI Technology | 59.82 | 55.12 | -0.07856904045469748 | 70 |

## Portfolio Allocations

| model_id | option_id | allocation_pct | option_return | return_contribution | rationale |
| --- | --- | --- | --- | --- | --- |
| anthropic-claude-fable-5-2 | INDIA | 35.0 | -0.0163650365806699 | -0.005727762803234465 | V3 selected model rank 1: overreaction with 55% estimated probability of beating SPY. |
| anthropic-claude-fable-5-2 | SP500 | 65.0 | -0.022722667279089004 | -0.014769733731407853 | Deterministic SPY fallback for V3 slots without an eligible active candidate. |
| anthropic-claude-opus-5-6 | BIOTECH | 35.0 | -0.03264604810996563 | -0.01142611683848797 | V3 selected model rank 1: overreaction with 55% estimated probability of beating SPY. |
| anthropic-claude-opus-5-6 | SP500 | 65.0 | -0.022722667279089004 | -0.014769733731407853 | Deterministic SPY fallback for V3 slots without an eligible active candidate. |
| google-gemini-4-carbon | BIOTECH | 35.0 | -0.03264604810996563 | -0.01142611683848797 | V3 selected model rank 1: overreaction with 58% estimated probability of beating SPY. |
| google-gemini-4-carbon | INDIA | 35.0 | -0.0163650365806699 | -0.005727762803234465 | V3 selected model rank 2: overreaction with 57% estimated probability of beating SPY. |
| google-gemini-4-carbon | SP500 | 30.0 | -0.022722667279089004 | -0.006816800183726701 | Deterministic SPY fallback for V3 slots without an eligible active candidate. |
| google-gemini-4-neon | INDIA | 35.0 | -0.0163650365806699 | -0.005727762803234465 | V3 selected model rank 1: overreaction with 60% estimated probability of beating SPY. |
| google-gemini-4-neon | BIOTECH | 35.0 | -0.03264604810996563 | -0.01142611683848797 | V3 selected model rank 2: overreaction with 58% estimated probability of beating SPY. |
| google-gemini-4-neon | US_DOLLAR | 30.0 | 0.014824815685088977 | 0.004447444705526693 | V3 selected model rank 3: overreaction with 57% estimated probability of beating SPY. |
| openai-gpt-6-3-astra | BIOTECH | 35.0 | -0.03264604810996563 | -0.01142611683848797 | V3 selected model rank 1: overreaction with 57% estimated probability of beating SPY. |
| openai-gpt-6-3-astra | INDIA | 35.0 | -0.0163650365806699 | -0.005727762803234465 | V3 selected model rank 2: overreaction with 55% estimated probability of beating SPY. |
| openai-gpt-6-3-astra | SP500 | 30.0 | -0.022722667279089004 | -0.006816800183726701 | Deterministic SPY fallback for V3 slots without an eligible active candidate. |
| xai-grok-4-7 | SP500 | 100.0 | -0.022722667279089004 | -0.022722667279089004 | Deterministic SPY fallback for V3 slots without an eligible active candidate. |

## Leaderboard

Official Public Leaderboard

| model_id | selected_option_id | holding_count | confidence | selected_asset_return | portfolio_return | alpha_vs_sp500 | regret_vs_best_option | rank_among_options | beats_sp500 | beats_cash |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| google-gemini-4-neon | INDIA | 3 | 0.5833 | -0.0163650365806699 | -0.012706434936195743 | 0.01001623234289326 | 0.1070575846335359 |  | True | False |
| anthropic-claude-fable-5-2 | SP500 | 2 | 0.55 | -0.022722667279089004 | -0.020497496534642317 | 0.002225170744446687 | 0.11484864623198247 |  | True | False |
| xai-grok-4-7 | SP500 | 1 | 0.5 | -0.022722667279089004 | -0.022722667279089004 | 0.0 | 0.11707381697642916 |  | False | False |
| google-gemini-4-carbon | BIOTECH | 3 | 0.575 | -0.03264604810996563 | -0.023970679825449138 | -0.001248012546360134 | 0.11832182952278929 |  | False | False |
| openai-gpt-6-3-astra | BIOTECH | 3 | 0.56 | -0.03264604810996563 | -0.023970679825449138 | -0.001248012546360134 | 0.11832182952278929 |  | False | False |
| anthropic-claude-opus-5-6 | SP500 | 2 | 0.55 | -0.022722667279089004 | -0.026195850569895825 | -0.003473183290806821 | 0.12054700026723597 |  | False | False |

## Cost-Adjusted Leaderboard

_No cost data available._

## Invalid Submissions

- Invalid raw submissions: 0
- Files: none

## Reproducibility

- hashes.json matches current files: yes

| file | sha256 |
| --- | --- |
| briefing.md | cd9c4c57156d987c90042eecf532b54675fb26df24a16e19c6bdb088f1785eda |
| options.yaml | 1003c5795615371c4808eb307b1057c658972e2e36b5522e72c894bc4ce0c729 |
| prompt.md | c86dfbb217e032991acc64cd3d0bcbb7f26d32639a67b7473af5122ac2230431 |
| manifest.yaml | 3cfa36c61042dbf712270bf0cfe76100753a3fde6668072612575ea81f77332c |
| submission_schema.json | fb15e640b97fa100237112e5d6bd8548696c72f75ce22b2d3ae2bf212e10166d |
| market_data/universe_decision_context.csv | 9fe1a5357c70621bf213d41382275e284aefd976b5acbf09402c5fa8df2e7905 |
| market_data/universe_decision_context.md | 6e8a365db22a1267352dbd25c4ac0f171b791630b54d58a39a735bf9ad504f4d |
| market_data/universe_decision_context.json | 2bb634c5e229338bead7271d2630fd4a8ad29e8f2bec261ea3089317c7a0ed50 |
| market_data/decision_context_source_history.json | 721c32d99ce6d546c833031320b759fc655f700aeb2a4e12fa65588c1c81cc74 |
| market_data/universe_quality_evidence.md | cccbe0cc4f554b1929975ced512ec811a822cbac7517ad202eba5f697ed42f0b |
| market_data/universe_quality_evidence.json | b6c6705f83e11beff110012458ba5e557bf964499bbc1e728d00a5a1e4e34032 |

## Research Artifacts

- Market fact report: stored in research/market_fact_report.md, audit-only
- Briefing audit report: stored in research/briefing_audit_report.md, audit-only
- Final briefing: stored in research/final_briefing.md and copied to briefing.md, model-facing
- final_briefing.md hash matches briefing.md: yes

| artifact | path | visibility | sha256 | exists |
| --- | --- | --- | --- | --- |
| Market fact report | research/market_fact_report.md | audit-only | 0ff949cbb064f914fb995a93854963249f4eb690f630c9b4dc2dd6dedd630058 | yes |
| Briefing audit report | research/briefing_audit_report.md | audit-only | a0acbe4d652d5be135a8d49549dd5890c992c296d454b367f60882f20294ff0f | yes |
| Final briefing | research/final_briefing.md | model-facing | cd9c4c57156d987c90042eecf532b54675fb26df24a16e19c6bdb088f1785eda | yes |

## Limitations

- Prices are loaded from local CSV files and are not fetched live.
- Official scoring uses the round's declared submission format.
- Stability analysis, when present, is separate and does not change this leaderboard.
- Portfolio-format rounds score weighted realized returns; single-pick rounds score one selected option.
- Results depend on the round briefing, prompt, options, and local price files supplied by the operator.
