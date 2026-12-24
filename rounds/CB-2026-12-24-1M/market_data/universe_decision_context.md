# Full-Universe Horizon-Specific Decision Context

Profile: monthly. All values stop at the requested close and are sorted by frozen option order, not performance.

Returns, volatility, and drawdown are descriptive context rather than forecasts. Active return is option return minus SPY return. The prior-window active return excludes the latest decision window so recent movement can be separated from the preceding trend.

No rank, recommendation, or composite buy score is included. Volume z-scores compare recent average reported volume with the immediately preceding baseline.

- Source: tiingo_eod_adjusted_price_and_volume
- As-of date requested: 2026-12-23
- Failed options: 0

## Mechanical Market State

| metric | value |
| --- | --- |
| spy_return_5s | 5.84% |
| spy_return_21s | 2.01% |
| rsp_return_5s | 3.79% |
| rsp_return_21s | 1.90% |
| hyg_return_5s | 0.71% |
| hyg_return_21s | 0.65% |
| tlt_return_5s | -1.75% |
| tlt_return_21s | -1.41% |
| uup_return_5s | -0.12% |
| uup_return_21s | 2.30% |
| uso_return_5s | 3.88% |
| uso_return_21s | 3.08% |
| iau_return_5s | -1.15% |
| iau_return_21s | -0.54% |
| rsp_minus_spy_5s | -2.05% |
| rsp_minus_spy_21s | -0.10% |
| positive_asset_share_5s | 81.16% |
| positive_asset_share_21s | 68.12% |
| active_return_dispersion_5s |  |

## Option Decision Context

