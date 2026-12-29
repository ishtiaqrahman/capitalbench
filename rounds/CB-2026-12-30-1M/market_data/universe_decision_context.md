# Full-Universe Horizon-Specific Decision Context

Profile: monthly. All values stop at the requested close and are sorted by frozen option order, not performance.

Returns, volatility, and drawdown are descriptive context rather than forecasts. Active return is option return minus SPY return. The prior-window active return excludes the latest decision window so recent movement can be separated from the preceding trend.

No rank, recommendation, or composite buy score is included. Volume z-scores compare recent average reported volume with the immediately preceding baseline.

- Source: yahoo_chart_adjusted_close_and_reported_volume
- As-of date requested: 2026-12-29
- Failed options: 0

## Mechanical Market State

| metric | value |
| --- | --- |
| spy_return_5s | 0.65% |
| spy_return_21s | 1.42% |
| rsp_return_5s | 1.21% |
| rsp_return_21s | -0.08% |
| hyg_return_5s | 0.16% |
| hyg_return_21s | 0.64% |
| tlt_return_5s | -0.66% |
| tlt_return_21s | -1.45% |
| uup_return_5s | 0.77% |
| uup_return_21s | 0.67% |
| uso_return_5s | -3.49% |
| uso_return_21s | -3.37% |
| iau_return_5s | -2.13% |
| iau_return_21s | -2.98% |
| rsp_minus_spy_5s | 0.55% |
| rsp_minus_spy_21s | -1.50% |
| positive_asset_share_5s | 56.52% |
| positive_asset_share_21s | 36.23% |
| active_return_dispersion_5s |  |

## Option Decision Context

