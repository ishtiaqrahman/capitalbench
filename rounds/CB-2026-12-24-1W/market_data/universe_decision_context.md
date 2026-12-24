# Full-Universe Horizon-Specific Decision Context

Profile: weekly. All values stop at the requested close and are sorted by frozen option order, not performance.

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
| active_return_dispersion_5s | 3.06% |

## Option Decision Context

| option_id | symbol | economic_exposure_cluster | return_3s | active_return_5s | prior_16s_active_return | volatility_21s | max_drawdown_21s | volume_zscore_5v60 | corr_spy_63s | beta_spy_63s | distance_52w_high |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CASH |  | capital_preservation | 0.00% | -5.84% | 3.62% | 0.00% | 0.00% | 0.000 |  | 0.000 |  |
| SHORT_TREASURY | BIL | capital_preservation | 0.03% | -5.77% | 3.88% | 0.19% | 0.00% | 0.489 | -0.029 | -0.000 | 0.00% |
| SP500 | SPY | diversified_us_equity | 0.97% | 0.00% | 0.00% | 20.72% | -6.85% | 0.448 | 1.000 | 1.000 | -5.43% |
| TOTAL_US_MARKET | VTI | diversified_us_equity | 0.96% | -0.19% | 0.40% | 20.42% | -6.74% | -0.026 | 0.998 | 0.982 | -5.24% |
| NASDAQ100 | QQQ | technology_and_growth | 0.08% | 0.34% | 1.76% | 29.85% | -6.79% | 0.014 | 0.960 | 1.455 | -10.69% |
| LARGE_GROWTH | IWF | technology_and_growth | 0.59% | 0.99% | 0.46% | 30.05% | -7.88% | 0.727 | 0.963 | 1.484 | -12.05% |
| LARGE_VALUE | IWD | diversified_us_equity | 1.39% | -1.11% | 0.19% | 15.60% | -6.02% | 0.732 | 0.845 | 0.579 | -3.79% |
| MID_CAP | IJH | diversified_us_equity | 0.55% | -2.70% | 1.91% | 18.00% | -6.61% | 0.275 | 0.891 | 0.803 | -8.28% |
| SMALL_CAP | IWM | diversified_us_equity | -0.01% | -2.66% | 1.31% | 18.74% | -6.98% | -0.159 | 0.895 | 0.890 | -11.97% |
| SMALL_VALUE | IWN | diversified_us_equity | 0.53% | -2.57% | -1.57% | 17.05% | -8.03% | 0.240 | 0.814 | 0.663 | -11.91% |
| DIVIDEND | SCHD | diversified_us_equity | 0.94% | -1.80% | 0.84% | 16.83% | -6.74% | 0.549 | 0.519 | 0.374 | -3.94% |
| LOW_VOL | SPLV | diversified_us_equity | 1.47% | -2.77% | -0.51% | 13.30% | -6.30% | 0.126 | 0.375 | 0.233 | -3.43% |
| MOMENTUM | MTUM | diversified_us_equity | -0.04% | -1.27% | 4.57% | 32.01% | -7.46% | -0.012 | 0.869 | 1.519 | -21.63% |
| TECHNOLOGY | XLK | technology_and_growth | -0.72% | 0.88% | 0.02% | 39.68% | -9.03% | -0.123 | 0.930 | 1.804 | -17.30% |
| COMMUNICATIONS | XLC | technology_and_growth | 2.63% | 1.69% | 8.64% | 21.27% | -3.36% | -0.107 | 0.680 | 0.707 | -1.69% |
| CONSUMER_DISCRETIONARY | XLY | consumer_cyclical | 0.84% | -1.13% | 0.54% | 18.13% | -6.66% | -0.389 | 0.811 | 0.851 | -4.11% |
| CONSUMER_STAPLES | XLP | consumer_defensive | 0.15% | -4.07% | 0.68% | 15.14% | -5.35% | -0.415 | 0.059 | 0.049 | -3.68% |
| HEALTHCARE | XLV | healthcare_and_biotech | 1.37% | -3.49% | 1.90% | 18.27% | -5.12% | -0.196 | 0.370 | 0.328 | -4.84% |
| FINANCIALS | XLF | financials | 1.50% | -1.02% | -0.84% | 17.12% | -7.69% | -0.213 | 0.699 | 0.584 | -5.85% |
| INDUSTRIALS | XLI | industrials_and_defense | 1.89% | -0.22% | 2.17% | 22.95% | -7.61% | -0.334 | 0.858 | 0.911 | -9.08% |
| ENERGY | XLE | energy | 3.15% | 2.47% | -0.86% | 26.76% | -10.50% | -0.014 | 0.196 | 0.237 | -11.53% |
| MATERIALS | XLB | materials_and_mining | 1.54% | -2.14% | -0.31% | 23.09% | -8.84% | -0.461 | 0.681 | 0.647 | -7.76% |
| UTILITIES | XLU | rate_sensitive_defensive | 1.71% | -1.68% | 0.48% | 15.97% | -6.36% | -0.853 | 0.392 | 0.275 | -6.53% |
| REAL_ESTATE | XLRE | rate_sensitive_defensive | 1.75% | -2.84% | 5.62% | 11.86% | -2.23% | -0.418 | 0.453 | 0.322 | -1.22% |
| INTERMEDIATE_TREASURY | IEF | rates_and_duration | -0.22% | -6.61% | 4.12% | 5.78% | -1.48% | -0.642 | -0.409 | -0.112 | -3.89% |
| LONG_TREASURY | TLT | rates_and_duration | -0.56% | -7.59% | 3.96% | 11.16% | -2.59% | -0.629 | -0.307 | -0.153 | -8.19% |
| TIPS | TIP | rates_and_duration | 0.01% | -6.06% | 3.72% | 3.79% | -1.13% | 0.398 | -0.413 | -0.077 | -2.46% |
| INVESTMENT_GRADE_CREDIT | LQD | credit | -0.16% | -5.99% | 3.78% | 4.15% | -0.96% | -0.502 | -0.078 | -0.019 | -3.62% |
| HIGH_YIELD_CREDIT | HYG | credit | 0.21% | -5.13% | 3.56% | 2.77% | -0.52% | -0.595 | 0.639 | 0.108 | -2.16% |
| AGGREGATE_BONDS | AGG | rates_and_duration | -0.17% | -6.31% | 3.93% | 4.15% | -1.03% | 0.421 | -0.294 | -0.061 | -2.30% |
| DEVELOPED_EX_US | VEA | international_equity | 2.01% | -1.70% | 2.03% | 17.69% | -5.86% | 1.859 | 0.910 | 0.810 | -8.68% |
| EMERGING_MARKETS | VWO | international_equity | -0.53% | -4.28% | 1.85% | 21.63% | -6.46% | 1.298 | 0.913 | 1.022 | -12.89% |
| EUROPE | VGK | international_equity | 2.44% | -1.76% | 0.90% | 15.61% | -5.38% | 0.054 | 0.729 | 0.587 | -7.91% |
| JAPAN | EWJ | international_equity | 1.37% | -0.66% | 2.32% | 21.70% | -7.10% | -0.514 | 0.932 | 1.073 | -9.17% |
| CHINA | MCHI | international_equity | 1.90% | -2.77% | 2.42% | 17.49% | -3.10% | -0.404 | 0.453 | 0.398 | -24.93% |
| INDIA | INDA | international_equity | -1.25% | -6.86% | 4.88% | 12.30% | -2.19% | 0.348 | -0.039 | -0.027 | -4.22% |
| GOLD | IAU | precious_metals | -0.82% | -6.99% | 4.23% | 25.60% | -6.49% | -0.077 | 0.487 | 0.590 | -33.11% |
| BROAD_COMMODITIES | PDBC | non_energy_commodities | 0.33% | -3.55% | 2.33% | 16.50% | -5.60% | 2.420 | 0.057 | 0.046 | -13.98% |
| SEMICONDUCTORS | SMH | technology_and_growth | -3.77% | -1.08% | -2.44% | 65.58% | -12.70% | -0.085 | 0.871 | 2.618 | -32.30% |
| SOFTWARE | IGV | technology_and_growth | -0.81% | -0.04% | 6.39% | 30.16% | -6.48% | -0.266 | 0.782 | 1.144 | -8.07% |
| BROAD_AI_TECH | AIQ | technology_and_growth | 0.35% | 0.69% | 5.20% | 32.10% | -5.54% | -0.236 | 0.936 | 1.568 | -15.33% |
| AUTONOMOUS_ROBOTICS | ARKQ | technology_and_growth | -0.42% | 1.68% | 4.75% | 38.83% | -7.71% | 0.311 | 0.859 | 1.764 | -25.56% |
| CYBERSECURITY | CIBR | technology_and_growth | 1.59% | 3.10% | 18.05% | 44.04% | -6.64% | 1.047 | 0.632 | 1.210 | 0.00% |
| SOLAR | TAN | clean_energy | -1.24% | -2.71% | 8.37% | 37.16% | -8.06% | -0.406 | 0.695 | 1.330 | -48.30% |
| METALS_MINING | XME | materials_and_mining | 3.62% | 4.24% | -0.70% | 37.47% | -10.83% | 1.022 | 0.816 | 1.481 | -32.46% |
| EQUAL_WEIGHT_SP500 | RSP | diversified_us_equity | 0.85% | -2.05% | 1.81% | 15.53% | -5.68% | -0.357 | 0.847 | 0.628 | -2.89% |
| BIOTECH | XBI | healthcare_and_biotech | -0.81% | -5.43% | 9.97% | 32.19% | -5.84% | -0.309 | 0.611 | 0.982 | -7.32% |
| REGIONAL_BANKS | KRE | financials | 0.48% | -4.28% | -9.32% | 16.50% | -14.37% | 0.015 | 0.529 | 0.452 | -20.65% |
| AEROSPACE_DEFENSE | ITA | industrials_and_defense | 2.81% | 1.56% | 6.16% | 23.71% | -5.11% | -0.731 | 0.695 | 0.819 | -10.54% |
| CANADA | EWC | international_equity | 2.03% | -1.78% | 3.05% | 16.15% | -5.13% | -0.308 | 0.754 | 0.636 | -7.15% |
| UNITED_KINGDOM | EWU | international_equity | 2.69% | -1.61% | 1.96% | 17.01% | -6.82% | -0.154 | 0.569 | 0.457 | -5.53% |
| AUSTRALIA | EWA | international_equity | 3.13% | -0.41% | -0.56% | 20.58% | -9.28% | 0.134 | 0.724 | 0.594 | -9.63% |
| SOUTH_KOREA | EWY | international_equity | 1.56% | -2.75% | 6.90% | 55.24% | -12.75% | -0.385 | 0.801 | 2.244 | -34.08% |
| TAIWAN | EWT | international_equity | -4.54% | -6.29% | -1.98% | 60.12% | -16.68% | -0.225 | 0.882 | 2.726 | -29.75% |
| BRAZIL | EWZ | international_equity | 1.85% | -0.80% | 5.96% | 42.53% | -10.34% | -0.658 | 0.292 | 0.761 | -27.81% |
| MEXICO | EWW | international_equity | 3.15% | 0.13% | -2.64% | 21.58% | -8.13% | -0.691 | 0.413 | 0.373 | -9.75% |
| SOUTH_AFRICA | EZA | international_equity | 2.52% | -1.49% | 2.52% | 27.92% | -7.06% | 0.827 | 0.567 | 0.807 | -23.73% |
| MORTGAGE_BACKED_BONDS | MBB | rates_and_duration | -0.18% | -6.41% | 4.13% | 5.16% | -1.31% | -0.354 | -0.273 | -0.070 | -2.37% |
| MUNICIPAL_BONDS | MUB | rates_and_duration | -0.70% | -6.72% | 2.92% | 3.97% | -2.09% | 1.071 | -0.025 | -0.006 | -4.04% |
| EMERGING_MARKET_BONDS | EMB | credit | 0.23% | -5.47% | 3.40% | 4.22% | -1.08% | -0.956 | 0.488 | 0.135 | -4.08% |
| INTERNATIONAL_BONDS | BNDX | rates_and_duration | -0.39% | -6.45% | 5.01% | 3.48% | -0.76% | 1.224 | -0.189 | -0.026 | -0.76% |
| SILVER | SLV | precious_metals | -1.69% | -6.86% | 1.92% | 51.43% | -11.97% | -0.410 | 0.613 | 1.320 | -64.15% |
| COPPER | CPER | non_energy_commodities | 0.77% | -2.77% | -2.77% | 27.57% | -6.92% | -1.081 | 0.648 | 0.758 | -21.26% |
| AGRICULTURE | DBA | non_energy_commodities | 1.55% | -2.47% | 1.87% | 11.79% | -3.63% | -0.564 | 0.354 | 0.171 | -9.64% |
| OIL | USO | energy | 0.62% | -1.96% | 2.85% | 41.86% | -12.42% | -1.124 | -0.206 | -0.393 | -18.91% |
| US_DOLLAR | UUP | currencies | -0.08% | -5.95% | 6.04% | 6.69% | -0.60% | 0.295 | -0.031 | -0.008 | -0.12% |
| EURO | FXE | currencies | 0.07% | -5.79% | 1.54% | 7.39% | -2.81% | -0.358 | 0.059 | 0.016 | -10.61% |
| YEN | FXY | currencies | -0.02% | -5.66% | 1.57% | 3.96% | -2.05% | -0.226 | -0.224 | -0.054 | -6.25% |
| BITCOIN_ETF | IBIT | crypto_assets | 3.29% | 1.87% | -24.86% | 66.40% | -28.48% | 0.185 | 0.567 | 1.241 | -51.89% |
| ETHEREUM_ETF | ETHA | crypto_assets | 1.68% | 6.69% | -17.95% | 57.27% | -21.57% | -0.095 | 0.662 | 1.589 | -55.18% |
