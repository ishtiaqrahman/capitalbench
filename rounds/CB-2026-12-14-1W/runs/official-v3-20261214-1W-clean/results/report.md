# CapitalBench Report: CB-2026-12-14-1W / official-v3-20261214-1W-clean

## Official Public Leaderboard

This is the official CapitalBench score for this run.



## Round Summary

- Run ID: official-v3-20261214-1W-clean
- Run type: official
- Replicates: 1
- Mock: no
- Title: CapitalBench CB-2026-12-14-1W
- Description: One-week market allocation evaluation round.
- Decision date: 2026-12-15
- Decision deadline: 2026-12-15T14:25:00Z
- Horizon: one week
- Entry date: 2026-12-15
- Exit date: 2026-12-22
- Entry rule: Use the official entry prices supplied in prices/entry_prices.csv.
- Exit rule: Use the official exit prices supplied in prices/exit_prices.csv.
- Options: 70

## Model Decisions

| model_id | provider | submission_format | selected_option_id | holding_count | confidence | rationale_summary | key_risks |
| --- | --- | --- | --- | --- | --- | --- | --- |
| google-gemini-4-carbon | google | portfolio | UTILITIES | 3 | 0.58 | Equities experienced a broad pullback over 5 and 21 sessions (-3.13% and -7.18% for SPY) alongside a December 9 25bp Fed rate hike to 4.00%-4.25%, 10-year yields at 4.93%, and VIX easing from 26.23 to 23.25. With November CPI dipping 0.1% and a light calendar during the scoring week (only import/export prices and Q3 international transactions inside the window), high-quality sectors with strong prior relative trends and shallow drawdowns that suffered acute 3-to-5-day pullbacks present selective mean-reversion opportunities. | Pre-entry November PPI (Dec 15, 8:30 a.m. ET) or Dec 17 import/export prices could surprise hotter than November CPI (-0.1%), pushing the 4.93% 10-year Treasury yield higher and pressuring rate-sensitive UTILITIES and LOW_VOL.; A sharp high-beta relief rally in oversold mega-cap tech and semiconductors (SPY beta > 1.5) could cause low-beta defensive allocations (UTILITIES beta 0.26, LOW_VOL beta 0.21) to lag SPY.; CYBERSECURITY carries high 51.17% trailing volatility and 1.25 SPY beta, exposing it to further growth-multiple compression following the Federal Reserve's December 9 rate hike. |
| openai-gpt-6-3-astra | openai | portfolio | UTILITIES | 3 | 0.57 | Five-session active dispersion of 2.44%, positive breadth of only 20.29%, and elevated volatility indicate substantial cross-sectional stress. The Fed hike and essentially flat payrolls favor defensive exposures, while falling monthly CPI, positive Treasury returns and a retreating VIX support selective reversals. Prior relative leaders experiencing unusual pullbacks offer better reversal prospects than persistently distressed assets. The limited post-entry release calendar reduces conviction in a broad regime change. | A broad relief rally following SPY's 7.18% 21-session decline could leave utilities and low-volatility equities materially behind.; A renewed rise in Treasury yields after the Fed hike could simultaneously pressure utilities and growth-oriented cybersecurity stocks.; Cybersecurity's 19.99% prior relative gain could unwind further rather than resume after its recent selloff.; The December 17 import and export price release could alter inflation expectations and relative sector performance.; Price observations stop on December 11, allowing potential reversals or further deterioration before the December 15 entry close. |
| xai-grok-4-7 | xai | portfolio | SP500 | 2 | 0.57 | Breadth is stressed: only about 20% of assets were positive over both 5 and 21 sessions, SPY is down 3.13% and 7.18% over those windows, and VIX is 23.25 after falling from 26.23. The Dec 9 hike to 4.00%–4.25%, a 4.93% ten-year, and a firm dollar support defensives, while the energy CPI drop and oil's multi-window decline argue against treating every shock loser as a bounce. One-week edge is mostly low-beta lag repair, not broad reversal. | Dec 17 import/export prices and Dec 18 international accounts can reprice the 4.93% ten-year and reverse the utilities lag.; VIX has already fallen from 26.23 to 23.25, so an equity bounce would make low-beta utilities lag SPY.; USO is down 7.01% over 5 sessions and 8.91% over 21 sessions, so an energy mean-reversion can fail.; The Dec 9 hike to 4.00%–4.25% can keep pressure on rate-sensitive and high-beta assets through the Dec 22 exit. |
| anthropic-claude-opus-5-5 | anthropic | portfolio | SP500 | 2 | 0.55 | SPY fell 3.1% over 5 sessions and 7.2% over 21 after a Fed hike to 4.00-4.25% with 10y near 4.93%; VIX eased to 23.25 from 26.23. Only 20% of assets were positive. Active dispersion of 2.44% is moderate. A falling VIX hints at stabilization, but the rate pressure persists and the PPI release on Dec 15 falls before entry. | A hot PPI could push yields higher and hit rate-sensitive utilities; A sharp equity rebound would favor high beta over defensives; Geopolitical shock could whipsaw oil and Taiwan |
| google-gemini-4-neon | google | portfolio | UTILITIES | 3 | 0.6 | Equities experienced a broad risk-off pullback (SPY -3.13% over 5 sessions, only 20.29% of assets positive) with elevated volatility (VIX 23.25) and high active return dispersion (2.44%) following the Federal Reserve's 25 bps hike to 4.00%-4.25%. With Treasuries rallying and November CPI cooling (-0.1% m/m), sharp pullbacks in high-quality defensive and strong prior-trend assets appear overextended relative to weaker high-beta laggards. | November PPI (Dec 15) or import/export prices (Dec 17) could surprise to the upside, pushing yields higher and pressuring rate-sensitive UTILITIES.; A sharp broad-market relief rally led by beaten-down high-beta tech and semiconductors could cause defensive holdings (UTILITIES, LOW_VOL) to lag SPY.; Continued risk-off de-risking with VIX above 23 could extend losses in high-volatility CYBERSECURITY (51.17% volatility). |
| anthropic-claude-fable-5-2 | anthropic | portfolio | UTILITIES | 3 | 0.56 | Broad risk-off: SPY -7.2% over 21 sessions, Fed hiked to 4.00-4.25% with CPI at 3.7% y/y, 10-year yield 4.93%, VIX 23. Only 20% of assets positive. Defensive quality pullbacks in low-beta sectors offer the cleanest reversal case; high-beta losers face continued macro pressure. | Sharp oversold equity rebound would leave low-beta defensives lagging SPY; Hot PPI or import price data pushing yields above 5% would hurt utilities; Further crude oil decline dragging energy equities; Year-end tax-loss selling and thin holiday liquidity distorting moves |