| option_id | symbol | economic_exposure_cluster | return_5s | active_return_21s | prior_105s_active_return | volatility_63s | max_drawdown_63s | volume_zscore_20v120 | corr_spy_252s | beta_spy_252s | distance_52w_high |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CASH |  | capital_preservation | 0.00% | -2.01% | 1.39% | 0.00% | 0.00% | 0.000 |  | 0.000 |  |
| SHORT_TREASURY | BIL | capital_preservation | 0.06% | -1.69% | 2.92% | 0.20% | -0.01% | 0.445 | -0.064 | -0.001 | 0.00% |
| SP500 | SPY | diversified_us_equity | 5.84% | 0.00% | 0.00% | 22.11% | -11.62% | 0.248 | 1.000 | 1.000 | -5.43% |
| TOTAL_US_MARKET | VTI | diversified_us_equity | 5.65% | 0.24% | -0.47% | 21.74% | -11.12% | 0.549 | 0.997 | 0.995 | -5.24% |
| NASDAQ100 | QQQ | technology_and_growth | 6.18% | 2.20% | -7.64% | 33.50% | -19.90% | 0.229 | 0.940 | 1.451 | -10.69% |
| LARGE_GROWTH | IWF | technology_and_growth | 6.83% | 1.44% | -5.53% | 34.08% | -21.26% | 2.414 | 0.945 | 1.388 | -12.05% |
| LARGE_VALUE | IWD | diversified_us_equity | 4.73% | -0.87% | 5.03% | 15.13% | -8.45% | 0.520 | 0.814 | 0.638 | -3.79% |
| MID_CAP | IJH | diversified_us_equity | 3.14% | -0.63% | -5.52% | 19.94% | -8.20% | 0.232 | 0.838 | 0.874 | -8.28% |
| SMALL_CAP | IWM | diversified_us_equity | 3.18% | -1.21% | -9.47% | 21.98% | -9.65% | 0.034 | 0.838 | 1.018 | -11.97% |
| SMALL_VALUE | IWN | diversified_us_equity | 3.27% | -4.11% | -5.64% | 18.01% | -11.95% | 1.182 | 0.754 | 0.772 | -11.91% |
| DIVIDEND | SCHD | diversified_us_equity | 4.04% | -0.86% | 9.86% | 15.93% | -8.03% | 1.313 | 0.371 | 0.293 | -3.94% |
| LOW_VOL | SPLV | diversified_us_equity | 3.07% | -3.19% | 4.67% | 13.73% | -6.30% | 0.184 | 0.168 | 0.122 | -3.43% |
| MOMENTUM | MTUM | diversified_us_equity | 4.57% | 3.56% | -23.08% | 38.65% | -25.70% | -0.299 | 0.799 | 1.604 | -21.63% |
| TECHNOLOGY | XLK | technology_and_growth | 6.72% | 0.88% | -10.53% | 42.91% | -26.23% | 0.384 | 0.882 | 1.801 | -17.30% |
| COMMUNICATIONS | XLC | technology_and_growth | 7.53% | 10.92% | -0.17% | 23.00% | -12.36% | -0.084 | 0.583 | 0.687 | -1.69% |
| CONSUMER_DISCRETIONARY | XLY | consumer_cyclical | 4.71% | -0.53% | 4.77% | 23.22% | -8.07% | -0.078 | 0.768 | 1.001 | -4.11% |
| CONSUMER_STAPLES | XLP | consumer_defensive | 1.77% | -3.23% | 9.77% | 18.33% | -5.35% | 0.501 | -0.005 | -0.005 | -3.68% |
| HEALTHCARE | XLV | healthcare_and_biotech | 2.35% | -1.42% | 17.12% | 19.61% | -7.26% | 0.341 | 0.259 | 0.283 | -4.84% |
| FINANCIALS | XLF | financials | 4.82% | -1.86% | 5.87% | 18.46% | -10.79% | 0.386 | 0.587 | 0.591 | -5.85% |
| INDUSTRIALS | XLI | industrials_and_defense | 5.62% | 2.08% | -10.13% | 23.47% | -8.86% | 0.476 | 0.756 | 0.937 | -9.08% |
| ENERGY | XLE | energy | 8.31% | 1.46% | 12.75% | 26.74% | -18.65% | -0.199 | -0.098 | -0.149 | -11.53% |
| MATERIALS | XLB | materials_and_mining | 3.70% | -2.38% | -1.91% | 21.01% | -11.06% | 0.124 | 0.566 | 0.690 | -7.76% |
| UTILITIES | XLU | rate_sensitive_defensive | 4.16% | -1.12% | -3.43% | 15.52% | -6.36% | -0.272 | 0.167 | 0.169 | -6.53% |
| REAL_ESTATE | XLRE | rate_sensitive_defensive | 3.00% | 3.06% | -1.60% | 15.73% | -5.90% | 0.462 | 0.316 | 0.297 | -1.22% |
| INTERMEDIATE_TREASURY | IEF | rates_and_duration | -0.77% | -2.28% | -0.26% | 6.03% | -2.10% | 0.131 | 0.084 | 0.028 | -3.89% |
| LONG_TREASURY | TLT | rates_and_duration | -1.75% | -3.42% | -3.22% | 10.99% | -3.15% | 0.079 | 0.099 | 0.063 | -8.19% |
| TIPS | TIP | rates_and_duration | -0.22% | -2.14% | -0.39% | 4.11% | -1.84% | 0.293 | 0.052 | 0.012 | -2.46% |
| INVESTMENT_GRADE_CREDIT | LQD | credit | -0.15% | -2.01% | -1.76% | 5.47% | -1.84% | -0.460 | 0.316 | 0.113 | -3.62% |
| HIGH_YIELD_CREDIT | HYG | credit | 0.71% | -1.36% | -0.43% | 3.75% | -1.54% | -0.233 | 0.700 | 0.175 | -2.16% |
| AGGREGATE_BONDS | AGG | rates_and_duration | -0.47% | -2.17% | 0.06% | 4.57% | -1.58% | 0.726 | 0.188 | 0.051 | -2.30% |
| DEVELOPED_EX_US | VEA | international_equity | 4.14% | 0.48% | -6.22% | 19.67% | -11.44% | 1.191 | 0.825 | 1.008 | -8.68% |
| EMERGING_MARKETS | VWO | international_equity | 1.56% | -2.25% | -7.36% | 24.74% | -16.50% | 1.675 | 0.857 | 1.113 | -12.89% |
| EUROPE | VGK | international_equity | 4.08% | -0.76% | -2.10% | 17.80% | -8.85% | 0.354 | 0.736 | 0.802 | -7.91% |
| JAPAN | EWJ | international_equity | 5.17% | 1.80% | -5.56% | 25.46% | -16.00% | -0.284 | 0.800 | 1.174 | -9.17% |
| CHINA | MCHI | international_equity | 3.07% | -0.17% | -5.93% | 19.42% | -12.87% | 0.017 | 0.496 | 0.614 | -24.93% |
| INDIA | INDA | international_equity | -1.02% | -1.78% | 6.87% | 15.26% | -4.81% | 0.151 | 0.386 | 0.399 | -4.22% |
| GOLD | IAU | precious_metals | -1.15% | -2.55% | -8.38% | 26.81% | -17.89% | 0.534 | 0.395 | 0.748 | -33.11% |
| BROAD_COMMODITIES | PDBC | non_energy_commodities | 2.29% | -1.05% | 8.96% | 17.76% | -16.69% | 0.946 | -0.170 | -0.233 | -13.98% |
| SEMICONDUCTORS | SMH | technology_and_growth | 4.76% | -3.59% | -26.35% | 66.46% | -36.89% | -0.094 | 0.809 | 2.525 | -32.30% |
| SOFTWARE | IGV | technology_and_growth | 5.80% | 6.73% | 13.78% | 32.36% | -18.65% | -0.599 | 0.537 | 1.159 | -8.07% |
| BROAD_AI_TECH | AIQ | technology_and_growth | 6.53% | 6.21% | -13.10% | 37.03% | -23.91% | -0.355 | 0.867 | 1.786 | -15.33% |
| AUTONOMOUS_ROBOTICS | ARKQ | technology_and_growth | 7.52% | 6.73% | -19.10% | 45.41% | -28.53% | 0.414 | 0.816 | 1.949 | -25.56% |
| CYBERSECURITY | CIBR | technology_and_growth | 8.94% | 22.65% | 14.81% | 42.31% | -17.26% | 1.587 | 0.527 | 1.149 | 0.00% |
| SOLAR | TAN | clean_energy | 3.13% | 6.02% | -37.47% | 42.28% | -25.81% | -0.289 | 0.642 | 1.614 | -48.30% |
| METALS_MINING | XME | materials_and_mining | 10.08% | 3.32% | -20.33% | 40.13% | -25.87% | -0.225 | 0.662 | 1.633 | -32.46% |
| EQUAL_WEIGHT_SP500 | RSP | diversified_us_equity | 3.79% | -0.10% | 2.27% | 16.39% | -7.12% | 0.196 | 0.804 | 0.658 | -2.89% |
| BIOTECH | XBI | healthcare_and_biotech | 0.41% | 4.77% | -1.53% | 35.53% | -11.89% | -0.561 | 0.526 | 1.039 | -7.32% |
| REGIONAL_BANKS | KRE | financials | 1.56% | -13.59% | -5.07% | 18.88% | -18.74% | 2.290 | 0.421 | 0.544 | -20.65% |
| AEROSPACE_DEFENSE | ITA | industrials_and_defense | 7.40% | 8.12% | -11.96% | 26.06% | -9.65% | -0.685 | 0.582 | 0.909 | -10.54% |
| CANADA | EWC | international_equity | 4.06% | 1.46% | -1.06% | 18.65% | -11.24% | 0.798 | 0.693 | 0.691 | -7.15% |
| UNITED_KINGDOM | EWU | international_equity | 4.23% | 0.49% | 0.61% | 17.79% | -8.56% | 0.202 | 0.589 | 0.614 | -5.53% |
| AUSTRALIA | EWA | international_equity | 5.43% | -0.99% | -1.15% | 18.13% | -12.65% | 0.066 | 0.663 | 0.801 | -9.63% |
| SOUTH_KOREA | EWY | international_equity | 3.08% | 4.46% | -32.40% | 61.96% | -35.76% | -0.491 | 0.685 | 2.739 | -34.08% |
| TAIWAN | EWT | international_equity | -0.45% | -8.04% | -14.53% | 68.36% | -36.64% | 0.620 | 0.817 | 2.346 | -29.75% |
| BRAZIL | EWZ | international_equity | 5.04% | 5.49% | -13.06% | 57.60% | -34.45% | -0.064 | 0.380 | 0.878 | -27.81% |
| MEXICO | EWW | international_equity | 5.97% | -2.68% | -2.30% | 19.97% | -12.26% | -0.095 | 0.507 | 0.718 | -9.75% |
| SOUTH_AFRICA | EZA | international_equity | 4.35% | 1.19% | -5.11% | 31.49% | -18.69% | -0.027 | 0.609 | 1.314 | -23.73% |
| MORTGAGE_BACKED_BONDS | MBB | rates_and_duration | -0.57% | -2.07% | -0.26% | 5.68% | -1.89% | -0.057 | 0.182 | 0.059 | -2.37% |
| MUNICIPAL_BONDS | MUB | rates_and_duration | -0.88% | -3.59% | -0.85% | 5.47% | -2.83% | 0.911 | 0.240 | 0.062 | -4.04% |
| EMERGING_MARKET_BONDS | EMB | credit | 0.37% | -1.86% | -2.57% | 6.09% | -2.83% | -0.152 | 0.618 | 0.243 | -4.08% |
| INTERNATIONAL_BONDS | BNDX | rates_and_duration | -0.61% | -1.24% | 0.58% | 3.08% | -0.99% | 0.554 | 0.325 | 0.080 | -0.76% |
| SILVER | SLV | precious_metals | -1.02% | -4.71% | -24.30% | 47.57% | -36.64% | 0.403 | 0.435 | 1.762 | -64.15% |
| COPPER | CPER | non_energy_commodities | 3.06% | -5.53% | -7.18% | 25.87% | -22.58% | -0.816 | 0.559 | 1.043 | -21.26% |
| AGRICULTURE | DBA | non_energy_commodities | 3.36% | -0.46% | -1.13% | 10.66% | -10.64% | -0.325 | 0.111 | 0.078 | -9.64% |
| OIL | USO | energy | 3.88% | 1.07% | 23.39% | 42.33% | -24.86% | -1.325 | -0.348 | -1.145 | -18.91% |
| US_DOLLAR | UUP | currencies | -0.12% | 0.29% | 5.96% | 5.69% | -0.79% | 0.656 | -0.254 | -0.092 | -0.12% |
| EURO | FXE | currencies | 0.05% | -4.04% | -2.32% | 6.02% | -6.13% | -0.250 | 0.250 | 0.092 | -10.61% |
| YEN | FXY | currencies | 0.18% | -3.88% | 3.12% | 5.35% | -3.34% | -0.285 | 0.129 | 0.064 | -6.25% |
| BITCOIN_ETF | IBIT | crypto_assets | 7.71% | -24.97% | 4.67% | 48.42% | -49.01% | 1.665 | 0.508 | 1.508 | -51.89% |
| ETHEREUM_ETF | ETHA | crypto_assets | 12.52% | -13.76% | 12.10% | 53.10% | -50.11% | -0.239 | 0.526 | 1.981 | -55.18% |
