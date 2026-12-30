# CapitalBench Report: CB-2026-12-21-1W / official-v3-20261221-1W-clean

## Official Public Leaderboard

This is the official CapitalBench score for this run.



## Round Summary

- Run ID: official-v3-20261221-1W-clean
- Run type: official
- Replicates: 1
- Mock: no
- Title: CapitalBench CB-2026-12-21-1W
- Description: One-week market allocation evaluation round.
- Decision date: 2026-12-22
- Decision deadline: 2026-12-22T14:25:00Z
- Horizon: one week
- Entry date: 2026-12-22
- Exit date: 2026-12-29
- Entry rule: Use the official entry prices supplied in prices/entry_prices.csv.
- Exit rule: Use the official exit prices supplied in prices/exit_prices.csv.
- Options: 70

## Model Decisions

| model_id | provider | submission_format | selected_option_id | holding_count | confidence | rationale_summary | key_risks |
| --- | --- | --- | --- | --- | --- | --- | --- |
| xai-grok-4-7 | xai | portfolio | SP500 | 1 | 0.5 | SPY is already up about 5.4% over the latest week with 74% of assets positive, VIX at 17.39, and equal-weight lagging. Soft monthly CPI and PPI conflict with a fresh 25 bp hike, a 4.98% 10-year yield, and 5.7% year-over-year PPI, so equity momentum and rate-sensitive lag are both only partially supported into the Dec 23 GDP and PCE prints. Cross-sectional dispersion of 3.58% is normal, not a high-conviction shock regime. | Dec 23 GDP and personal-income releases can extend the equity rally and further pressure duration; A hot year-over-year inflation impulse or another hawkish read of the 4.98% 10-year yield can invalidate rate-sensitive catch-up; Year-end liquidity can squeeze semiconductors, cybersecurity, or bitcoin despite poor one-week relative setups; India's low correlation can fail if a global risk-off move hits emerging equities rather than producing catch-up |
| anthropic-claude-opus-5-6 | anthropic | portfolio | SP500 | 2 | 0.55 | SPY rebounded 5.22% in five sessions, led narrowly by high-beta technology, while equal weight lagged by 2.67 points and bonds, the dollar and gold fell. Year-end seasonality is mildly supportive for equities, but a 4.98% ten-year yield, a recent Fed hike and flat payrolls limit conviction. After so sharp a move, some catch-up by laggards is plausible, though defensive assets mostly lag only because SPY surged. | Biotech's relative pullback could extend given 36.95% volatility and no supplied catalyst; Narrow technology leadership could continue and lift SPY above laggards; December 23 GDP and personal income and outlays data could move yields and reprice equities; Thin holiday trading could amplify a reversal of the sharp equity rebound |
| anthropic-claude-fable-5-2 | anthropic | portfolio | SP500 | 2 | 0.55 | SPY surged about 5% in five sessions led by high-beta tech, while bonds, dollar and defensives lagged sharply. Fed hiked to 4.00-4.25% with 10-year at 4.98%; weak payrolls and soft CPI but PPI 5.7% y/y. After a sharp narrow rally (RSP lagging SPY by 2.67%), a holiday week favors modest mean reversion in relative terms, but edge is small. | Continued high-beta tech-led rally leaves low-beta India lagging SPY; December 23 GDP and personal income/outlays data shifting rate expectations; Thin holiday liquidity amplifying moves in either direction; Further rise in yields toward 5% pressuring equities and EM flows |
| google-gemini-4-carbon | google | portfolio | LONG_TREASURY | 3 | 0.5767 | SPY rallied 5.22% over 5 sessions on narrow mega-cap growth leadership (RSP lagged SPY by -2.67%, active return dispersion 3.58%). Simultaneously, November macro data shows flat employment (-6k payrolls) and cooling monthly CPI/PPI (-0.1% MoM), while the 10-year Treasury yield sits elevated at 4.98% following the Dec 9 Fed hike to 4.00-4.25%. This divergence creates relative overreaction in high-quality duration and low-beta equity pullbacks heading into the Dec 23 GDP and PCE release. | Hotter-than-expected November core PCE or upward Q3 GDP revision on December 23 could push the 10-year yield above 5.00%, pressuring LONG_TREASURY.; Year-end holiday liquidity and institutional window-dressing could extend narrow US mega-cap growth momentum, causing low-beta and international assets to lag SPY.; A sudden risk-off dollar spike following the Fed's recent hike to 4.00-4.25% could weigh on non-US equities (DEVELOPED_EX_US and INDIA). |
| google-gemini-4-neon | google | portfolio | LONG_TREASURY | 3 | 0.5867 | SPY surged 5.22% over the last 5 sessions on narrow mega-cap tech leadership (RSP lagged SPY by 2.67%), pushing 5-session active return dispersion to 3.58%. With November CPI at -0.1% MoM, payrolls flat at -6,000, the 10-year Treasury yield at 4.98%, and November PCE/income due December 23, high-quality defensive and uncorrelated assets that suffered sharp active pullbacks offer a favorable one-week mean-reversion setup against extended growth equities. | A stronger-than-expected December 23 PCE inflation or personal income print could push yields above 4.98% and extend losses in LONG_TREASURY and INTERNATIONAL_BONDS.; Continued narrow mega-cap tech momentum during low-liquidity holiday trading could cause defensive and uncorrelated assets to lag SPY.; Country-specific or currency volatility in India could weigh on INDA independently of US equity direction. |
| openai-gpt-6-3-astra | openai | portfolio | BIOTECH | 3 | 0.56 | Five-session active-return dispersion of 3.58% and equal-weight underperformance of 2.67 points suggest a concentrated rebound despite broad positive participation. Flat payrolls and softer monthly headline inflation support selective reversals ahead of December 23 data, although the recent Fed hike and persistent services inflation argue against an indiscriminate duration bet. | December 23 income and outlays data could reveal persistent inflation, raising yields and hurting both biotechnology and long Treasuries.; Continued mega-cap growth leadership could extend the relative losses of otherwise resilient laggards.; Oil's 6.46% five-session gain could pressure India and complicate the disinflation case.; Thin holiday trading could amplify momentum or produce abrupt reversals unrelated to the macro releases. |