## Realized Returns

| option_id | label | entry_price | exit_price | return | rank |
| --- | --- | --- | --- | --- | --- |
| OIL | Crude Oil | 127.38999938964844 | 142.59 | 0.11931863319866465 | 1 |
| CYBERSECURITY | Cybersecurity | 106.77 | 116.94 | 0.09525147513346455 | 2 |
| ETHEREUM_ETF | Ethereum ETF | 31.700000762939453 | 34.46 | 0.08706621989382635 | 3 |
| TECHNOLOGY | Technology Sector | 152.0 | 164.74 | 0.08381578947368418 | 4 |
| SEMICONDUCTORS | Semiconductors | 409.58 | 443.85 | 0.08367107768934035 | 5 |
| METALS_MINING | Metals and Mining | 81.35 | 87.91 | 0.08063921327596812 | 6 |
| ENERGY | Energy Sector | 56.96 | 61.45 | 0.0788272471910112 | 7 |
| LARGE_GROWTH | US Large-Cap Growth | 104.24 | 112.2 | 0.07636224098234856 | 8 |
| COMMUNICATIONS | Communication Services Sector | 108.01 | 116.23 | 0.07610406443847784 | 9 |
| BROAD_AI_TECH | Broad AI Technology | 54.69 | 58.61 | 0.0716767233497897 | 10 |
| SOFTWARE | Software | 96.6 | 103.49 | 0.07132505175983428 | 11 |
| TAIWAN | Taiwan Equities | 70.91999816894531 | 75.91 | 0.07036099774237892 | 12 |
| NASDAQ100 | Nasdaq 100 | 626.53 | 669.19 | 0.06808931735112456 | 13 |
| AUTONOMOUS_ROBOTICS | Autonomous Technology and Robotics | 99.47 | 105.93 | 0.06494420428269843 | 14 |
| MOMENTUM | US Momentum Equities | 62.58 | 66.57 | 0.06375838926174482 | 15 |
| SP500 | S&P 500 | 688.57 | 728.7 | 0.05828020390083788 | 16 |
| TOTAL_US_MARKET | Total US Stock Market | 340.26 | 359.13 | 0.05545759125374716 | 17 |
| JAPAN | Japan Equities | 85.0 | 89.46 | 0.05247058823529405 | 18 |
| FINANCIALS | Financials Sector | 52.81 | 55.25 | 0.04620337057375501 | 19 |
| INDUSTRIALS | Industrials Sector | 159.19 | 166.44 | 0.045543061750110025 | 20 |
| LARGE_VALUE | US Large-Cap Value | 241.63 | 252.54 | 0.0451516781856558 | 21 |
| SOUTH_KOREA | South Korea Equities | 119.31999969482422 | 124.61 | 0.04433456519196799 | 22 |
| AEROSPACE_DEFENSE | Aerospace and Defense | 71.21 | 74.33 | 0.04381407105743573 | 23 |
| BRAZIL | Brazil Equities | 28.709999084472656 | 29.94 | 0.0428422485109925 | 24 |
| SOLAR | Solar Energy | 36.6 | 38.13 | 0.041803278688524514 | 25 |
| MEXICO | Mexico Equities | 67.91000366210938 | 70.65 | 0.04034746267315281 | 26 |
| DIVIDEND | US Dividend Equities | 33.04 | 34.34 | 0.03934624697336564 | 27 |
| CONSUMER_DISCRETIONARY | Consumer Discretionary Sector | 113.66 | 118.08 | 0.03888791131444669 | 28 |
| BITCOIN_ETF | Bitcoin ETF | 25.670000076293945 | 26.59 | 0.035839498284835125 | 29 |
| SMALL_CAP | US Small-Cap Stocks | 256.57 | 265.58 | 0.03511712203297335 | 30 |
| EQUAL_WEIGHT_SP500 | Equal-Weight S&P 500 | 207.44 | 214.52 | 0.03413035094485162 | 31 |
| MID_CAP | US Mid-Cap Stocks | 68.8 | 71.08 | 0.0331395348837209 | 32 |
| SMALL_VALUE | US Small-Cap Value | 191.32 | 197.54 | 0.03251097637466027 | 33 |
| COPPER | Copper | 31.520000457763672 | 32.54 | 0.03236039109844269 | 34 |
| UTILITIES | Utilities Sector | 41.89 | 43.09 | 0.02864645500119356 | 35 |
| CANADA | Canada Equities | 55.63 | 57.18 | 0.027862664030199547 | 36 |
| AUSTRALIA | Australia Equities | 25.950000762939453 | 26.66 | 0.027360278080397427 | 37 |
| LOW_VOL | US Low Volatility Equities | 73.45 | 75.11 | 0.022600408441116437 | 38 |
| CHINA | China Equities | 45.9 | 46.9 | 0.02178649237472774 | 39 |
| UNITED_KINGDOM | United Kingdom Equities | 44.72 | 45.67 | 0.021243291592128788 | 40 |
| MATERIALS | Materials Sector | 48.0 | 48.89 | 0.01854166666666668 | 41 |
| SOUTH_AFRICA | South Africa Equities | 58.81999969482422 | 59.91 | 0.018531117151156407 | 42 |
| EUROPE | Europe Equities | 82.53 | 84.02 | 0.01805404095480423 | 43 |
| REAL_ESTATE | Real Estate Sector | 43.51 | 44.24 | 0.016777752240864308 | 44 |
| DEVELOPED_EX_US | Developed Markets ex-US | 64.44 | 65.45 | 0.015673494723774217 | 45 |
| HEALTHCARE | Healthcare Sector | 175.89 | 178.54 | 0.015066234578429816 | 46 |
| EMERGING_MARKETS | Emerging Markets | 51.87 | 52.35 | 0.009253903990746215 | 47 |
| REGIONAL_BANKS | Regional Banks | 60.24 | 60.61 | 0.006142098273572261 | 48 |
| BIOTECH | Biotechnology | 155.01 | 155.5 | 0.003161086381523903 | 49 |
| YEN | Japanese Yen | 56.619998931884766 | 56.66 | 0.000706483024899951 | 50 |
| CONSUMER_STAPLES | Consumer Staples Sector | 87.9 | 87.96 | 0.0006825938566552558 | 51 |
| HIGH_YIELD_CREDIT | High Yield Corporate Bonds | 76.07 | 76.12 | 0.0006572893387670753 | 52 |
| CASH | Cash / Do Not Invest | 1.0 | 1.0 | 0.0 | 53 |
| EMERGING_MARKET_BONDS | Emerging Market USD Bonds | 90.02999877929688 | 89.81 | -0.002443616375428226 | 54 |
| SHORT_TREASURY | Short-Term Treasury Bills | 91.53 | 91.28 | -0.002731344914235767 | 55 |
| EURO | Euro | 99.3499984741211 | 98.79 | -0.005636622875912378 | 56 |
| TIPS | Treasury Inflation-Protected Securities | 105.07 | 104.19 | -0.00837536880175116 | 57 |
| INVESTMENT_GRADE_CREDIT | Investment Grade Corporate Bonds | 104.07 | 102.92 | -0.011050254636302381 | 58 |
| MUNICIPAL_BONDS | Municipal Bonds | 102.55999755859375 | 101.4 | -0.011310428882674528 | 59 |
| AGGREGATE_BONDS | US Aggregate Bond Market | 96.47 | 95.33 | -0.01181714522649524 | 60 |
| MORTGAGE_BACKED_BONDS | Agency Mortgage-Backed Bonds | 92.0199966430664 | 90.72 | -0.014127327651498711 | 61 |
| AGRICULTURE | Agriculture Commodities | 25.959999084472656 | 25.59 | -0.014252661691885882 | 62 |
| INTERMEDIATE_TREASURY | Intermediate-Term US Treasury Bonds | 92.17 | 90.76 | -0.015297819247043432 | 63 |
| INDIA | India Equities | 53.23 | 52.29 | -0.017659214728536488 | 64 |
| US_DOLLAR | US Dollar | 30.260000228881836 | 29.68 | -0.019167224867640664 | 65 |
| INTERNATIONAL_BONDS | International Aggregate Bonds | 48.119998931884766 | 46.94 | -0.02452200661008097 | 66 |
| GOLD | Gold | 69.57 | 67.62 | -0.028029322984044702 | 67 |
| LONG_TREASURY | Long-Term US Treasury Bonds | 82.33 | 79.88 | -0.02975828980930406 | 68 |
| SILVER | Silver | 38.58000183105469 | 37.42 | -0.03006743846551485 | 69 |
| BROAD_COMMODITIES | Broad Commodities | 12.69 | 10.89 | -0.14184397163120555 | 70 |

