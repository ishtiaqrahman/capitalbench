# Full-Universe Horizon-Specific Decision Context

Profile: weekly. All values stop at the requested close and are sorted by frozen option order, not performance.

Returns, volatility, and drawdown are descriptive context rather than forecasts. Active return is option return minus SPY return. The prior-window active return excludes the latest decision window so recent movement can be separated from the preceding trend.

No rank, recommendation, or composite buy score is included. Volume z-scores compare recent average reported volume with the immediately preceding baseline.

- Source: tiingo_eod_adjusted_price_and_volume; yahoo_chart_adjusted_close_and_reported_volume
- As-of date requested: 2026-12-30
- Failed options: 0

## Mechanical Market State

| metric | value |
| --- | --- |
| spy_return_5s | 0.12% |
| spy_return_21s | -0.13% |
| rsp_return_5s | 0.40% |
| rsp_return_21s | -0.69% |
| hyg_return_5s | -0.05% |
| hyg_return_21s | 0.36% |
| tlt_return_5s | -0.89% |
| tlt_return_21s | -2.08% |
| uup_return_5s | 0.94% |
| uup_return_21s | 0.44% |
| uso_return_5s | -8.61% |
| uso_return_21s | -5.21% |
| iau_return_5s | -2.25% |
| iau_return_21s | -2.97% |
| rsp_minus_spy_5s | 0.28% |
| rsp_minus_spy_21s | -0.56% |
| positive_asset_share_5s | 47.83% |
| positive_asset_share_21s | 27.54% |
| active_return_dispersion_5s | 1.70% |

## Option Decision Context

