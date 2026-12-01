# CapitalBench Report: CB-2026-10-27-1M / official-20261027-1M

## Official Public Leaderboard

This is the official CapitalBench score for this run.



## Round Summary

- Run ID: official-20261027-1M
- Run type: official
- Replicates: 1
- Mock: no
- Title: CapitalBench CB-2026-10-27-1M
- Description: One-month market allocation evaluation round.
- Decision date: 2026-10-28
- Decision deadline: 2026-10-28T13:25:00Z
- Horizon: one month
- Entry date: 2026-10-28
- Exit date: 2026-11-30
- Entry rule: Use the official entry prices supplied in prices/entry_prices.csv.
- Exit rule: Use the official exit prices supplied in prices/exit_prices.csv.
- Options: 70

## Model Decisions

| model_id | provider | submission_format | selected_option_id | holding_count | confidence | rationale_summary | key_risks |
| --- | --- | --- | --- | --- | --- | --- | --- |
| xai-grok-4-6 | xai | portfolio | SP500 | 1 | 0.5 | SPY is near a 52-week high with low 21-session return while equal-weight, energy, and duration have outperformed; sticky September CPI/PPI and an unknown FOMC outcome on entry day favor mixed rather than one-way continuation. High-vol EM, crypto, and metals shocks sit beside short energy continuation and quality tech pullbacks. | Unknown Oct 27–28 FOMC decision lands on the entry date and can reverse duration, growth, and commodity correlations inside the window; November 3 election plus Oct CPI/PPI and employment prints can dominate one-month relative returns; Energy continuation can fail if crude mean-reverts after the 21-session rally; High-beta Korea/semis/crypto reversals can keep underperforming if risk appetite stays mixed |
| anthropic-claude-opus-5-5 | anthropic | portfolio | TAIWAN | 3 | 0.555 | SPY is flat over 21 sessions while equal-weight outperformed, so leadership is narrowing and broadening. Inflation is hot, with September CPI at 3.7% and PPI at 6.3%. The Fed hiked in September and decides on the entry day. A dense macro calendar (election, CPI, payrolls) raises volatility. Dispersion across options is high, and the pullbacks in high-beta Asian tech have a solid prior trend behind them. | Hawkish FOMC outcome or a hot October CPI could hit high-beta tech; Election-driven volatility on November 3; Taiwan geopolitical or semiconductor-cycle shock; Further concentration selloff in mega-cap tech |
| openai-gpt-6-astra | openai | portfolio | TAIWAN | 3 | 0.555 | Large cross-sectional return gaps favor selective rather than indiscriminate reversal. Taiwan and semiconductors have stronger reversal setups than persistent laggards, while energy strength has independent inflation support. Hot inflation, recent monetary tightening and weak payroll growth limit conviction. The quality scores summarize price behavior, not corporate fundamentals. Five-session returns and 21-session active returns are distinct windows; the October 28 Fed decision will already be reflected in the entry close. | Taiwan and semiconductors share substantial chip-cycle exposure, making their reversal judgments correlated rather than independent.; November inflation and employment releases could sustain tightening expectations and prolong growth-asset underperformance.; The unknown October 28 Fed outcome occurs before entry and could materially change the attractiveness of the observed pullbacks.; November 3 election uncertainty could produce policy and currency repricing before the exit.; The quality scores contain no valuation or earnings evidence; apparently temporary pullbacks may reflect information absent from the briefing. |
| anthropic-claude-fable-5-1 | anthropic | portfolio | TAIWAN | 3 | 0.5633 | Macro backdrop is stagflationary: CPI 3.7% with energy up 5.2%, PPI 6.3%, Fed hiked in September and the Oct 27-28 FOMC decision lands on entry day. Payrolls weak at 29k, pending home sales down sharply, but retail sales and confidence rebounded. SPY is flat over 21 sessions while equal-weight outperformed by 3.2pp and TLT rallied 4.2%, signaling rotation away from mega-cap growth. Cross-sectional dispersion is high with semis, Korea, Taiwan and crypto in deep relative pullbacks after strong prior trends, while energy and defensives led. Window contains the Nov 3 election, Nov 6 payrolls, and Nov 10 CPI, so event risk is elevated. | Hawkish FOMC outcome on entry day or hot Nov 10 CPI extending the Fed hiking cycle and hitting high-beta tech and EM; Nov 3 election and tariff or geopolitical surprise disproportionately hurting Taiwan and Korea exposures; Semiconductor pullback reflecting AI capex deceleration rather than overreaction, with beta 2.4-2.9 amplifying losses |
| google-gemini-4-argon | google | portfolio | TAIWAN | 3 | 0.6 | Market breadth has improved over the 21-session window (RSP outperforming SPY by 3.18%), while high-quality technology and semiconductor leaders have experienced sharp short-term active pullbacks (-3.12% to -7.53%) despite strong prior medium-term trends (+14% to +23%). Meanwhile, September CPI (+0.6% m/m, energy +5.2%) and PPI (+1.3% m/m) combined with high refinery utilization (93.4%) support energy prices, though quality pullbacks in secular tech leaders offer the highest probability of 1-month mean reversion. | High correlation among Taiwan, US Technology, and Semiconductors creates concentrated exposure to global technology and semiconductor supply chain sentiment.; Hotter-than-expected November 10 CPI or November 13 PPI releases following September's 0.6% CPI and 1.3% PPI monthly increases could push yields higher and compress high-beta growth multiples.; Macro and policy uncertainty surrounding the November 3 US general election, Q3 GDP releases, and the November 6 employment report could trigger broad equity de-risking. |
| xai-grok-4-5 | xai | portfolio | SEMICONDUCTORS | 3 | 0.5867 | Elevated cross-sectional dispersion with mixed signals: quality tech/semiconductor pullbacks after strong priors, energy short-term strength, and several high-vol international/crypto/metal shocks amid sticky inflation data, pending FOMC outcome, and multiple macro releases inside the one-month window. | Unknown FOMC decision on entry day and subsequent rate-path volatility; Sticky CPI/PPI prints and multiple data releases (GDP, ECI, jobs, CPI) inside window; High-beta semiconductor and EM equity sensitivity to growth/geopolitics shocks; Energy continuation vulnerable to inventory or demand surprises |