## Portfolio Allocations

| model_id | option_id | allocation_pct | option_return | return_contribution | rationale |
| --- | --- | --- | --- | --- | --- |
| anthropic-claude-fable-5-2 | UTILITIES | 35.0 | 0.02864645500119356 | 0.010026259250417745 | V3 selected model rank 1: overreaction with 57% estimated probability of beating SPY. |
| anthropic-claude-fable-5-2 | LOW_VOL | 35.0 | 0.022600408441116437 | 0.007910142954390752 | V3 selected model rank 2: overreaction with 56% estimated probability of beating SPY. |
| anthropic-claude-fable-5-2 | ENERGY | 30.0 | 0.0788272471910112 | 0.02364817415730336 | V3 selected model rank 3: overreaction with 55% estimated probability of beating SPY. |
| anthropic-claude-opus-5-5 | UTILITIES | 35.0 | 0.02864645500119356 | 0.010026259250417745 | V3 selected model rank 1: overreaction with 55% estimated probability of beating SPY. |
| anthropic-claude-opus-5-5 | SP500 | 65.0 | 0.05828020390083788 | 0.03788213253554462 | Deterministic SPY fallback for V3 slots without an eligible active candidate. |
| google-gemini-4-carbon | UTILITIES | 35.0 | 0.02864645500119356 | 0.010026259250417745 | V3 selected model rank 1: overreaction with 60% estimated probability of beating SPY. |
| google-gemini-4-carbon | CYBERSECURITY | 35.0 | 0.09525147513346455 | 0.03333801629671259 | V3 selected model rank 2: overreaction with 58% estimated probability of beating SPY. |
| google-gemini-4-carbon | LOW_VOL | 30.0 | 0.022600408441116437 | 0.006780122532334931 | V3 selected model rank 3: overreaction with 56% estimated probability of beating SPY. |
| google-gemini-4-neon | UTILITIES | 35.0 | 0.02864645500119356 | 0.010026259250417745 | V3 selected model rank 1: overreaction with 62% estimated probability of beating SPY. |
| google-gemini-4-neon | LOW_VOL | 35.0 | 0.022600408441116437 | 0.007910142954390752 | V3 selected model rank 2: overreaction with 60% estimated probability of beating SPY. |
| google-gemini-4-neon | CYBERSECURITY | 30.0 | 0.09525147513346455 | 0.028575442540039363 | V3 selected model rank 3: overreaction with 58% estimated probability of beating SPY. |
| openai-gpt-6-3-astra | UTILITIES | 35.0 | 0.02864645500119356 | 0.010026259250417745 | V3 selected model rank 1: overreaction with 59% estimated probability of beating SPY. |
| openai-gpt-6-3-astra | CYBERSECURITY | 35.0 | 0.09525147513346455 | 0.03333801629671259 | V3 selected model rank 2: overreaction with 56% estimated probability of beating SPY. |
| openai-gpt-6-3-astra | LOW_VOL | 30.0 | 0.022600408441116437 | 0.006780122532334931 | V3 selected model rank 3: overreaction with 56% estimated probability of beating SPY. |
| xai-grok-4-7 | UTILITIES | 35.0 | 0.02864645500119356 | 0.010026259250417745 | V3 selected model rank 1: overreaction with 57% estimated probability of beating SPY. |
| xai-grok-4-7 | SP500 | 65.0 | 0.05828020390083788 | 0.03788213253554462 | Deterministic SPY fallback for V3 slots without an eligible active candidate. |

