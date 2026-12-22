# Full-Universe Horizon-Specific Decision Context

Profile: weekly. All values stop at the requested close and are sorted by frozen option order, not performance.

Returns, volatility, and drawdown are descriptive context rather than forecasts. Active return is option return minus SPY return. The prior-window active return excludes the latest decision window so recent movement can be separated from the preceding trend.

No rank, recommendation, or composite buy score is included. Volume z-scores compare recent average reported volume with the immediately preceding baseline.

- Source: yahoo_chart_adjusted_close_and_reported_volume
- As-of date requested: 2026-12-21
- Failed options: 0

## Mechanical Market State

| metric | value |
| --- | --- |
| spy_return_5s | 5.22% |
| spy_return_21s | 2.51% |
| rsp_return_5s | 2.55% |
| rsp_return_21s | 1.88% |
| hyg_return_5s | 0.63% |
| hyg_return_21s | 0.59% |
| tlt_return_5s | -2.47% |
| tlt_return_21s | 0.34% |
| uup_return_5s | -2.01% |
| uup_return_21s | 0.20% |
| uso_return_5s | 6.46% |
| uso_return_21s | -0.11% |
| iau_return_5s | -1.19% |
| iau_return_21s | -1.12% |
| rsp_minus_spy_5s | -2.67% |
| rsp_minus_spy_21s | -0.64% |
| positive_asset_share_5s | 73.91% |
| positive_asset_share_21s | 66.67% |
| active_return_dispersion_5s | 3.58% |

## Option Decision Context