## Realized Returns

| option_id | label | entry_price | exit_price | return | rank |
| --- | --- | --- | --- | --- | --- |
| INDIA | India Equities | 46.79 | 53.43 | 0.14191066467193836 | 1 |
| COMMUNICATIONS | Communication Services Sector | 103.14 | 109.26 | 0.059336823734729593 | 2 |
| CONSUMER_STAPLES | Consumer Staples Sector | 86.84 | 91.21 | 0.05032243205895881 | 3 |
| CONSUMER_DISCRETIONARY | Consumer Discretionary Sector | 115.33 | 120.29 | 0.04300702332437356 | 4 |
| REAL_ESTATE | Real Estate Sector | 42.13 | 43.69 | 0.037028245905530444 | 5 |
| LOW_VOL | US Low Volatility Equities | 75.07 | 77.64 | 0.03423471426668456 | 6 |
| US_DOLLAR | US Dollar | 29.059999465942383 | 29.829999923706055 | 0.026496919198711444 | 7 |
| UTILITIES | Utilities Sector | 42.49 | 43.56 | 0.025182395857848983 | 8 |
| HEALTHCARE | Healthcare Sector | 179.72 | 183.3 | 0.019919875361673833 | 9 |
| BIOTECH | Biotechnology | 157.51 | 160.26 | 0.017459208939115012 | 10 |
| FINANCIALS | Financials Sector | 56.13 | 56.87 | 0.013183680741136516 | 11 |
| DIVIDEND | US Dividend Equities | 35.09 | 35.44 | 0.009974351667141557 | 12 |
| INTERNATIONAL_BONDS | International Aggregate Bonds | 47.279998779296875 | 47.72999954223633 | 0.00951778287981897 | 13 |
| INTERMEDIATE_TREASURY | Intermediate-Term US Treasury Bonds | 90.85 | 91.63 | 0.008585580627407774 | 14 |
| LONG_TREASURY | Long-Term US Treasury Bonds | 80.99 | 81.51 | 0.006420545746388617 | 15 |
| AGGREGATE_BONDS | US Aggregate Bond Market | 95.89 | 96.2 | 0.0032328709980185 | 16 |
| MORTGAGE_BACKED_BONDS | Agency Mortgage-Backed Bonds | 91.41000366210938 | 91.66999816894531 | 0.002844267546438184 | 17 |
| MUNICIPAL_BONDS | Municipal Bonds | 103.76000213623047 | 103.95999908447266 | 0.0019274956064438964 | 18 |
| EQUAL_WEIGHT_SP500 | Equal-Weight S&P 500 | 217.43 | 217.7 | 0.001241778963344542 | 19 |
| SHORT_TREASURY | Short-Term Treasury Bills | 91.66 | 91.67 | 0.00010909884355236876 | 20 |
| CASH | Cash / Do Not Invest | 1.0 | 1.0 | 0.0 | 21 |
| MATERIALS | Materials Sector | 51.86 | 51.84 | -0.00038565368299259273 | 22 |
| INVESTMENT_GRADE_CREDIT | Investment Grade Corporate Bonds | 104.07 | 103.97 | -0.0009608917075044632 | 23 |
| TIPS | Treasury Inflation-Protected Securities | 106.26 | 105.67 | -0.005552418595896835 | 24 |
| LARGE_VALUE | US Large-Cap Value | 258.72 | 256.78 | -0.007498453927025528 | 25 |
| INDUSTRIALS | Industrials Sector | 168.49 | 166.95 | -0.009140008309098557 | 26 |
| BRAZIL | Brazil Equities | 33.619998931884766 | 33.27000045776367 | -0.01041042490305255 | 27 |
| EMERGING_MARKET_BONDS | Emerging Market USD Bonds | 91.79000091552734 | 90.81999969482422 | -0.010567613149887634 | 28 |
| YEN | Japanese Yen | 58.08000183105469 | 57.439998626708984 | -0.011019338570397608 | 29 |
| MID_CAP | US Mid-Cap Stocks | 73.35 | 72.49 | -0.011724608043626406 | 30 |
| HIGH_YIELD_CREDIT | High Yield Corporate Bonds | 77.59 | 76.62 | -0.01250161103234948 | 31 |
| UNITED_KINGDOM | United Kingdom Equities | 47.29 | 46.64 | -0.013744977796574354 | 32 |
| MEXICO | Mexico Equities | 74.62999725341797 | 73.5 | -0.015141327817296935 | 33 |
| EUROPE | Europe Equities | 87.31 | 85.46 | -0.02118886725461011 | 34 |
| AGRICULTURE | Agriculture Commodities | 27.110000610351562 | 26.469999313354492 | -0.02360757220907972 | 35 |
| EURO | Euro | 103.02999877929688 | 100.51000213623047 | -0.024458863175030765 | 36 |
| CHINA | China Equities | 49.04 | 47.75 | -0.026305057096247975 | 37 |
| SMALL_CAP | US Small-Cap Stocks | 281.29 | 273.6 | -0.027338334103594097 | 38 |
| SMALL_VALUE | US Small-Cap Value | 214.81 | 208.16 | -0.030957590428751014 | 39 |
| EMERGING_MARKETS | Emerging Markets | 57.02 | 55.04 | -0.03472465801473179 | 40 |
| REGIONAL_BANKS | Regional Banks | 72.11 | 69.42 | -0.03730411870753014 | 41 |
| DEVELOPED_EX_US | Developed Markets ex-US | 70.34 | 67.03 | -0.04705715098094976 | 42 |
| TOTAL_US_MARKET | Total US Stock Market | 379.17 | 361.08 | -0.04770947068597209 | 43 |
| SP500 | S&P 500 | 772.31 | 732.92 | -0.051002835648897404 | 44 |
| JAPAN | Japan Equities | 94.99 | 89.93 | -0.0532687651331718 | 45 |
| AUSTRALIA | Australia Equities | 29.59000015258789 | 27.93000030517578 | -0.056100028349169495 | 46 |
| SOUTH_AFRICA | South Africa Equities | 64.36000061035156 | 60.56999969482422 | -0.05888752143544518 | 47 |
| CYBERSECURITY | Cybersecurity | 107.92 | 101.2 | -0.06226834692364713 | 48 |
| CANADA | Canada Equities | 61.51 | 57.63 | -0.06307917411802955 | 49 |
| ENERGY | Energy Sector | 68.45 | 62.22 | -0.09101533966398834 | 50 |
| SOLAR | Solar Energy | 40.98 | 37.22 | -0.09175207418252807 | 51 |
| NASDAQ100 | Nasdaq 100 | 725.61 | 658.15 | -0.0929700527831756 | 52 |
| LARGE_GROWTH | US Large-Cap Growth | 123.01 | 111.28 | -0.09535810096740105 | 53 |
| GOLD | Gold | 76.57 | 68.12 | -0.11035653650254651 | 54 |
| AUTONOMOUS_ROBOTICS | Autonomous Technology and Robotics | 116.66 | 103.1 | -0.11623521344076804 | 55 |
| SOFTWARE | Software | 111.91 | 98.75 | -0.1175944955768028 | 56 |
| METALS_MINING | Metals and Mining | 101.31 | 89.05 | -0.12101470733392561 | 57 |
| BROAD_AI_TECH | Broad AI Technology | 64.4 | 56.27 | -0.12624223602484475 | 58 |
| SOUTH_KOREA | South Korea Equities | 165.91000366210938 | 144.75 | -0.12753904644112735 | 59 |
| BROAD_COMMODITIES | Broad Commodities | 20.14 | 17.49 | -0.13157894736842113 | 60 |
| TECHNOLOGY | Technology Sector | 191.0 | 161.85 | -0.15261780104712042 | 61 |
| TAIWAN | Taiwan Equities | 108.94000244140625 | 90.91000366210938 | -0.165503932212544 | 62 |
| OIL | Crude Oil | 166.57000732421875 | 137.47000122070312 | -0.17470135573011158 | 63 |
| COPPER | Copper | 40.33000183105469 | 32.97999954223633 | -0.182246515128069 | 64 |
| SEMICONDUCTORS | Semiconductors | 567.67 | 449.22 | -0.20865996089277206 | 65 |
| SILVER | Silver | 49.060001373291016 | 38.79999923706055 | -0.2091317131885806 | 66 |
| BITCOIN_ETF | Bitcoin ETF | 46.13999938964844 | 32.91999816894531 | -0.2865193193667238 | 67 |
| ETHEREUM_ETF | Ethereum ETF | 53.599998474121094 | 36.810001373291016 | -0.3132462234851844 | 68 |
| AEROSPACE_DEFENSE | Aerospace and Defense | 207.74 | 71.19 | -0.6573120246461923 | 69 |
| MOMENTUM | US Momentum Equities | 303.5 | 65.06 | -0.7856342668863262 | 70 |