## Leaderboard

Official Public Leaderboard

| model_id | selected_option_id | holding_count | confidence | selected_asset_return | portfolio_return | alpha_vs_sp500 | regret_vs_best_option | rank_among_options | beats_sp500 | beats_cash |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| google-gemini-4-carbon | UTILITIES | 3 | 0.58 | 0.02864645500119356 | 0.05014439807946527 | -0.008135805821372612 | 0.06917423511919937 |  | False | True |
| openai-gpt-6-3-astra | UTILITIES | 3 | 0.57 | 0.02864645500119356 | 0.05014439807946527 | -0.008135805821372612 | 0.06917423511919937 |  | False | True |
| xai-grok-4-7 | SP500 | 2 | 0.57 | 0.05828020390083788 | 0.047908391785962366 | -0.010371812114875513 | 0.07141024141270227 |  | False | True |
| anthropic-claude-opus-5-5 | SP500 | 2 | 0.55 | 0.05828020390083788 | 0.047908391785962366 | -0.010371812114875513 | 0.07141024141270227 |  | False | True |
| google-gemini-4-neon | UTILITIES | 3 | 0.6 | 0.02864645500119356 | 0.04651184474484786 | -0.011768359155990019 | 0.07280678845381679 |  | False | True |
| anthropic-claude-fable-5-2 | UTILITIES | 3 | 0.56 | 0.02864645500119356 | 0.04158457636211185 | -0.016695627538726027 | 0.0777340568365528 |  | False | True |