| option_id | symbol | economic_exposure_cluster | return_5s | active_return_21s | prior_105s_active_return | volatility_63s | max_drawdown_63s | volume_zscore_20v120 | corr_spy_252s | beta_spy_252s | distance_52w_high |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CASH |  | capital_preservation | 0.00% | -1.42% | 2.23% | 0.00% | 0.00% | 0.000 |  | 0.000 |  |
| SHORT_TREASURY | BIL | capital_preservation | 0.10% | -1.10% | 3.79% | 0.20% | -0.01% | 0.324 | -0.057 | -0.001 | 0.00% |
| SP500 | SPY | diversified_us_equity | 0.65% | 0.00% | 0.00% | 22.11% | -11.62% | 0.081 | 1.000 | 1.000 | -5.19% |
| TOTAL_US_MARKET | VTI | diversified_us_equity | 0.55% | -0.17% | -0.40% | 21.73% | -11.12% | 0.558 | 0.997 | 0.995 | -5.07% |
| NASDAQ100 | QQQ | technology_and_growth | -0.48% | 2.40% | -9.28% | 33.46% | -19.90% | 0.008 | 0.940 | 1.450 | -11.03% |
| LARGE_GROWTH | IWF | technology_and_growth | -0.61% | 2.06% | -9.66% | 34.09% | -21.26% | 2.179 | 0.944 | 1.388 | -12.45% |
| LARGE_VALUE | IWD | diversified_us_equity | 1.65% | -1.71% | 9.02% | 15.09% | -8.45% | 0.478 | 0.814 | 0.639 | -3.05% |
| MID_CAP | IJH | diversified_us_equity | 0.34% | -2.42% | -3.27% | 19.92% | -8.20% | 0.087 | 0.839 | 0.875 | -8.30% |
| SMALL_CAP | IWM | diversified_us_equity | -0.38% | -3.66% | -6.41% | 21.98% | -9.65% | -0.166 | 0.840 | 1.018 | -12.04% |
| SMALL_VALUE | IWN | diversified_us_equity | 0.72% | -5.62% | -2.75% | 18.00% | -11.95% | 1.208 | 0.756 | 0.773 | -11.46% |
| DIVIDEND | SCHD | diversified_us_equity | 2.28% | -2.61% | 15.61% | 15.90% | -8.03% | 1.238 | 0.373 | 0.295 | -2.66% |
| LOW_VOL | SPLV | diversified_us_equity | 2.25% | -3.93% | 7.90% | 13.84% | -6.30% | 0.108 | 0.171 | 0.125 | -2.51% |
| MOMENTUM | MTUM | diversified_us_equity | 0.22% | 5.46% | -23.67% | 38.61% | -25.70% | -0.337 | 0.798 | 1.601 | -21.35% |
| TECHNOLOGY | XLK | technology_and_growth | -1.36% | 2.58% | -13.61% | 42.87% | -26.23% | 0.247 | 0.882 | 1.799 | -17.55% |
| COMMUNICATIONS | XLC | technology_and_growth | 0.69% | 6.88% | 2.89% | 22.94% | -11.15% | -0.061 | 0.584 | 0.690 | -2.18% |
| CONSUMER_DISCRETIONARY | XLY | consumer_cyclical | 0.75% | -2.48% | 4.75% | 23.05% | -8.07% | -0.232 | 0.769 | 1.001 | -4.09% |
| CONSUMER_STAPLES | XLP | consumer_defensive | 2.27% | -4.16% | 14.53% | 18.32% | -5.35% | 0.172 | -0.003 | -0.003 | -2.74% |
| HEALTHCARE | XLV | healthcare_and_biotech | 2.05% | -2.38% | 18.77% | 19.65% | -7.26% | 0.128 | 0.261 | 0.285 | -3.81% |
| FINANCIALS | XLF | financials | 1.86% | -3.12% | 9.23% | 18.36% | -10.79% | 0.158 | 0.588 | 0.592 | -5.09% |
| INDUSTRIALS | XLI | industrials_and_defense | 1.43% | 1.07% | -8.15% | 23.35% | -8.86% | 0.075 | 0.756 | 0.937 | -8.78% |
| ENERGY | XLE | energy | 4.23% | 1.60% | 19.04% | 26.80% | -18.65% | -0.267 | -0.098 | -0.149 | -9.27% |
| MATERIALS | XLB | materials_and_mining | 2.31% | -4.79% | 5.30% | 20.98% | -11.06% | -0.141 | 0.567 | 0.690 | -6.51% |
| UTILITIES | XLU | rate_sensitive_defensive | 1.75% | -0.92% | -0.61% | 15.36% | -6.36% | -0.389 | 0.169 | 0.170 | -6.00% |
| REAL_ESTATE | XLRE | rate_sensitive_defensive | 2.12% | 1.22% | 3.32% | 15.89% | -5.90% | 0.188 | 0.318 | 0.301 | -0.70% |
| INTERMEDIATE_TREASURY | IEF | rates_and_duration | -0.23% | -1.98% | 0.83% | 5.91% | -2.10% | 0.042 | 0.084 | 0.028 | -4.15% |
| LONG_TREASURY | TLT | rates_and_duration | -0.66% | -2.87% | -1.85% | 10.81% | -3.15% | -0.138 | 0.097 | 0.061 | -8.70% |
| TIPS | TIP | rates_and_duration | -0.04% | -2.26% | 0.60% | 4.05% | -1.84% | 0.057 | 0.040 | 0.009 | -3.07% |
| INVESTMENT_GRADE_CREDIT | LQD | credit | -0.18% | -1.73% | -0.48% | 5.27% | -1.84% | -0.682 | 0.315 | 0.113 | -3.85% |
| HIGH_YIELD_CREDIT | HYG | credit | 0.16% | -0.78% | 0.41% | 3.66% | -1.54% | -0.426 | 0.701 | 0.175 | -2.06% |
| AGGREGATE_BONDS | AGG | rates_and_duration | -0.09% | -1.73% | 1.17% | 4.45% | -1.58% | 0.862 | 0.188 | 0.051 | -2.45% |
| DEVELOPED_EX_US | VEA | international_equity | 1.03% | -2.71% | -3.70% | 19.85% | -10.62% | 1.284 | 0.813 | 0.998 | -10.34% |
| EMERGING_MARKETS | VWO | international_equity | -1.30% | -4.84% | -7.00% | 25.07% | -16.50% | 1.694 | 0.843 | 1.101 | -14.83% |
| EUROPE | VGK | international_equity | 1.42% | -2.79% | -0.50% | 17.99% | -8.85% | 0.241 | 0.730 | 0.798 | -8.85% |
| JAPAN | EWJ | international_equity | 0.25% | -0.35% | -2.27% | 24.96% | -16.00% | -0.430 | 0.799 | 1.171 | -9.36% |
| CHINA | MCHI | international_equity | -0.28% | -2.96% | -3.73% | 19.64% | -12.43% | -0.215 | 0.499 | 0.619 | -25.98% |
| INDIA | INDA | international_equity | -2.09% | -3.75% | 9.07% | 14.94% | -3.54% | -0.091 | 0.385 | 0.397 | -5.54% |
| GOLD | IAU | precious_metals | -2.13% | -4.40% | -7.00% | 25.72% | -16.03% | 0.097 | 0.396 | 0.749 | -34.53% |
| BROAD_COMMODITIES | PDBC | non_energy_commodities | -2.77% | -4.57% | 13.00% | 17.56% | -16.82% | 1.193 | -0.170 | -0.233 | -16.24% |
| SEMICONDUCTORS | SMH | technology_and_growth | -4.70% | -0.25% | -30.68% | 66.41% | -36.89% | -0.223 | 0.807 | 2.518 | -33.44% |
| SOFTWARE | IGV | technology_and_growth | 0.05% | 5.89% | 9.88% | 32.41% | -18.65% | -0.714 | 0.538 | 1.161 | -7.11% |
| BROAD_AI_TECH | AIQ | technology_and_growth | -1.06% | 4.80% | -13.21% | 36.91% | -23.91% | -0.390 | 0.867 | 1.785 | -15.98% |
| AUTONOMOUS_ROBOTICS | ARKQ | technology_and_growth | -2.93% | 3.69% | -22.05% | 45.32% | -28.53% | 0.150 | 0.817 | 1.949 | -26.83% |
| CYBERSECURITY | CIBR | technology_and_growth | 2.24% | 22.14% | 10.96% | 42.09% | -17.26% | 1.675 | 0.528 | 1.150 | 0.00% |
| SOLAR | TAN | clean_energy | -0.13% | 2.87% | -35.13% | 41.93% | -25.81% | -0.479 | 0.644 | 1.614 | -47.73% |
| METALS_MINING | XME | materials_and_mining | 3.42% | 0.63% | -14.95% | 39.78% | -25.81% | -0.092 | 0.661 | 1.630 | -31.91% |
| EQUAL_WEIGHT_SP500 | RSP | diversified_us_equity | 1.21% | -1.50% | 5.25% | 16.39% | -7.12% | 0.012 | 0.805 | 0.659 | -2.30% |
| BIOTECH | XBI | healthcare_and_biotech | -2.15% | -3.81% | 2.39% | 35.53% | -11.89% | -0.761 | 0.526 | 1.039 | -8.75% |
| REGIONAL_BANKS | KRE | financials | 0.79% | -13.78% | -3.25% | 18.66% | -18.74% | 2.187 | 0.424 | 0.547 | -20.43% |
| AEROSPACE_DEFENSE | ITA | industrials_and_defense | 0.50% | 5.38% | -10.60% | 25.75% | -9.65% | -0.719 | 0.584 | 0.910 | -10.87% |
| CANADA | EWC | international_equity | 1.74% | -0.30% | 2.45% | 18.62% | -11.24% | 0.846 | 0.694 | 0.690 | -6.74% |
| UNITED_KINGDOM | EWU | international_equity | 1.81% | -1.76% | 3.75% | 17.86% | -8.56% | 0.260 | 0.590 | 0.615 | -5.49% |
| AUSTRALIA | EWA | international_equity | 2.49% | -2.26% | 1.23% | 18.17% | -12.67% | 0.148 | 0.665 | 0.800 | -9.15% |
| SOUTH_KOREA | EWY | international_equity | -2.00% | 2.46% | -30.48% | 61.55% | -35.76% | -0.593 | 0.684 | 2.732 | -35.61% |
| TAIWAN | EWT | international_equity | -3.22% | -4.07% | -17.95% | 68.39% | -36.64% | 0.383 | 0.816 | 2.342 | -28.48% |
| BRAZIL | EWZ | international_equity | 0.40% | -7.02% | -1.77% | 57.53% | -34.45% | -0.294 | 0.381 | 0.878 | -28.19% |
| MEXICO | EWW | international_equity | 2.28% | -3.30% | 0.22% | 19.66% | -12.27% | -0.240 | 0.507 | 0.715 | -9.59% |
| SOUTH_AFRICA | EZA | international_equity | -0.08% | -3.30% | -0.98% | 31.00% | -18.69% | -0.099 | 0.609 | 1.314 | -24.85% |
| MORTGAGE_BACKED_BONDS | MBB | rates_and_duration | -0.03% | -1.87% | 1.16% | 5.37% | -1.89% | -0.061 | 0.182 | 0.059 | -2.59% |
| MUNICIPAL_BONDS | MUB | rates_and_duration | 0.50% | -2.64% | 0.15% | 5.34% | -3.12% | 1.194 | 0.230 | 0.060 | -3.49% |
| EMERGING_MARKET_BONDS | EMB | credit | 0.01% | -2.01% | -1.14% | 5.82% | -2.83% | -0.501 | 0.619 | 0.243 | -4.32% |
| INTERNATIONAL_BONDS | BNDX | rates_and_duration | -0.29% | -2.70% | 1.75% | 5.29% | -2.57% | 0.622 | 0.204 | 0.057 | -2.57% |
| SILVER | SLV | precious_metals | -2.16% | -7.31% | -24.09% | 46.56% | -33.60% | 0.032 | 0.440 | 1.760 | -64.89% |
| COPPER | CPER | non_energy_commodities | -1.04% | -4.31% | -9.62% | 25.55% | -22.54% | -0.883 | 0.567 | 1.042 | -22.04% |
| AGRICULTURE | DBA | non_energy_commodities | -1.28% | -6.28% | 2.53% | 10.77% | -11.79% | -0.572 | 0.101 | 0.071 | -13.70% |
| OIL | USO | energy | -3.49% | -4.79% | 31.66% | 41.08% | -24.86% | -1.325 | -0.348 | -1.144 | -21.47% |
| US_DOLLAR | UUP | currencies | 0.77% | -0.75% | 6.84% | 7.89% | -2.69% | 0.662 | -0.245 | -0.098 | -1.90% |
| EURO | FXE | currencies | -0.63% | -4.18% | -1.62% | 6.12% | -6.01% | -0.246 | 0.253 | 0.093 | -10.99% |
| YEN | FXY | currencies | -0.71% | -3.49% | 4.00% | 4.95% | -3.75% | -0.483 | 0.128 | 0.063 | -6.81% |
| BITCOIN_ETF | IBIT | crypto_assets | 7.28% | -21.36% | 3.94% | 50.04% | -49.01% | 1.617 | 0.511 | 1.527 | -51.10% |
| ETHEREUM_ETF | ETHA | crypto_assets | 4.30% | -9.66% | 8.09% | 53.68% | -50.11% | -0.308 | 0.529 | 1.992 | -54.87% |