## Realized Returns

| option_id | label | entry_price | exit_price | return | rank |
| --- | --- | --- | --- | --- | --- |
| CYBERSECURITY | Cybersecurity | 116.94 | 120.63999938964844 | 0.03164015212629079 | 1 |
| ENERGY | Energy Sector | 61.45 | 63.11000061035156 | 0.027013842316542913 | 2 |
| METALS_MINING | Metals and Mining | 87.91 | 90.0999984741211 | 0.024911824298954555 | 3 |
| MATERIALS | Materials Sector | 48.89 | 49.97999954223633 | 0.02229493847895947 | 4 |
| BITCOIN_ETF | Bitcoin ETF | 26.59 | 27.110000610351562 | 0.01955624709859216 | 5 |
| DIVIDEND | US Dividend Equities | 34.34 | 34.970001220703125 | 0.018345987789840423 | 6 |
| AUSTRALIA | Australia Equities | 26.66 | 27.139999389648438 | 0.018004478231374188 | 7 |
| HEALTHCARE | Healthcare Sector | 178.54 | 181.7100067138672 | 0.017755162506257305 | 8 |
| INDUSTRIALS | Industrials Sector | 166.44 | 169.1300048828125 | 0.01616200962997172 | 9 |
| LOW_VOL | US Low Volatility Equities | 75.11 | 76.26000213623047 | 0.015310905821201759 | 10 |
| CONSUMER_STAPLES | Consumer Staples Sector | 87.96 | 89.23999786376953 | 0.014552044835942857 | 11 |
| REAL_ESTATE | Real Estate Sector | 44.24 | 44.869998931884766 | 0.014240482185460257 | 12 |
| MOMENTUM | US Momentum Equities | 66.57 | 67.47000122070312 | 0.013519621762102085 | 13 |
| CANADA | Canada Equities | 57.18 | 57.95000076293945 | 0.013466260282257059 | 14 |
| SOLAR | Solar Energy | 38.13 | 38.63999938964844 | 0.013375279036150989 | 15 |
| EQUAL_WEIGHT_SP500 | Equal-Weight S&P 500 | 214.52 | 217.3800048828125 | 0.013332113009567825 | 16 |
| LARGE_VALUE | US Large-Cap Value | 252.54 | 255.88999938964844 | 0.013265222893990902 | 17 |
| FINANCIALS | Financials Sector | 55.25 | 55.970001220703125 | 0.01303169630231893 | 18 |
| UTILITIES | Utilities Sector | 43.09 | 43.59000015258789 | 0.011603623870686697 | 19 |
| SOFTWARE | Software | 103.49 | 104.66000366210938 | 0.011305475525262176 | 20 |
| SP500 | S&P 500 | 728.7 | 736.27001953125 | 0.010388389640798579 | 21 |
| BRAZIL | Brazil Equities | 29.94 | 30.25 | 0.010354041416165582 | 22 |
| UNITED_KINGDOM | United Kingdom Equities | 45.67 | 46.13999938964844 | 0.010291206254618768 | 23 |
| TOTAL_US_MARKET | Total US Stock Market | 359.13 | 362.760009765625 | 0.010107787613468755 | 24 |
| MUNICIPAL_BONDS | Municipal Bonds | 101.4 | 102.37000274658203 | 0.00956610203729813 | 25 |
| AEROSPACE_DEFENSE | Aerospace and Defense | 74.33 | 75.04000091552734 | 0.009552010164500802 | 26 |
| TECHNOLOGY | Technology Sector | 164.74 | 166.3000030517578 | 0.009469485563662783 | 27 |
| REGIONAL_BANKS | Regional Banks | 60.61 | 61.18000030517578 | 0.009404393749806728 | 28 |
| SMALL_VALUE | US Small-Cap Value | 197.54 | 199.30999755859375 | 0.008960198231212635 | 29 |
| TAIWAN | Taiwan Equities | 75.91 | 76.58999633789062 | 0.00895792830839981 | 30 |
| EUROPE | Europe Equities | 84.02 | 84.7300033569336 | 0.008450408913753815 | 31 |
| DEVELOPED_EX_US | Developed Markets ex-US | 65.45 | 66.0 | 0.008403361344537785 | 32 |
| NASDAQ100 | Nasdaq 100 | 669.19 | 674.719970703125 | 0.008263678033331168 | 33 |
| US_DOLLAR | US Dollar | 29.68 | 29.920000076293945 | 0.008086255939822928 | 34 |
| MEXICO | Mexico Equities | 70.65 | 71.18000030517578 | 0.007501773604752682 | 35 |
| LARGE_GROWTH | US Large-Cap Growth | 112.2 | 112.95999908447266 | 0.0067736103785440704 | 36 |
| MID_CAP | US Mid-Cap Stocks | 71.08 | 71.55999755859375 | 0.006752920070255408 | 37 |
| ETHEREUM_ETF | Ethereum ETF | 34.46 | 34.650001525878906 | 0.005513683281453963 | 38 |
| BROAD_AI_TECH | Broad AI Technology | 58.61 | 58.93000030517578 | 0.00545982435038006 | 39 |
| SMALL_CAP | US Small-Cap Stocks | 265.58 | 266.5799865722656 | 0.003765293215850729 | 40 |
| CONSUMER_DISCRETIONARY | Consumer Discretionary Sector | 118.08 | 118.41999816894531 | 0.002879388287138518 | 41 |
| JAPAN | Japan Equities | 89.46 | 89.66000366210938 | 0.0022356769741715965 | 42 |
| HIGH_YIELD_CREDIT | High Yield Corporate Bonds | 76.12 | 76.27999877929688 | 0.002101928261913688 | 43 |
| SOUTH_KOREA | South Korea Equities | 124.61 | 124.86000061035156 | 0.0020062644278273645 | 44 |
| SOUTH_AFRICA | South Africa Equities | 59.91 | 60.0099983215332 | 0.0016691424058288273 | 45 |
| SHORT_TREASURY | Short-Term Treasury Bills | 91.28 | 91.3499984741211 | 0.0007668544491794549 | 46 |
| SEMICONDUCTORS | Semiconductors | 443.85 | 444.0299987792969 | 0.00040553966271672515 | 47 |
| CASH | Cash / Do Not Invest | 1.0 | 1.0 | 0.0 | 48 |
| AGGREGATE_BONDS | US Aggregate Bond Market | 95.33 | 95.23999786376953 | -0.0009441113629546916 | 49 |
| MORTGAGE_BACKED_BONDS | Agency Mortgage-Backed Bonds | 90.72 | 90.62999725341797 | -0.0009920937674385844 | 50 |
| INTERNATIONAL_BONDS | International Aggregate Bonds | 46.94 | 46.8849983215332 | -0.00117174432183198 | 51 |
| EMERGING_MARKET_BONDS | Emerging Market USD Bonds | 89.81 | 89.69999694824219 | -0.0012248419080037598 | 52 |
| INVESTMENT_GRADE_CREDIT | Investment Grade Corporate Bonds | 102.92 | 102.77999877929688 | -0.0013602916896922057 | 53 |
| TIPS | Treasury Inflation-Protected Securities | 104.19 | 104.04000091552734 | -0.0014396687251430063 | 54 |
| COMMUNICATIONS | Communication Services Sector | 116.23 | 116.0199966430664 | -0.0018067913355725995 | 55 |
| EMERGING_MARKETS | Emerging Markets | 52.35 | 52.22999954223633 | -0.002292272354606939 | 56 |
| INTERMEDIATE_TREASURY | Intermediate-Term US Treasury Bonds | 90.76 | 90.51000213623047 | -0.002754493871414021 | 57 |
| BIOTECH | Biotechnology | 155.5 | 154.72000122070312 | -0.0050160693202371265 | 58 |
| LONG_TREASURY | Long-Term US Treasury Bonds | 79.88 | 79.44999694824219 | -0.0053831128161968556 | 59 |
| AGRICULTURE | Agriculture Commodities | 25.59 | 25.450000762939453 | -0.005470857251291372 | 60 |
| CHINA | China Equities | 46.9 | 46.630001068115234 | -0.005756906863214617 | 61 |
| AUTONOMOUS_ROBOTICS | Autonomous Technology and Robotics | 105.93 | 105.23999786376953 | -0.006513755652133302 | 62 |
| EURO | Euro | 98.79 | 98.0999984741211 | -0.006984528048171956 | 63 |
| YEN | Japanese Yen | 56.66 | 56.25 | -0.0072361454288739635 | 64 |
| COPPER | Copper | 32.54 | 32.29999923706055 | -0.007375561245834383 | 65 |
| SILVER | Silver | 37.42 | 37.08000183105469 | -0.009086001307998748 | 66 |
| INDIA | India Equities | 52.29 | 51.540000915527344 | -0.014343069123592622 | 67 |
| GOLD | Gold | 67.62 | 66.5 | -0.016563146997929712 | 68 |
| BROAD_COMMODITIES | Broad Commodities | 10.89 | 10.539999961853027 | -0.032139581097059056 | 69 |
| OIL | Crude Oil | 142.59 | 133.1300048828125 | -0.06634402915483206 | 70 |