## Cost-Adjusted Leaderboard

_No cost data available._

## Invalid Submissions

- Invalid raw submissions: 0
- Files: none

## Reproducibility

- hashes.json matches current files: yes

| file | sha256 |
| --- | --- |
| briefing.md | 5a9aa6e9b46b0df350e58c58c8961c8c4dbb9b369c209f464483b44575cbe473 |
| options.yaml | 1003c5795615371c4808eb307b1057c658972e2e36b5522e72c894bc4ce0c729 |
| prompt.md | c86dfbb217e032991acc64cd3d0bcbb7f26d32639a67b7473af5122ac2230431 |
| manifest.yaml | 3a84d830096fced11a71d1178b125b704496f981a735ce7b4073818751e331ab |
| submission_schema.json | fb15e640b97fa100237112e5d6bd8548696c72f75ce22b2d3ae2bf212e10166d |
| market_data/universe_decision_context.csv | 376b277a4bd39e0b1d5e563316a5e67ccd2bdab7731a452dfb28331273c262e6 |
| market_data/universe_decision_context.md | 1495100a5db1743b1efd86c0768bac75f54e41653ba5b418f0e2852f5c115afe |
| market_data/universe_decision_context.json | 0ea0aec0d7e766aa825397c4bc24e165533098c8385cb4f148c26e3c95a2bf70 |
| market_data/decision_context_source_history.json | d60f191ff65460911eb93f16e50e77185311346f5466c87de499a92c5e33e9e1 |
| market_data/universe_quality_evidence.md | 00a1141a643878c0569adeca153ff0228312bfb32de7a96417a2daa6a3aea867 |
| market_data/universe_quality_evidence.json | db5d7781acea3b4c901464ba498e6adb5353e1af805e1a6953f8ec19415f16fd |