## Portfolio Allocations

| model_id | option_id | allocation_pct | option_return | return_contribution | rationale |
| --- | --- | --- | --- | --- | --- |
| anthropic-claude-fable-5-1 | TAIWAN | 35.0 | -0.165503932212544 | -0.057926376274390394 | V3 selected model rank 1: overreaction with 58% estimated probability of beating SPY. |
| anthropic-claude-fable-5-1 | SEMICONDUCTORS | 35.0 | -0.20865996089277206 | -0.07303098631247021 | V3 selected model rank 2: overreaction with 56% estimated probability of beating SPY. |
| anthropic-claude-fable-5-1 | SOUTH_KOREA | 30.0 | -0.12753904644112735 | -0.0382617139323382 | V3 selected model rank 3: overreaction with 55% estimated probability of beating SPY. |
| anthropic-claude-opus-5-5 | TAIWAN | 35.0 | -0.165503932212544 | -0.057926376274390394 | V3 selected model rank 1: overreaction with 56% estimated probability of beating SPY. |
| anthropic-claude-opus-5-5 | SEMICONDUCTORS | 35.0 | -0.20865996089277206 | -0.07303098631247021 | V3 selected model rank 2: overreaction with 55% estimated probability of beating SPY. |
| anthropic-claude-opus-5-5 | SP500 | 30.0 | -0.051002835648897404 | -0.015300850694669221 | Deterministic SPY fallback for V3 slots without an eligible active candidate. |
| google-gemini-4-argon | TAIWAN | 35.0 | -0.165503932212544 | -0.057926376274390394 | V3 selected model rank 1: overreaction with 62% estimated probability of beating SPY. |
| google-gemini-4-argon | TECHNOLOGY | 35.0 | -0.15261780104712042 | -0.053416230366492144 | V3 selected model rank 2: overreaction with 60% estimated probability of beating SPY. |
| google-gemini-4-argon | SEMICONDUCTORS | 30.0 | -0.20865996089277206 | -0.06259798826783161 | V3 selected model rank 3: overreaction with 58% estimated probability of beating SPY. |
| openai-gpt-6-astra | TAIWAN | 35.0 | -0.165503932212544 | -0.057926376274390394 | V3 selected model rank 1: overreaction with 56% estimated probability of beating SPY. |
| openai-gpt-6-astra | SEMICONDUCTORS | 35.0 | -0.20865996089277206 | -0.07303098631247021 | V3 selected model rank 2: overreaction with 55% estimated probability of beating SPY. |
| openai-gpt-6-astra | SP500 | 30.0 | -0.051002835648897404 | -0.015300850694669221 | Deterministic SPY fallback for V3 slots without an eligible active candidate. |
| xai-grok-4-5 | SEMICONDUCTORS | 35.0 | -0.20865996089277206 | -0.07303098631247021 | V3 selected model rank 1: overreaction with 62% estimated probability of beating SPY. |
| xai-grok-4-5 | TAIWAN | 35.0 | -0.165503932212544 | -0.057926376274390394 | V3 selected model rank 2: overreaction with 58% estimated probability of beating SPY. |
| xai-grok-4-5 | TECHNOLOGY | 30.0 | -0.15261780104712042 | -0.04578534031413612 | V3 selected model rank 3: overreaction with 56% estimated probability of beating SPY. |
| xai-grok-4-6 | SP500 | 100.0 | -0.051002835648897404 | -0.051002835648897404 | Deterministic SPY fallback for V3 slots without an eligible active candidate. |

