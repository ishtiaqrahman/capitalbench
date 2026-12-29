# Full-Universe Horizon-Specific Decision Context

Profile: weekly. All values stop at the requested close and are sorted by frozen option order, not performance.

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
| active_return_dispersion_5s | 1.95% |

## Option Decision Context

| option_id | symbol | economic_exposure_cluster | return_3s | active_return_5s | prior_16s_active_return | volatility_21s | max_drawdown_21s | volume_zscore_5v60 | corr_spy_63s | beta_spy_63s | distance_52w_high |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CASH |  | capital_preservation | 0.00% | -0.65% | -0.76% | 0.00% | 0.00% | 0.000 |  | 0.000 |  |
| SHORT_TREASURY | BIL | capital_preservation | 0.08% | -0.56% | -0.53% | 0.19% | 0.00% | -0.318 | -0.024 | -0.000 | 0.00% |
| SP500 | SPY | diversified_us_equity | 0.25% | 0.00% | 0.00% | 20.08% | -6.85% | -0.732 | 1.000 | 1.000 | -5.19% |
| TOTAL_US_MARKET | VTI | diversified_us_equity | 0.18% | -0.11% | -0.06% | 19.66% | -6.74% | -0.168 | 0.998 | 0.982 | -5.07% |
| NASDAQ100 | QQQ | technology_and_growth | -0.38% | -1.14% | 3.57% | 27.50% | -6.79% | -0.926 | 0.960 | 1.453 | -11.03% |
| LARGE_GROWTH | IWF | technology_and_growth | -0.45% | -1.26% | 3.35% | 28.47% | -7.88% | -0.091 | 0.963 | 1.484 | -12.45% |
| LARGE_VALUE | IWD | diversified_us_equity | 0.78% | 1.00% | -2.67% | 15.11% | -6.03% | -0.312 | 0.846 | 0.578 | -3.05% |
| MID_CAP | IJH | diversified_us_equity | -0.01% | -0.32% | -2.10% | 17.03% | -6.62% | -0.755 | 0.890 | 0.802 | -8.30% |
| SMALL_CAP | IWM | diversified_us_equity | -0.07% | -1.03% | -2.63% | 17.41% | -6.99% | -1.587 | 0.895 | 0.890 | -12.04% |
| SMALL_VALUE | IWN | diversified_us_equity | 0.52% | 0.07% | -5.65% | 15.92% | -8.04% | -0.847 | 0.814 | 0.663 | -11.46% |
| DIVIDEND | SCHD | diversified_us_equity | 1.33% | 1.63% | -4.15% | 15.41% | -6.74% | -0.509 | 0.519 | 0.373 | -2.66% |
| LOW_VOL | SPLV | diversified_us_equity | 0.95% | 1.60% | -5.41% | 12.75% | -6.30% | -0.864 | 0.379 | 0.237 | -2.51% |
| MOMENTUM | MTUM | diversified_us_equity | 0.36% | -0.43% | 5.88% | 27.69% | -7.46% | -0.524 | 0.868 | 1.517 | -21.35% |
| TECHNOLOGY | XLK | technology_and_growth | -0.31% | -2.01% | 4.67% | 36.56% | -9.03% | -0.976 | 0.929 | 1.802 | -17.55% |
| COMMUNICATIONS | XLC | technology_and_growth | -0.51% | 0.03% | 6.80% | 21.74% | -3.36% | -1.208 | 0.689 | 0.715 | -2.18% |
| CONSUMER_DISCRETIONARY | XLY | consumer_cyclical | 0.03% | 0.09% | -2.56% | 16.52% | -6.66% | -1.295 | 0.812 | 0.846 | -4.09% |
| CONSUMER_STAPLES | XLP | consumer_defensive | 0.98% | 1.61% | -5.66% | 13.95% | -5.35% | -1.603 | 0.062 | 0.052 | -2.74% |
| HEALTHCARE | XLV | healthcare_and_biotech | 1.08% | 1.40% | -3.71% | 15.19% | -5.12% | -1.354 | 0.375 | 0.333 | -3.81% |
| FINANCIALS | XLF | financials | 0.81% | 1.20% | -4.25% | 16.56% | -7.69% | -1.557 | 0.700 | 0.581 | -5.09% |
| INDUSTRIALS | XLI | industrials_and_defense | 0.33% | 0.77% | 0.29% | 22.25% | -7.61% | -1.626 | 0.858 | 0.906 | -8.78% |
| ENERGY | XLE | energy | 2.55% | 3.57% | -1.92% | 26.68% | -10.50% | -0.965 | 0.201 | 0.244 | -9.27% |
| MATERIALS | XLB | materials_and_mining | 1.36% | 1.66% | -6.32% | 20.92% | -8.84% | -1.422 | 0.681 | 0.646 | -6.51% |
| UTILITIES | XLU | rate_sensitive_defensive | 0.55% | 1.10% | -1.99% | 16.10% | -6.36% | -1.448 | 0.397 | 0.276 | -6.00% |
| REAL_ESTATE | XLRE | rate_sensitive_defensive | 0.52% | 1.46% | -0.25% | 11.74% | -2.23% | -2.033 | 0.459 | 0.330 | -0.70% |
| INTERMEDIATE_TREASURY | IEF | rates_and_duration | -0.26% | -0.89% | -1.09% | 5.39% | -1.44% | -1.172 | -0.435 | -0.116 | -4.15% |
| LONG_TREASURY | TLT | rates_and_duration | -0.55% | -1.32% | -1.55% | 9.89% | -3.12% | -1.276 | -0.326 | -0.159 | -8.70% |
| TIPS | TIP | rates_and_duration | -0.19% | -0.69% | -1.56% | 3.64% | -1.06% | -0.299 | -0.472 | -0.087 | -3.07% |
| INVESTMENT_GRADE_CREDIT | LQD | credit | -0.24% | -0.84% | -0.89% | 3.67% | -0.80% | -1.481 | -0.098 | -0.023 | -3.85% |
| HIGH_YIELD_CREDIT | HYG | credit | 0.10% | -0.50% | -0.28% | 2.82% | -0.52% | -1.363 | 0.651 | 0.108 | -2.06% |
| AGGREGATE_BONDS | AGG | rates_and_duration | -0.15% | -0.75% | -0.98% | 3.76% | -0.90% | 0.142 | -0.320 | -0.064 | -2.45% |
| DEVELOPED_EX_US | VEA | international_equity | 0.05% | 0.37% | -3.05% | 18.02% | -5.86% | 0.675 | 0.873 | 0.784 | -10.34% |
| EMERGING_MARKETS | VWO | international_equity | -0.25% | -1.96% | -2.91% | 20.87% | -6.46% | 0.980 | 0.877 | 0.994 | -14.83% |
| EUROPE | VGK | international_equity | 0.11% | 0.77% | -3.52% | 16.08% | -5.38% | -0.719 | 0.710 | 0.577 | -8.85% |
| JAPAN | EWJ | international_equity | -0.20% | -0.41% | 0.06% | 20.49% | -7.10% | -1.196 | 0.936 | 1.056 | -9.36% |
| CHINA | MCHI | international_equity | -1.40% | -0.93% | -2.03% | 13.77% | -3.12% | -0.578 | 0.458 | 0.407 | -25.98% |
| INDIA | INDA | international_equity | -1.38% | -2.74% | -1.01% | 11.05% | -3.54% | -0.571 | -0.064 | -0.043 | -5.54% |
| GOLD | IAU | precious_metals | -2.12% | -2.79% | -1.62% | 23.78% | -8.03% | -0.159 | 0.494 | 0.575 | -34.53% |
| BROAD_COMMODITIES | PDBC | non_energy_commodities | -2.59% | -3.42% | -1.15% | 16.74% | -5.74% | 3.127 | 0.061 | 0.049 | -16.24% |
| SEMICONDUCTORS | SMH | technology_and_growth | -1.69% | -5.36% | 5.40% | 58.74% | -12.70% | -0.880 | 0.868 | 2.609 | -33.44% |
| SOFTWARE | IGV | technology_and_growth | 1.04% | -0.61% | 6.50% | 29.33% | -6.48% | -1.674 | 0.788 | 1.155 | -7.11% |
| BROAD_AI_TECH | AIQ | technology_and_growth | -0.77% | -1.71% | 6.59% | 28.90% | -5.54% | -0.788 | 0.938 | 1.566 | -15.98% |
| AUTONOMOUS_ROBOTICS | ARKQ | technology_and_growth | -1.70% | -3.59% | 7.53% | 35.53% | -7.71% | -0.438 | 0.859 | 1.760 | -26.83% |
| CYBERSECURITY | CIBR | technology_and_growth | 2.06% | 1.58% | 20.10% | 43.30% | -6.64% | -0.140 | 0.645 | 1.228 | 0.00% |
| SOLAR | TAN | clean_energy | 1.10% | -0.78% | 3.67% | 30.43% | -8.06% | -0.460 | 0.694 | 1.316 | -47.73% |
| METALS_MINING | XME | materials_and_mining | 0.81% | 2.77% | -2.08% | 33.26% | -10.83% | 0.215 | 0.815 | 1.466 | -31.91% |
| EQUAL_WEIGHT_SP500 | RSP | diversified_us_equity | 0.61% | 0.55% | -2.03% | 14.88% | -5.68% | -1.097 | 0.847 | 0.628 | -2.30% |
| BIOTECH | XBI | healthcare_and_biotech | -1.54% | -2.81% | -1.00% | 22.79% | -6.01% | -1.119 | 0.618 | 0.994 | -8.75% |
| REGIONAL_BANKS | KRE | financials | 0.28% | 0.14% | -13.81% | 16.22% | -14.37% | -1.052 | 0.530 | 0.447 | -20.43% |
| AEROSPACE_DEFENSE | ITA | industrials_and_defense | -0.36% | -0.16% | 5.51% | 22.91% | -5.11% | -1.454 | 0.697 | 0.811 | -10.87% |
| CANADA | EWC | international_equity | 0.45% | 1.08% | -1.37% | 15.26% | -5.13% | -0.193 | 0.754 | 0.635 | -6.74% |
| UNITED_KINGDOM | EWU | international_equity | 0.07% | 1.15% | -2.87% | 16.42% | -6.83% | -0.105 | 0.573 | 0.463 | -5.49% |
| AUSTRALIA | EWA | international_equity | 0.56% | 1.84% | -4.02% | 19.70% | -9.30% | -0.321 | 0.729 | 0.599 | -9.15% |
| SOUTH_KOREA | EWY | international_equity | -1.95% | -2.66% | 5.24% | 51.01% | -13.09% | -1.006 | 0.800 | 2.227 | -35.61% |
| TAIWAN | EWT | international_equity | 2.11% | -3.88% | -0.17% | 56.95% | -16.92% | -0.628 | 0.880 | 2.723 | -28.48% |
| BRAZIL | EWZ | international_equity | 0.07% | -0.26% | -6.73% | 22.75% | -10.81% | -0.832 | 0.293 | 0.762 | -28.19% |
| MEXICO | EWW | international_equity | 0.18% | 1.63% | -4.83% | 19.84% | -8.14% | -1.942 | 0.406 | 0.361 | -9.59% |
| SOUTH_AFRICA | EZA | international_equity | -1.54% | -0.74% | -2.56% | 24.96% | -7.06% | 0.589 | 0.567 | 0.795 | -24.85% |
| MORTGAGE_BACKED_BONDS | MBB | rates_and_duration | -0.22% | -0.69% | -1.18% | 4.90% | -1.09% | -0.869 | -0.317 | -0.077 | -2.59% |
| MUNICIPAL_BONDS | MUB | rates_and_duration | 0.87% | -0.15% | -2.48% | 4.26% | -2.17% | 1.493 | -0.046 | -0.011 | -3.49% |
| EMERGING_MARKET_BONDS | EMB | credit | -0.26% | -0.64% | -1.36% | 3.54% | -1.08% | -1.571 | 0.494 | 0.130 | -4.32% |
| INTERNATIONAL_BONDS | BNDX | rates_and_duration | -0.10% | -0.94% | -1.76% | 8.26% | -2.57% | 0.160 | -0.315 | -0.076 | -2.57% |
| SILVER | SLV | precious_metals | -2.06% | -2.82% | -4.57% | 43.18% | -12.77% | -0.825 | 0.618 | 1.302 | -64.89% |
| COPPER | CPER | non_energy_commodities | -0.98% | -1.70% | -2.63% | 22.81% | -6.81% | -1.039 | 0.652 | 0.754 | -22.04% |
| AGRICULTURE | DBA | non_energy_commodities | -1.47% | -1.93% | -4.39% | 11.26% | -4.86% | -1.260 | 0.310 | 0.151 | -13.70% |
| OIL | USO | energy | -3.16% | -4.14% | -0.64% | 40.18% | -12.42% | -0.990 | -0.204 | -0.379 | -21.47% |
| US_DOLLAR | UUP | currencies | 0.57% | 0.12% | -0.86% | 11.52% | -2.69% | -0.630 | -0.057 | -0.020 | -1.90% |
| EURO | FXE | currencies | -0.42% | -1.28% | -2.91% | 7.15% | -2.76% | -0.746 | 0.066 | 0.018 | -10.99% |
| YEN | FXY | currencies | -0.60% | -1.36% | -2.14% | 4.23% | -2.07% | -0.698 | -0.263 | -0.059 | -6.81% |
| BITCOIN_ETF | IBIT | crypto_assets | 1.65% | 6.63% | -26.13% | 69.76% | -27.58% | -0.046 | 0.569 | 1.288 | -51.10% |
| ETHEREUM_ETF | ETHA | crypto_assets | 0.70% | 3.65% | -12.78% | 58.05% | -19.72% | -0.782 | 0.667 | 1.619 | -54.87% |