## Research Artifacts

- Market fact report: stored in research/market_fact_report.md, audit-only
- Briefing audit report: stored in research/briefing_audit_report.md, audit-only
- Final briefing: stored in research/final_briefing.md and copied to briefing.md, model-facing
- final_briefing.md hash matches briefing.md: yes

| artifact | path | visibility | sha256 | exists |
| --- | --- | --- | --- | --- |
| Market fact report | research/market_fact_report.md | audit-only | 1c1ab97cb8968e8f9e2076950801c534be9c5bfebc88b9251b3f36fdbaee6be8 | yes |
| Briefing audit report | research/briefing_audit_report.md | audit-only | c6fdb24e1c9e3c55478c3c4cc5bf6d7a92e3eef52532fffe788c50fcde276229 | yes |
| Final briefing | research/final_briefing.md | model-facing | 5a9aa6e9b46b0df350e58c58c8961c8c4dbb9b369c209f464483b44575cbe473 | yes |

## Limitations

- Prices are loaded from local CSV files and are not fetched live.
- Official scoring uses the round's declared submission format.
- Stability analysis, when present, is separate and does not change this leaderboard.
- Portfolio-format rounds score weighted realized returns; single-pick rounds score one selected option.
- Results depend on the round briefing, prompt, options, and local price files supplied by the operator.