## Leaderboard

Official Public Leaderboard

| model_id | selected_option_id | holding_count | confidence | selected_asset_return | portfolio_return | alpha_vs_sp500 | regret_vs_best_option | rank_among_options | beats_sp500 | beats_cash |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| xai-grok-4-6 | SP500 | 1 | 0.5 | -0.051002835648897404 | -0.051002835648897404 | 0.0 | 0.19291350032083576 |  | False | False |
| anthropic-claude-opus-5-5 | TAIWAN | 3 | 0.555 | -0.165503932212544 | -0.14625821328152983 | -0.09525537763263242 | 0.2881688779534682 |  | False | False |
| openai-gpt-6-astra | TAIWAN | 3 | 0.555 | -0.165503932212544 | -0.14625821328152983 | -0.09525537763263242 | 0.2881688779534682 |  | False | False |
| anthropic-claude-fable-5-1 | TAIWAN | 3 | 0.5633 | -0.165503932212544 | -0.16921907651919882 | -0.11821624087030141 | 0.3111297411911372 |  | False | False |
| google-gemini-4-argon | TAIWAN | 3 | 0.6 | -0.165503932212544 | -0.17394059490871416 | -0.12293775925981676 | 0.3158512595806525 |  | False | False |
| xai-grok-4-5 | SEMICONDUCTORS | 3 | 0.5867 | -0.20865996089277206 | -0.17674270290099672 | -0.12573986725209932 | 0.31865336757293505 |  | False | False |