## Portfolio Allocations

| model_id | option_id | allocation_pct | option_return | return_contribution | rationale |
| --- | --- | --- | --- | --- | --- |
| anthropic-claude-fable-5-2 | INDIA | 35.0 | -0.014343069123592622 | -0.005020074193257417 | V3 selected model rank 1: overreaction with 55% estimated probability of beating SPY. |
| anthropic-claude-fable-5-2 | SP500 | 65.0 | 0.010388389640798579 | 0.006752453266519076 | Deterministic SPY fallback for V3 slots without an eligible active candidate. |
| anthropic-claude-opus-5-6 | BIOTECH | 35.0 | -0.0050160693202371265 | -0.001755624262082994 | V3 selected model rank 1: overreaction with 55% estimated probability of beating SPY. |
| anthropic-claude-opus-5-6 | SP500 | 65.0 | 0.010388389640798579 | 0.006752453266519076 | Deterministic SPY fallback for V3 slots without an eligible active candidate. |
| google-gemini-4-carbon | LONG_TREASURY | 35.0 | -0.0053831128161968556 | -0.0018840894856688992 | V3 selected model rank 1: overreaction with 60% estimated probability of beating SPY. |
| google-gemini-4-carbon | DEVELOPED_EX_US | 35.0 | 0.008403361344537785 | 0.002941176470588225 | V3 selected model rank 2: overreaction with 57% estimated probability of beating SPY. |
| google-gemini-4-carbon | INDIA | 30.0 | -0.014343069123592622 | -0.004302920737077787 | V3 selected model rank 3: overreaction with 56% estimated probability of beating SPY. |
| google-gemini-4-neon | LONG_TREASURY | 35.0 | -0.0053831128161968556 | -0.0018840894856688992 | V3 selected model rank 1: overreaction with 61% estimated probability of beating SPY. |
| google-gemini-4-neon | INDIA | 35.0 | -0.014343069123592622 | -0.005020074193257417 | V3 selected model rank 2: overreaction with 58% estimated probability of beating SPY. |
| google-gemini-4-neon | INTERNATIONAL_BONDS | 30.0 | -0.00117174432183198 | -0.00035152329654959403 | V3 selected model rank 3: overreaction with 57% estimated probability of beating SPY. |
| openai-gpt-6-3-astra | BIOTECH | 35.0 | -0.0050160693202371265 | -0.001755624262082994 | V3 selected model rank 1: overreaction with 57% estimated probability of beating SPY. |
| openai-gpt-6-3-astra | LONG_TREASURY | 35.0 | -0.0053831128161968556 | -0.0018840894856688992 | V3 selected model rank 2: overreaction with 56% estimated probability of beating SPY. |
| openai-gpt-6-3-astra | INDIA | 30.0 | -0.014343069123592622 | -0.004302920737077787 | V3 selected model rank 3: overreaction with 55% estimated probability of beating SPY. |
| xai-grok-4-7 | SP500 | 100.0 | 0.010388389640798579 | 0.010388389640798579 | Deterministic SPY fallback for V3 slots without an eligible active candidate. |