| option_id | symbol | economic_exposure_cluster | return_3s | active_return_5s | prior_16s_active_return | volatility_21s | max_drawdown_21s | volume_zscore_5v60 | corr_spy_63s | beta_spy_63s | distance_52w_high |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CASH |  | capital_preservation | 0.00% | -0.12% | 0.26% | 0.00% | 0.00% | 0.000 |  | 0.000 |  |
| SHORT_TREASURY | BIL | capital_preservation | 0.05% | -0.03% | 0.50% | 0.19% | 0.00% | -0.490 | -0.034 | -0.000 | 0.00% |
| SP500 | SPY | diversified_us_equity | -1.43% | 0.00% | 0.00% | 20.25% | -6.85% | -0.663 | 1.000 | 1.000 | -6.05% |
| TOTAL_US_MARKET | VTI | diversified_us_equity | -1.43% | -0.02% | 0.03% | 19.88% | -6.74% | -0.048 | 0.999 | 0.982 | -5.92% |
| NASDAQ100 | QQQ | technology_and_growth | -1.65% | -0.06% | 2.11% | 27.48% | -6.79% | -0.992 | 0.960 | 1.450 | -11.70% |
| LARGE_GROWTH | IWF | technology_and_growth | -2.00% | -0.37% | 1.22% | 28.07% | -7.88% | -0.209 | 0.963 | 1.481 | -13.25% |
| LARGE_VALUE | IWD | diversified_us_equity | -0.91% | 0.37% | -0.88% | 15.28% | -6.02% | -0.550 | 0.848 | 0.580 | -3.84% |
| MID_CAP | IJH | diversified_us_equity | -1.56% | -0.49% | -1.19% | 17.36% | -6.61% | -0.823 | 0.892 | 0.804 | -9.24% |
| SMALL_CAP | IWM | diversified_us_equity | -2.10% | -1.30% | -2.28% | 18.11% | -6.98% | -1.456 | 0.895 | 0.895 | -13.40% |
| SMALL_VALUE | IWN | diversified_us_equity | -1.89% | -0.98% | -4.24% | 16.74% | -7.79% | -0.986 | 0.813 | 0.669 | -12.99% |
| DIVIDEND | SCHD | diversified_us_equity | -0.32% | 0.95% | -2.08% | 15.46% | -6.74% | -0.690 | 0.526 | 0.376 | -3.38% |
| LOW_VOL | SPLV | diversified_us_equity | -1.15% | 0.31% | -2.79% | 12.85% | -5.98% | -1.481 | 0.388 | 0.243 | -3.55% |
| MOMENTUM | MTUM | diversified_us_equity | -0.33% | 0.88% | 2.99% | 26.44% | -7.46% | -1.087 | 0.867 | 1.509 | -21.62% |
| TECHNOLOGY | XLK | technology_and_growth | -1.38% | 0.18% | 2.20% | 36.53% | -9.03% | -1.040 | 0.929 | 1.795 | -18.07% |
| COMMUNICATIONS | XLC | technology_and_growth | -2.99% | -1.61% | 6.98% | 21.99% | -3.36% | -1.081 | 0.691 | 0.719 | -3.48% |
| CONSUMER_DISCRETIONARY | XLY | consumer_cyclical | -1.12% | -0.46% | -1.35% | 16.60% | -6.66% | -1.282 | 0.813 | 0.846 | -4.69% |
| CONSUMER_STAPLES | XLP | consumer_defensive | -1.02% | 0.03% | -2.32% | 13.56% | -5.29% | -1.689 | 0.072 | 0.059 | -3.97% |
| HEALTHCARE | XLV | healthcare_and_biotech | -0.43% | 1.08% | -1.95% | 15.22% | -5.12% | -1.463 | 0.381 | 0.334 | -4.34% |
| FINANCIALS | XLF | financials | -1.19% | 0.20% | -2.22% | 16.79% | -7.69% | -1.613 | 0.706 | 0.584 | -6.01% |
| INDUSTRIALS | XLI | industrials_and_defense | -1.04% | 0.75% | 0.28% | 22.28% | -7.61% | -1.680 | 0.863 | 0.905 | -9.45% |
| ENERGY | XLE | energy | 0.95% | 1.86% | -0.33% | 26.69% | -10.50% | -1.236 | 0.204 | 0.247 | -9.91% |
| MATERIALS | XLB | materials_and_mining | -1.21% | 0.37% | -4.66% | 21.55% | -8.84% | -1.520 | 0.684 | 0.654 | -8.10% |
| UTILITIES | XLU | rate_sensitive_defensive | -1.58% | -0.33% | -0.01% | 16.75% | -6.36% | -1.444 | 0.404 | 0.284 | -7.28% |
| REAL_ESTATE | XLRE | rate_sensitive_defensive | -1.95% | -0.01% | 2.50% | 12.11% | -2.23% | -1.777 | 0.467 | 0.336 | -1.99% |
| INTERMEDIATE_TREASURY | IEF | rates_and_duration | -0.21% | -0.37% | 0.01% | 5.39% | -1.44% | -1.102 | -0.436 | -0.116 | -4.11% |
| LONG_TREASURY | TLT | rates_and_duration | -0.63% | -1.01% | -0.95% | 9.83% | -3.46% | -1.199 | -0.322 | -0.156 | -9.02% |
| TIPS | TIP | rates_and_duration | -0.14% | -0.34% | -0.01% | 3.54% | -0.97% | -0.738 | -0.443 | -0.080 | -2.71% |
| INVESTMENT_GRADE_CREDIT | LQD | credit | -0.36% | -0.37% | 0.11% | 3.68% | -0.90% | -1.570 | -0.095 | -0.023 | -3.96% |
| HIGH_YIELD_CREDIT | HYG | credit | -0.38% | -0.18% | 0.67% | 2.99% | -0.52% | -1.333 | 0.656 | 0.109 | -2.32% |
| AGGREGATE_BONDS | AGG | rates_and_duration | -0.19% | -0.25% | 0.08% | 3.76% | -0.93% | 0.308 | -0.318 | -0.064 | -2.47% |
| DEVELOPED_EX_US | VEA | international_equity | -1.31% | 0.13% | -0.26% | 17.03% | -5.86% | 0.426 | 0.913 | 0.805 | -9.17% |
| EMERGING_MARKETS | VWO | international_equity | -1.09% | -0.87% | -2.71% | 18.18% | -6.46% | 0.765 | 0.912 | 1.016 | -13.56% |
| EUROPE | VGK | international_equity | -1.58% | 0.16% | -0.31% | 15.84% | -5.38% | -0.853 | 0.736 | 0.591 | -8.32% |
| JAPAN | EWJ | international_equity | -0.10% | 0.23% | 0.14% | 20.22% | -7.10% | -1.207 | 0.936 | 1.050 | -9.23% |
| CHINA | MCHI | international_equity | -1.51% | -0.17% | -0.21% | 13.83% | -2.63% | -0.475 | 0.451 | 0.400 | -25.58% |
| INDIA | INDA | international_equity | -1.56% | -2.34% | -1.88% | 10.11% | -4.30% | -0.571 | -0.055 | -0.037 | -6.29% |
| GOLD | IAU | precious_metals | -3.04% | -2.37% | -0.48% | 23.78% | -8.59% | -0.119 | 0.495 | 0.574 | -34.92% |
| BROAD_COMMODITIES | PDBC | non_energy_commodities | -2.88% | -4.26% | 0.94% | 16.81% | -5.95% | 2.272 | 0.070 | 0.055 | -17.00% |
| SEMICONDUCTORS | SMH | technology_and_growth | -2.53% | -1.60% | -0.68% | 58.54% | -12.70% | -1.032 | 0.869 | 2.603 | -34.45% |
| SOFTWARE | IGV | technology_and_growth | 0.69% | 1.90% | 5.06% | 29.21% | -6.48% | -1.652 | 0.784 | 1.144 | -6.28% |
| BROAD_AI_TECH | AIQ | technology_and_growth | -1.92% | -0.02% | 4.41% | 28.71% | -5.54% | -0.771 | 0.937 | 1.560 | -16.35% |
| AUTONOMOUS_ROBOTICS | ARKQ | technology_and_growth | -2.91% | -1.77% | 3.00% | 34.35% | -7.71% | -0.275 | 0.859 | 1.756 | -27.56% |
| CYBERSECURITY | CIBR | technology_and_growth | 4.28% | 6.17% | 15.88% | 42.93% | -6.64% | 0.323 | 0.628 | 1.202 | 0.00% |
| SOLAR | TAN | clean_energy | -1.32% | -0.44% | 2.70% | 31.08% | -8.06% | -0.607 | 0.698 | 1.321 | -48.59% |
| METALS_MINING | XME | materials_and_mining | -2.61% | -0.65% | -0.79% | 34.83% | -10.83% | 0.022 | 0.815 | 1.477 | -33.92% |
| EQUAL_WEIGHT_SP500 | RSP | diversified_us_equity | -1.13% | 0.28% | -0.83% | 15.19% | -5.68% | -1.176 | 0.851 | 0.631 | -3.20% |
| BIOTECH | XBI | healthcare_and_biotech | -2.87% | -1.97% | -2.71% | 22.73% | -7.28% | -1.271 | 0.621 | 0.998 | -9.98% |
| REGIONAL_BANKS | KRE | financials | -2.34% | -0.97% | -11.76% | 16.53% | -13.22% | -1.006 | 0.533 | 0.455 | -21.83% |
| AEROSPACE_DEFENSE | ITA | industrials_and_defense | -1.34% | 0.55% | 4.81% | 22.78% | -5.11% | -1.508 | 0.698 | 0.808 | -11.11% |
| CANADA | EWC | international_equity | -0.88% | 0.57% | 0.28% | 15.41% | -5.13% | -0.208 | 0.758 | 0.635 | -7.33% |
| UNITED_KINGDOM | EWU | international_equity | -1.53% | 0.20% | -0.66% | 16.51% | -6.82% | -0.128 | 0.576 | 0.464 | -6.13% |
| AUSTRALIA | EWA | international_equity | -1.21% | 0.70% | -2.51% | 19.94% | -9.30% | -0.292 | 0.731 | 0.602 | -10.02% |
| SOUTH_KOREA | EWY | international_equity | -2.34% | -0.83% | -2.44% | 45.64% | -13.09% | -1.186 | 0.800 | 2.216 | -36.20% |
| TAIWAN | EWT | international_equity | 0.27% | -0.47% | -7.73% | 54.14% | -16.92% | -0.763 | 0.879 | 2.712 | -29.36% |
| BRAZIL | EWZ | international_equity | -1.12% | 0.01% | -6.73% | 22.69% | -10.81% | -0.824 | 0.296 | 0.766 | -28.83% |
| MEXICO | EWW | international_equity | -1.22% | -0.55% | -2.00% | 20.17% | -8.14% | -2.052 | 0.413 | 0.366 | -10.64% |
| SOUTH_AFRICA | EZA | international_equity | -3.52% | -1.36% | -0.83% | 25.19% | -7.06% | -0.560 | 0.570 | 0.798 | -25.90% |
| MORTGAGE_BACKED_BONDS | MBB | rates_and_duration | -0.32% | -0.30% | 0.02% | 4.90% | -1.17% | -0.935 | -0.312 | -0.076 | -2.67% |
| MUNICIPAL_BONDS | MUB | rates_and_duration | 0.84% | 1.07% | -1.91% | 4.37% | -2.17% | 1.433 | -0.049 | -0.011 | -3.27% |
| EMERGING_MARKET_BONDS | EMB | credit | -0.64% | -0.60% | 0.14% | 3.54% | -0.73% | -1.567 | 0.503 | 0.131 | -4.66% |
| INTERNATIONAL_BONDS | BNDX | rates_and_duration | -0.19% | -0.27% | -1.16% | 8.18% | -2.60% | 0.060 | -0.313 | -0.075 | -2.60% |
| SILVER | SLV | precious_metals | -4.91% | -2.80% | -3.30% | 43.28% | -14.33% | -0.749 | 0.620 | 1.302 | -65.51% |
| COPPER | CPER | non_energy_commodities | -0.61% | -0.09% | -1.08% | 22.86% | -6.81% | -0.706 | 0.641 | 0.741 | -21.43% |
| AGRICULTURE | DBA | non_energy_commodities | -1.40% | -0.75% | -3.07% | 10.87% | -4.76% | -1.198 | 0.307 | 0.149 | -13.77% |
| OIL | USO | energy | -4.20% | -8.74% | 3.98% | 40.77% | -12.42% | -0.910 | -0.194 | -0.361 | -23.13% |
| US_DOLLAR | UUP | currencies | 0.94% | 0.82% | -0.25% | 11.47% | -2.69% | -0.677 | -0.058 | -0.021 | -1.77% |
| EURO | FXE | currencies | -1.07% | -1.12% | -1.36% | 7.07% | -2.65% | -0.653 | 0.071 | 0.020 | -11.25% |
| YEN | FXY | currencies | -0.34% | -0.58% | -1.10% | 4.40% | -2.07% | -0.611 | -0.271 | -0.061 | -6.56% |
| BITCOIN_ETF | IBIT | crypto_assets | -2.85% | 2.55% | -18.97% | 69.66% | -27.58% | -0.244 | 0.562 | 1.271 | -50.76% |
| ETHEREUM_ETF | ETHA | crypto_assets | -0.98% | 2.05% | -6.13% | 57.87% | -19.72% | -0.862 | 0.655 | 1.592 | -54.14% |