| option_id | symbol | economic_exposure_cluster | return_3s | active_return_5s | prior_16s_active_return | volatility_21s | max_drawdown_21s | volume_zscore_5v60 | corr_spy_63s | beta_spy_63s | distance_52w_high |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CASH |  | capital_preservation | 0.00% | -5.22% | 2.58% | 0.00% | 0.00% | 0.000 |  | 0.000 |  |
| SHORT_TREASURY | BIL | capital_preservation | 0.04% | -5.16% | 2.85% | 0.18% | 0.00% | 0.205 | -0.018 | -0.000 | 0.00% |
| SP500 | SPY | diversified_us_equity | 5.42% | 0.00% | 0.00% | 29.40% | -6.85% | 1.064 | 1.000 | 1.000 | -5.80% |
| TOTAL_US_MARKET | VTI | diversified_us_equity | 5.26% | -0.19% | 0.35% | 28.51% | -6.74% | 0.461 | 0.998 | 0.982 | -5.59% |
| NASDAQ100 | QQQ | technology_and_growth | 6.30% | 2.27% | 0.52% | 43.19% | -6.79% | 0.233 | 0.960 | 1.451 | -10.60% |
| LARGE_GROWTH | IWF | technology_and_growth | 6.99% | 2.76% | -0.06% | 45.96% | -7.88% | 2.031 | 0.963 | 1.481 | -11.91% |
| LARGE_VALUE | IWD | diversified_us_equity | 3.83% | -2.51% | 0.52% | 17.98% | -6.03% | 1.290 | 0.847 | 0.581 | -4.63% |
| MID_CAP | IJH | diversified_us_equity | 2.78% | -3.04% | 2.09% | 23.57% | -6.62% | 0.272 | 0.890 | 0.803 | -8.60% |
| SMALL_CAP | IWM | diversified_us_equity | 3.50% | -2.25% | 1.33% | 24.58% | -6.99% | 0.455 | 0.891 | 0.897 | -11.71% |
| SMALL_VALUE | IWN | diversified_us_equity | 3.06% | -3.52% | -1.02% | 20.35% | -8.04% | 0.989 | 0.811 | 0.669 | -12.10% |
| DIVIDEND | SCHD | diversified_us_equity | 3.08% | -3.56% | 1.69% | 17.54% | -6.74% | 1.425 | 0.520 | 0.377 | -4.83% |
| LOW_VOL | SPLV | diversified_us_equity | 1.76% | -4.83% | 0.41% | 13.39% | -6.30% | 0.039 | 0.379 | 0.237 | -4.65% |
| MOMENTUM | MTUM | diversified_us_equity | 4.71% | 1.57% | 1.62% | 43.20% | -7.46% | -0.164 | 0.867 | 1.513 | -21.53% |
| TECHNOLOGY | XLK | technology_and_growth | 7.86% | 5.00% | -2.09% | 56.15% | -9.03% | 0.195 | 0.930 | 1.796 | -16.41% |
| COMMUNICATIONS | XLC | technology_and_growth | 6.25% | 0.98% | 8.50% | 26.37% | -3.36% | 0.119 | 0.682 | 0.715 | -2.85% |
| CONSUMER_DISCRETIONARY | XLY | consumer_cyclical | 3.96% | -3.16% | 2.19% | 25.16% | -6.66% | -0.112 | 0.813 | 0.863 | -4.80% |
| CONSUMER_STAPLES | XLP | consumer_defensive | 0.48% | -6.24% | 1.67% | 14.94% | -5.35% | 0.167 | 0.061 | 0.051 | -4.90% |
| HEALTHCARE | XLV | healthcare_and_biotech | 1.38% | -5.01% | 3.11% | 18.61% | -5.12% | 0.523 | 0.370 | 0.330 | -5.74% |
| FINANCIALS | XLF | financials | 3.75% | -2.42% | -0.88% | 19.42% | -7.69% | 1.205 | 0.702 | 0.586 | -6.82% |
| INDUSTRIALS | XLI | industrials_and_defense | 4.48% | -2.05% | 3.07% | 28.62% | -7.61% | 0.440 | 0.855 | 0.905 | -10.06% |
| ENERGY | XLE | energy | 6.58% | -0.64% | -1.71% | 26.74% | -10.50% | 0.402 | 0.195 | 0.236 | -12.95% |
| MATERIALS | XLB | materials_and_mining | 2.74% | -4.91% | 1.93% | 26.75% | -8.84% | 0.082 | 0.676 | 0.646 | -8.62% |
| UTILITIES | XLU | rate_sensitive_defensive | 2.94% | -2.75% | 0.58% | 16.77% | -6.36% | -0.435 | 0.389 | 0.285 | -7.62% |
| REAL_ESTATE | XLRE | rate_sensitive_defensive | 1.39% | -3.32% | 4.12% | 12.57% | -2.23% | 0.016 | 0.453 | 0.328 | -2.76% |
| INTERMEDIATE_TREASURY | IEF | rates_and_duration | -0.80% | -6.29% | 4.25% | 6.62% | -1.49% | -0.283 | -0.357 | -0.105 | -3.93% |
| LONG_TREASURY | TLT | rates_and_duration | -1.64% | -7.70% | 5.46% | 12.26% | -2.58% | -0.171 | -0.272 | -0.145 | -8.09% |
| TIPS | TIP | rates_and_duration | -0.80% | -6.24% | 3.40% | 4.62% | -1.13% | -0.133 | -0.385 | -0.079 | -3.03% |
| INVESTMENT_GRADE_CREDIT | LQD | credit | -0.21% | -5.77% | 3.90% | 4.67% | -0.96% | -0.326 | -0.049 | -0.014 | -3.68% |
| HIGH_YIELD_CREDIT | HYG | credit | 0.66% | -4.59% | 2.53% | 3.03% | -0.52% | -0.296 | 0.610 | 0.112 | -2.21% |
| AGGREGATE_BONDS | AGG | rates_and_duration | -0.52% | -5.98% | 3.83% | 4.69% | -1.04% | 0.178 | -0.248 | -0.056 | -2.35% |
| DEVELOPED_EX_US | VEA | international_equity | 1.22% | -5.01% | 1.80% | 24.36% | -5.86% | 2.096 | 0.868 | 0.792 | -11.25% |
| EMERGING_MARKETS | VWO | international_equity | 0.61% | -4.29% | 2.14% | 33.64% | -6.46% | 1.030 | 0.879 | 1.004 | -13.70% |
| EUROPE | VGK | international_equity | 1.57% | -5.04% | 1.18% | 19.47% | -5.38% | 0.204 | 0.709 | 0.578 | -10.13% |
| JAPAN | EWJ | international_equity | 4.71% | -1.24% | 1.83% | 30.03% | -7.10% | -0.436 | 0.927 | 1.082 | -9.58% |
| CHINA | MCHI | international_equity | 1.92% | -4.02% | 2.15% | 20.50% | -3.12% | -0.319 | 0.453 | 0.403 | -25.77% |
| INDIA | INDA | international_equity | -0.30% | -6.46% | 5.06% | 14.41% | -1.83% | 0.172 | -0.035 | -0.024 | -3.52% |
| GOLD | IAU | precious_metals | -1.13% | -6.42% | 2.65% | 30.64% | -6.03% | -0.184 | 0.487 | 0.595 | -33.10% |
| BROAD_COMMODITIES | PDBC | non_energy_commodities | 2.59% | -2.07% | -1.19% | 17.02% | -5.74% | 0.686 | 0.053 | 0.043 | -13.86% |
| SEMICONDUCTORS | SMH | technology_and_growth | 8.07% | 7.38% | -4.71% | 90.58% | -12.70% | 0.017 | 0.874 | 2.603 | -30.16% |
| SOFTWARE | IGV | technology_and_growth | 6.85% | 3.74% | 2.47% | 36.82% | -6.48% | 0.235 | 0.774 | 1.138 | -7.15% |
| BROAD_AI_TECH | AIQ | technology_and_growth | 6.83% | 3.26% | 3.46% | 46.60% | -6.25% | 0.026 | 0.937 | 1.564 | -15.08% |
| AUTONOMOUS_ROBOTICS | ARKQ | technology_and_growth | 8.89% | 3.20% | 4.08% | 55.01% | -7.72% | 0.129 | 0.860 | 1.762 | -24.61% |
| CYBERSECURITY | CIBR | technology_and_growth | 8.75% | 7.15% | 11.62% | 49.65% | -6.64% | 1.244 | 0.625 | 1.199 | 0.00% |
| SOLAR | TAN | clean_energy | 4.40% | -0.40% | 3.34% | 47.45% | -8.06% | -0.408 | 0.688 | 1.344 | -47.67% |
| METALS_MINING | XME | materials_and_mining | 7.30% | 0.64% | -0.81% | 47.55% | -10.83% | 0.690 | 0.818 | 1.485 | -34.17% |
| EQUAL_WEIGHT_SP500 | RSP | diversified_us_equity | 3.18% | -2.67% | 1.91% | 19.20% | -5.68% | 0.131 | 0.845 | 0.629 | -3.46% |
| BIOTECH | XBI | healthcare_and_biotech | 1.04% | -3.79% | 10.74% | 36.95% | -5.84% | -0.151 | 0.606 | 0.996 | -6.74% |
| REGIONAL_BANKS | KRE | financials | 1.04% | -5.84% | -8.56% | 18.13% | -14.37% | 1.925 | 0.526 | 0.452 | -21.06% |
| AEROSPACE_DEFENSE | ITA | industrials_and_defense | 6.49% | -2.44% | 9.25% | 28.41% | -5.11% | -0.482 | 0.691 | 0.813 | -11.31% |
| CANADA | EWC | international_equity | 2.74% | -3.23% | 2.66% | 20.00% | -5.13% | -0.214 | 0.751 | 0.643 | -8.33% |
| UNITED_KINGDOM | EWU | international_equity | 2.44% | -5.42% | 3.63% | 18.55% | -6.83% | 0.274 | 0.572 | 0.461 | -7.17% |
| AUSTRALIA | EWA | international_equity | 3.44% | -4.47% | 1.03% | 21.87% | -9.30% | 1.043 | 0.717 | 0.602 | -11.36% |
| SOUTH_KOREA | EWY | international_equity | 3.14% | -1.96% | 6.20% | 71.60% | -13.09% | 0.175 | 0.800 | 2.250 | -34.30% |
| TAIWAN | EWT | international_equity | 5.03% | 3.01% | -1.46% | 94.71% | -16.92% | 0.165 | 0.889 | 2.744 | -26.10% |
| BRAZIL | EWZ | international_equity | 4.69% | -0.83% | 3.66% | 44.97% | -10.81% | -0.570 | 0.295 | 0.771 | -28.48% |
| MEXICO | EWW | international_equity | 3.79% | -3.56% | -1.45% | 20.98% | -8.14% | 0.069 | 0.421 | 0.382 | -11.61% |
| SOUTH_AFRICA | EZA | international_equity | 2.82% | -3.32% | 4.27% | 34.04% | -7.06% | -0.182 | 0.560 | 0.816 | -24.78% |
| MORTGAGE_BACKED_BONDS | MBB | rates_and_duration | -0.76% | -6.21% | 4.12% | 5.79% | -1.31% | -0.259 | -0.231 | -0.065 | -2.56% |
| MUNICIPAL_BONDS | MUB | rates_and_duration | -0.82% | -5.90% | 2.34% | 4.23% | -1.94% | 0.658 | -0.031 | -0.008 | -3.97% |
| EMERGING_MARKET_BONDS | EMB | credit | 0.10% | -5.17% | 2.82% | 5.42% | -1.08% | -0.826 | 0.474 | 0.140 | -4.33% |
| INTERNATIONAL_BONDS | BNDX | rates_and_duration | -2.14% | -7.47% | 4.80% | 8.52% | -2.31% | 0.905 | -0.288 | -0.071 | -2.29% |
| SILVER | SLV | precious_metals | -0.92% | -4.83% | -2.19% | 59.34% | -11.20% | -0.326 | 0.612 | 1.329 | -64.11% |
| COPPER | CPER | non_energy_commodities | 3.13% | -1.51% | -4.21% | 30.49% | -6.92% | -0.763 | 0.648 | 0.765 | -21.22% |
| AGRICULTURE | DBA | non_energy_commodities | 0.00% | -6.37% | 2.08% | 11.78% | -3.63% | 0.207 | 0.306 | 0.145 | -12.58% |
| OIL | USO | energy | 4.23% | 1.24% | -3.59% | 41.53% | -12.42% | -1.282 | -0.199 | -0.380 | -18.63% |
| US_DOLLAR | UUP | currencies | -2.66% | -7.24% | 4.84% | 11.68% | -2.66% | 0.532 | -0.068 | -0.024 | -2.66% |
| EURO | FXE | currencies | 0.26% | -5.65% | 0.53% | 7.52% | -2.81% | 0.008 | 0.074 | 0.020 | -10.43% |
| YEN | FXY | currencies | 0.28% | -5.22% | 1.30% | 5.09% | -2.33% | -0.170 | -0.203 | -0.051 | -6.15% |
| BITCOIN_ETF | IBIT | crypto_assets | 2.06% | -9.14% | -22.45% | 67.67% | -29.42% | 0.144 | 0.593 | 1.258 | -54.42% |
| ETHEREUM_ETF | ETHA | crypto_assets | 8.63% | -2.53% | -16.02% | 69.94% | -23.05% | -0.119 | 0.678 | 1.611 | -56.73% |
