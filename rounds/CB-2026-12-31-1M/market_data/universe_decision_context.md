# Full-Universe Horizon-Specific Decision Context

Profile: monthly. All values stop at the requested close and are sorted by frozen option order, not performance.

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
| active_return_dispersion_5s |  |

## Option Decision Context

| option_id | symbol | economic_exposure_cluster | return_5s | active_return_21s | prior_105s_active_return | volatility_63s | max_drawdown_63s | volume_zscore_20v120 | corr_spy_252s | beta_spy_252s | distance_52w_high |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CASH |  | capital_preservation | 0.00% | 0.13% | 1.48% | 0.00% | 0.00% | 0.000 |  | 0.000 |  |
| SHORT_TREASURY | BIL | capital_preservation | 0.10% | 0.48% | 3.01% | 0.19% | -0.01% | 0.229 | -0.061 | -0.001 | 0.00% |
| SP500 | SPY | diversified_us_equity | 0.12% | 0.00% | 0.00% | 22.17% | -11.62% | 0.112 | 1.000 | 1.000 | -6.05% |
| TOTAL_US_MARKET | VTI | diversified_us_equity | 0.11% | 0.01% | -0.49% | 21.80% | -11.12% | 0.549 | 0.997 | 0.995 | -5.92% |
| NASDAQ100 | QQQ | technology_and_growth | 0.07% | 2.05% | -7.67% | 33.48% | -19.90% | -0.040 | 0.940 | 1.448 | -11.70% |
| LARGE_GROWTH | IWF | technology_and_growth | -0.25% | 0.84% | -7.98% | 34.12% | -21.26% | 2.081 | 0.944 | 1.386 | -13.25% |
| LARGE_VALUE | IWD | diversified_us_equity | 0.50% | -0.51% | 7.15% | 15.16% | -8.45% | 0.425 | 0.815 | 0.640 | -3.84% |
| MID_CAP | IJH | diversified_us_equity | -0.37% | -1.67% | -3.40% | 19.99% | -8.20% | 0.044 | 0.840 | 0.876 | -9.24% |
| SMALL_CAP | IWM | diversified_us_equity | -1.18% | -3.55% | -6.87% | 22.17% | -9.65% | -0.164 | 0.840 | 1.020 | -13.40% |
| SMALL_VALUE | IWN | diversified_us_equity | -0.86% | -5.19% | -4.25% | 18.26% | -11.95% | 1.124 | 0.756 | 0.777 | -12.99% |
| DIVIDEND | SCHD | diversified_us_equity | 1.08% | -1.15% | 13.64% | 15.84% | -8.03% | 1.159 | 0.376 | 0.297 | -3.38% |
| LOW_VOL | SPLV | diversified_us_equity | 0.44% | -2.49% | 5.67% | 13.88% | -6.30% | 0.043 | 0.176 | 0.128 | -3.55% |
| MOMENTUM | MTUM | diversified_us_equity | 1.01% | 3.90% | -19.04% | 38.60% | -25.70% | -0.333 | 0.798 | 1.597 | -21.62% |
| TECHNOLOGY | XLK | technology_and_growth | 0.31% | 2.39% | -11.23% | 42.84% | -26.23% | 0.215 | 0.881 | 1.796 | -18.07% |
| COMMUNICATIONS | XLC | technology_and_growth | -1.49% | 5.26% | 1.36% | 23.08% | -11.15% | -0.101 | 0.586 | 0.693 | -3.48% |
| CONSUMER_DISCRETIONARY | XLY | consumer_cyclical | -0.34% | -1.81% | 3.56% | 23.09% | -8.07% | -0.421 | 0.769 | 0.999 | -4.69% |
| CONSUMER_STAPLES | XLP | consumer_defensive | 0.16% | -2.29% | 11.70% | 18.23% | -5.35% | 0.045 | 0.002 | 0.002 | -3.97% |
| HEALTHCARE | XLV | healthcare_and_biotech | 1.21% | -0.89% | 16.81% | 19.47% | -7.26% | 0.008 | 0.262 | 0.286 | -4.34% |
| FINANCIALS | XLF | financials | 0.33% | -2.02% | 5.66% | 18.32% | -10.79% | 0.122 | 0.589 | 0.593 | -6.01% |
| INDUSTRIALS | XLI | industrials_and_defense | 0.87% | 1.02% | -7.23% | 23.25% | -8.86% | 0.010 | 0.757 | 0.937 | -9.45% |
| ENERGY | XLE | energy | 1.99% | 1.52% | 20.01% | 26.84% | -18.65% | -0.311 | -0.095 | -0.144 | -9.91% |
| MATERIALS | XLB | materials_and_mining | 0.49% | -4.32% | 3.55% | 21.20% | -11.06% | -0.191 | 0.569 | 0.693 | -8.10% |
| UTILITIES | XLU | rate_sensitive_defensive | -0.21% | -0.35% | -0.51% | 15.57% | -6.36% | -0.417 | 0.173 | 0.175 | -7.28% |
| REAL_ESTATE | XLRE | rate_sensitive_defensive | 0.11% | 2.49% | 1.19% | 15.97% | -5.90% | 0.041 | 0.322 | 0.305 | -1.99% |
| INTERMEDIATE_TREASURY | IEF | rates_and_duration | -0.24% | -0.36% | 0.28% | 5.89% | -2.10% | 0.003 | 0.084 | 0.028 | -4.11% |
| LONG_TREASURY | TLT | rates_and_duration | -0.89% | -1.95% | -1.67% | 10.77% | -3.46% | -0.263 | 0.100 | 0.063 | -9.02% |
| TIPS | TIP | rates_and_duration | -0.21% | -0.35% | 0.03% | 4.01% | -1.84% | -0.059 | 0.052 | 0.012 | -2.71% |
| INVESTMENT_GRADE_CREDIT | LQD | credit | -0.24% | -0.25% | -1.05% | 5.25% | -1.84% | -0.730 | 0.316 | 0.113 | -3.96% |
| HIGH_YIELD_CREDIT | HYG | credit | -0.05% | 0.49% | -0.31% | 3.68% | -1.54% | -0.474 | 0.702 | 0.176 | -2.32% |
| AGGREGATE_BONDS | AGG | rates_and_duration | -0.13% | -0.17% | 0.52% | 4.44% | -1.58% | 0.835 | 0.188 | 0.051 | -2.47% |
| DEVELOPED_EX_US | VEA | international_equity | 0.26% | -0.13% | -3.02% | 19.54% | -10.56% | 1.325 | 0.825 | 1.008 | -9.17% |
| EMERGING_MARKETS | VWO | international_equity | -0.74% | -3.55% | -5.40% | 24.70% | -16.50% | 1.800 | 0.857 | 1.110 | -13.56% |
| EUROPE | VGK | international_equity | 0.29% | -0.15% | -0.91% | 17.79% | -8.85% | 0.233 | 0.737 | 0.803 | -8.32% |
| JAPAN | EWJ | international_equity | 0.36% | 0.37% | -1.88% | 24.86% | -16.00% | -0.435 | 0.797 | 1.168 | -9.23% |
| CHINA | MCHI | international_equity | -0.04% | -0.37% | -5.85% | 19.67% | -12.43% | -0.182 | 0.495 | 0.612 | -25.58% |
| INDIA | INDA | international_equity | -2.22% | -4.17% | 10.05% | 15.00% | -4.30% | -0.117 | 0.386 | 0.398 | -6.29% |
| GOLD | IAU | precious_metals | -2.25% | -2.83% | -8.84% | 25.73% | -16.19% | 0.093 | 0.397 | 0.742 | -34.92% |
| BROAD_COMMODITIES | PDBC | non_energy_commodities | -4.13% | -3.34% | 12.31% | 17.40% | -17.00% | 1.170 | -0.168 | -0.230 | -17.00% |
| SEMICONDUCTORS | SMH | technology_and_growth | -1.47% | -2.26% | -26.12% | 66.43% | -36.89% | -0.247 | 0.807 | 2.517 | -34.45% |
| SOFTWARE | IGV | technology_and_growth | 2.03% | 7.06% | 7.27% | 32.37% | -18.65% | -0.753 | 0.535 | 1.154 | -6.28% |
| BROAD_AI_TECH | AIQ | technology_and_growth | 0.10% | 4.40% | -10.09% | 36.91% | -23.91% | -0.402 | 0.867 | 1.782 | -16.35% |
| AUTONOMOUS_ROBOTICS | ARKQ | technology_and_growth | -1.64% | 1.19% | -19.48% | 45.34% | -28.53% | 0.243 | 0.816 | 1.945 | -27.56% |
| CYBERSECURITY | CIBR | technology_and_growth | 6.29% | 23.03% | 12.56% | 42.42% | -17.26% | 1.885 | 0.520 | 1.134 | 0.00% |
| SOLAR | TAN | clean_energy | -0.31% | 2.25% | -34.13% | 41.93% | -25.81% | -0.521 | 0.644 | 1.614 | -48.59% |
| METALS_MINING | XME | materials_and_mining | -0.52% | -1.43% | -13.14% | 40.16% | -25.81% | -0.111 | 0.663 | 1.633 | -33.92% |
| EQUAL_WEIGHT_SP500 | RSP | diversified_us_equity | 0.40% | -0.56% | 3.87% | 16.43% | -7.12% | 0.004 | 0.806 | 0.661 | -3.20% |
| BIOTECH | XBI | healthcare_and_biotech | -1.85% | -4.63% | 3.85% | 35.62% | -11.89% | -0.755 | 0.527 | 1.039 | -9.98% |
| REGIONAL_BANKS | KRE | financials | -0.84% | -12.62% | -6.87% | 18.91% | -18.74% | 2.132 | 0.427 | 0.551 | -21.83% |
| AEROSPACE_DEFENSE | ITA | industrials_and_defense | 0.67% | 5.39% | -10.84% | 25.65% | -9.65% | -0.738 | 0.583 | 0.907 | -11.11% |
| CANADA | EWC | international_equity | 0.70% | 0.86% | 1.41% | 18.57% | -11.24% | 0.731 | 0.694 | 0.690 | -7.33% |
| UNITED_KINGDOM | EWU | international_equity | 0.33% | -0.46% | 3.00% | 17.85% | -8.56% | 0.247 | 0.591 | 0.616 | -6.13% |
| AUSTRALIA | EWA | international_equity | 0.83% | -1.84% | 2.31% | 18.26% | -12.67% | 0.182 | 0.665 | 0.800 | -10.02% |
| SOUTH_KOREA | EWY | international_equity | -0.71% | -3.25% | -20.49% | 61.43% | -35.76% | -0.607 | 0.686 | 2.733 | -36.20% |
| TAIWAN | EWT | international_equity | -0.34% | -8.17% | -12.51% | 68.40% | -36.64% | 0.297 | 0.817 | 2.341 | -29.36% |
| BRAZIL | EWZ | international_equity | 0.13% | -6.73% | -1.18% | 57.35% | -34.45% | -0.330 | 0.381 | 0.877 | -28.83% |
| MEXICO | EWW | international_equity | -0.42% | -2.54% | -0.87% | 19.61% | -12.27% | -0.254 | 0.508 | 0.716 | -10.64% |
| SOUTH_AFRICA | EZA | international_equity | -1.24% | -2.18% | -1.97% | 31.01% | -18.69% | -0.095 | 0.610 | 1.312 | -25.90% |
| MORTGAGE_BACKED_BONDS | MBB | rates_and_duration | -0.18% | -0.28% | 0.47% | 5.38% | -1.89% | -0.064 | 0.183 | 0.059 | -2.67% |
| MUNICIPAL_BONDS | MUB | rates_and_duration | 1.19% | -0.87% | -0.60% | 5.12% | -3.12% | 1.251 | 0.227 | 0.059 | -3.27% |
| EMERGING_MARKET_BONDS | EMB | credit | -0.48% | -0.46% | -2.21% | 5.79% | -2.83% | -0.625 | 0.620 | 0.244 | -4.66% |
| INTERNATIONAL_BONDS | BNDX | rates_and_duration | -0.15% | -1.43% | 1.35% | 5.29% | -2.60% | 0.603 | 0.203 | 0.057 | -2.60% |
| SILVER | SLV | precious_metals | -2.67% | -6.00% | -26.11% | 46.56% | -34.32% | -0.030 | 0.441 | 1.750 | -65.51% |
| COPPER | CPER | non_energy_commodities | 0.03% | -1.17% | -9.89% | 25.65% | -22.54% | -0.828 | 0.567 | 1.029 | -21.43% |
| AGRICULTURE | DBA | non_energy_commodities | -0.63% | -3.80% | 0.03% | 10.76% | -11.85% | -0.617 | 0.101 | 0.071 | -13.77% |
| OIL | USO | energy | -8.61% | -5.08% | 34.60% | 41.13% | -24.86% | -1.311 | -0.344 | -1.129 | -23.13% |
| US_DOLLAR | UUP | currencies | 0.94% | 0.57% | 6.18% | 7.89% | -2.69% | 0.525 | -0.245 | -0.098 | -1.77% |
| EURO | FXE | currencies | -0.99% | -2.47% | -2.43% | 6.14% | -6.19% | -0.240 | 0.255 | 0.094 | -11.25% |
| YEN | FXY | currencies | -0.46% | -1.68% | 3.27% | 4.99% | -3.75% | -0.577 | 0.124 | 0.061 | -6.56% |
| BITCOIN_ETF | IBIT | crypto_assets | 2.67% | -16.94% | -1.70% | 50.10% | -49.01% | 1.600 | 0.509 | 1.519 | -50.76% |
| ETHEREUM_ETF | ETHA | crypto_assets | 2.18% | -4.21% | 2.13% | 53.90% | -50.11% | -0.290 | 0.526 | 1.980 | -54.14% |