## Leaderboard

Official Public Leaderboard

| model_id | selected_option_id | holding_count | confidence | selected_asset_return | portfolio_return | alpha_vs_sp500 | regret_vs_best_option | rank_among_options | beats_sp500 | beats_cash |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| xai-grok-4-7 | SP500 | 1 | 0.5 | 0.010388389640798579 | 0.010388389640798579 | 0.0 | 0.02125176248549221 |  | False | True |
| anthropic-claude-opus-5-6 | SP500 | 2 | 0.55 | 0.010388389640798579 | 0.004996829004436082 | -0.005391560636362497 | 0.026643323121854707 |  | False | True |
| anthropic-claude-fable-5-2 | SP500 | 2 | 0.55 | 0.010388389640798579 | 0.001732379073261659 | -0.008656010567536919 | 0.02990777305302913 |  | False | True |
| google-gemini-4-carbon | LONG_TREASURY | 3 | 0.5767 | -0.0053831128161968556 | -0.0032458337521584614 | -0.01363422339295704 | 0.03488598587844925 |  | False | False |
| google-gemini-4-neon | LONG_TREASURY | 3 | 0.5867 | -0.0053831128161968556 | -0.007255686975475911 | -0.01764407661627449 | 0.0388958391017667 |  | False | False |
| openai-gpt-6-3-astra | BIOTECH | 3 | 0.56 | -0.0050160693202371265 | -0.00794263448482968 | -0.01833102412562826 | 0.03958278661112047 |  | False | False |