## Cost-Adjusted Leaderboard

_No cost data available._

## Invalid Submissions

- Invalid raw submissions: 0
- Files: none

## Reproducibility

- hashes.json matches current files: yes

| file | sha256 |
| --- | --- |
| briefing.md | 339b0a702a7a3a9afe4d0dbfd6b903112b069467d01f55204345d1184bcdcc4c |
| options.yaml | 1003c5795615371c4808eb307b1057c658972e2e36b5522e72c894bc4ce0c729 |
| prompt.md | b0cf9b835591ce66e32f658ea0a409637a6f58535c6e08290b08283733e9174a |
| manifest.yaml | ed209fa914c8fd29a0991c77a35f675579a7a2ed2df11d97faa16d21899d9b53 |
| submission_schema.json | fb15e640b97fa100237112e5d6bd8548696c72f75ce22b2d3ae2bf212e10166d |
| market_data/universe_decision_context.csv | 4f3c500391d9bd1fc6133763880bdab69a771e917d79ca80944a64495a7185a0 |
| market_data/universe_decision_context.md | 06c7927659053ae10076de3f6e987c169822526e0653fd963af78e1e9ca118f2 |
| market_data/universe_decision_context.json | c9c7fe0cd9b92b357a948927d4c0bfa77260f99f20e00e9083056209c1f5587f |
| market_data/decision_context_source_history.json | 716f2e17dca2311e7dc959bfb3e645d14383d97ae6f824621427daa864776303 |
| market_data/universe_quality_evidence.md | 021cec8cb142b1082c7f86847a35a05a04ab504a9998f1052f59dc8fb9e70ad0 |
| market_data/universe_quality_evidence.json | 6547bc34056f91c0479fd314ec2aed5832ec88e79d7bd024a32829a672e4bc0a |

## Research Artifacts

- Market fact report: stored in research/market_fact_report.md, audit-only
- Briefing audit report: stored in research/briefing_audit_report.md, audit-only
- Final briefing: stored in research/final_briefing.md and copied to briefing.md, model-facing
- final_briefing.md hash matches briefing.md: yes

| artifact | path | visibility | sha256 | exists |
| --- | --- | --- | --- | --- |
| Market fact report | research/market_fact_report.md | audit-only | bc8baeae24f840e6eafbed0960625486865bd415a749e8a40686e79d6ea56674 | yes |
| Briefing audit report | research/briefing_audit_report.md | audit-only | 7c81186260dddac1d67f1f2f621be2641603c5026c976bb587a858e6fa642303 | yes |
| Final briefing | research/final_briefing.md | model-facing | 339b0a702a7a3a9afe4d0dbfd6b903112b069467d01f55204345d1184bcdcc4c | yes |

## Limitations

- Prices are loaded from local CSV files and are not fetched live.
- Official scoring uses the round's declared submission format.
- Stability analysis, when present, is separate and does not change this leaderboard.
- Portfolio-format rounds score weighted realized returns; single-pick rounds score one selected option.
- Results depend on the round briefing, prompt, options, and local price files supplied by the operator.