## Cost-Adjusted Leaderboard

_No cost data available._

## Invalid Submissions

- Invalid raw submissions: 0
- Files: none

## Reproducibility

- hashes.json matches current files: yes

| file | sha256 |
| --- | --- |
| briefing.md | fa9a86faf485d4a502d4ea0dc1f30b413a806ce675417498d804e55634166abd |
| options.yaml | 1003c5795615371c4808eb307b1057c658972e2e36b5522e72c894bc4ce0c729 |
| prompt.md | c86dfbb217e032991acc64cd3d0bcbb7f26d32639a67b7473af5122ac2230431 |
| manifest.yaml | 3bb44ca207927a995656932d26b35d4367a4b744235c5ecadf93093719bf1c5b |
| submission_schema.json | fb15e640b97fa100237112e5d6bd8548696c72f75ce22b2d3ae2bf212e10166d |
| market_data/universe_decision_context.csv | 743873241d570fb4c02344e95e7ba547d63d937b22d12a5b73723a878bed298b |
| market_data/universe_decision_context.md | dc3c68862de540d652d1b5304a927ffcb9b8290ade4cbf9e00bbf387df6a3bdf |
| market_data/universe_decision_context.json | 76c3ca508b6c39b037a9297aff5b2fc62c892097b71f4119d9e6ce84478fb5b9 |
| market_data/decision_context_source_history.json | e3c4e14422585edf03c1efa3d27e4ae7d3125721b8f5152721795abe8380043c |
| market_data/universe_quality_evidence.md | e68e28c9486a747e98b26cc366a884d50e6777f6eef3c29db7aec4b1097f35cc |
| market_data/universe_quality_evidence.json | 927dec7b71543c7ce7646a1f00e06e2bfcba8f1d3871449876b284c5cd8a26b4 |

## Research Artifacts

- Market fact report: stored in research/market_fact_report.md, audit-only
- Briefing audit report: stored in research/briefing_audit_report.md, audit-only
- Final briefing: stored in research/final_briefing.md and copied to briefing.md, model-facing
- final_briefing.md hash matches briefing.md: yes

| artifact | path | visibility | sha256 | exists |
| --- | --- | --- | --- | --- |
| Market fact report | research/market_fact_report.md | audit-only | a638dadefe521263e8dfd77bc086e47d9ff515b4f77cfc608ee036ce396713cb | yes |
| Briefing audit report | research/briefing_audit_report.md | audit-only | 877cb1a48567844e12a720652133bc41d5d772b83c786ca3e8608fa8502eb41c | yes |
| Final briefing | research/final_briefing.md | model-facing | fa9a86faf485d4a502d4ea0dc1f30b413a806ce675417498d804e55634166abd | yes |

## Limitations

- Prices are loaded from local CSV files and are not fetched live.
- Official scoring uses the round's declared submission format.
- Stability analysis, when present, is separate and does not change this leaderboard.
- Portfolio-format rounds score weighted realized returns; single-pick rounds score one selected option.
- Results depend on the round briefing, prompt, options, and local price files supplied by the operator.
