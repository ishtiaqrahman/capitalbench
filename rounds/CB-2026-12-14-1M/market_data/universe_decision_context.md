# Full-Universe Horizon-Specific Decision Context

Profile: monthly. All values stop at the requested close and are sorted by frozen option order, not performance.

Returns, volatility, and drawdown are descriptive context rather than forecasts. Active return is option return minus SPY return. The prior-window active return excludes the latest decision window so recent movement can be separated from the preceding trend.

No rank, recommendation, or composite buy score is included. Volume z-scores compare recent average reported volume with the immediately preceding baseline.

- Source: yahoo_chart_adjusted_close_and_reported_volume
- As-of date requested: 2026-12-11
- Failed options: 0

## Mechanical Market State

| metric | value |
| --- | --- |
| spy_return_5s | -3.13% |
| spy_return_21s | -7.18% |
| rsp_return_5s | -3.58% |
| rsp_return_21s | -4.82% |
| hyg_return_5s | -0.30% |
| hyg_return_21s | -1.08% |
| tlt_return_5s | 1.58% |
| tlt_return_21s | 1.47% |
| uup_return_5s | 0.53% |
| uup_return_21s | 2.79% |
| uso_return_5s | -7.01% |
| uso_return_21s | -8.91% |
| iau_return_5s | -1.76% |
| iau_return_21s | -6.66% |
| rsp_minus_spy_5s | -0.45% |
| rsp_minus_spy_21s | 2.35% |
| positive_asset_share_5s | 20.29% |
| positive_asset_share_21s | 20.29% |
| active_return_dispersion_5s |  |

## Option Decision Context

| option_id | symbol | economic_exposure_cluster | return_5s | active_return_21s | prior_105s_active_return | volatility_63s | max_drawdown_63s | volume_zscore_20v120 | corr_spy_252s | beta_spy_252s | distance_52w_high |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CASH |  | capital_preservation | 0.00% | 7.18% | -2.95% | 0.00% | 0.00% | 0.000 |  | 0.000 |  |
| SHORT_TREASURY | BIL | capital_preservation | 0.08% | 7.51% | -1.43% | 0.21% | -0.01% | 0.643 | -0.060 | -0.001 | 0.00% |
| SP500 | SPY | diversified_us_equity | -3.13% | 0.00% | 0.00% | 20.77% | -11.46% | 0.794 | 1.000 | 1.000 | -9.47% |
| TOTAL_US_MARKET | VTI | diversified_us_equity | -3.20% | 0.26% | -0.25% | 20.48% | -11.12% | 1.167 | 0.996 | 0.997 | -9.12% |
| NASDAQ100 | QQQ | technology_and_growth | -2.11% | -0.04% | -7.04% | 32.34% | -19.90% | 0.907 | 0.939 | 1.466 | -15.68% |
| LARGE_GROWTH | IWF | technology_and_growth | -2.95% | -1.27% | -6.89% | 32.65% | -21.26% | 2.413 | 0.943 | 1.394 | -17.35% |
| LARGE_VALUE | IWD | diversified_us_equity | -3.38% | 1.40% | 6.74% | 14.23% | -6.74% | 0.342 | 0.805 | 0.635 | -6.30% |
| MID_CAP | IJH | diversified_us_equity | -4.04% | 1.86% | -4.13% | 19.29% | -8.20% | 0.470 | 0.838 | 0.894 | -9.78% |
| SMALL_CAP | IWM | diversified_us_equity | -4.55% | 0.17% | -5.84% | 21.42% | -10.65% | 0.359 | 0.837 | 1.043 | -13.49% |
| SMALL_VALUE | IWN | diversified_us_equity | -4.69% | -1.11% | -3.32% | 17.30% | -9.45% | 0.711 | 0.747 | 0.778 | -12.59% |
| DIVIDEND | SCHD | diversified_us_equity | -3.98% | 2.37% | 8.55% | 15.13% | -6.27% | 1.046 | 0.331 | 0.263 | -5.30% |
| LOW_VOL | SPLV | diversified_us_equity | -4.53% | 2.74% | 3.06% | 13.58% | -4.86% | 0.378 | 0.130 | 0.097 | -4.86% |
| MOMENTUM | MTUM | diversified_us_equity | -4.78% | -0.53% | -17.29% | 37.81% | -25.70% | -0.321 | 0.802 | 1.652 | -25.79% |
| TECHNOLOGY | XLK | technology_and_growth | -2.95% | -3.31% | -8.38% | 40.93% | -26.23% | 1.118 | 0.880 | 1.820 | -22.74% |
| COMMUNICATIONS | XLC | technology_and_growth | 2.73% | 9.37% | -5.11% | 23.32% | -12.94% | 0.168 | 0.567 | 0.669 | -6.74% |
| CONSUMER_DISCRETIONARY | XLY | consumer_cyclical | -3.90% | 2.45% | 1.25% | 23.19% | -8.07% | 0.312 | 0.767 | 1.022 | -6.85% |
| CONSUMER_STAPLES | XLP | consumer_defensive | -3.61% | 4.80% | 5.05% | 18.19% | -4.22% | 1.416 | -0.030 | -0.031 | -3.67% |
| HEALTHCARE | XLV | healthcare_and_biotech | -3.19% | 2.15% | 20.91% | 19.41% | -6.55% | 0.720 | 0.248 | 0.279 | -5.38% |
| FINANCIALS | XLF | financials | -3.79% | -0.19% | 7.74% | 18.02% | -8.26% | 0.695 | 0.563 | 0.576 | -8.26% |
| INDUSTRIALS | XLI | industrials_and_defense | -4.17% | 2.82% | -5.41% | 22.38% | -8.86% | 0.772 | 0.751 | 0.950 | -12.09% |
| ENERGY | XLE | energy | -6.50% | -0.00% | 8.61% | 26.54% | -16.00% | -0.277 | -0.148 | -0.230 | -16.00% |
| MATERIALS | XLB | materials_and_mining | -5.19% | 1.22% | -0.49% | 20.72% | -10.32% | 0.230 | 0.555 | 0.690 | -7.50% |
| UTILITIES | XLU | rate_sensitive_defensive | -5.85% | 2.59% | -3.19% | 16.20% | -6.36% | -0.123 | 0.148 | 0.153 | -10.57% |
| REAL_ESTATE | XLRE | rate_sensitive_defensive | -1.78% | 4.89% | -2.96% | 16.15% | -5.90% | 0.736 | 0.302 | 0.293 | -4.51% |
| INTERMEDIATE_TREASURY | IEF | rates_and_duration | 0.94% | 8.38% | -4.72% | 6.48% | -2.22% | 0.407 | 0.128 | 0.044 | -3.21% |
| LONG_TREASURY | TLT | rates_and_duration | 1.58% | 8.64% | -6.73% | 11.59% | -5.35% | 0.318 | 0.147 | 0.095 | -6.40% |
| TIPS | TIP | rates_and_duration | 0.66% | 7.54% | -5.13% | 4.62% | -1.84% | 0.604 | 0.077 | 0.019 | -2.27% |
| INVESTMENT_GRADE_CREDIT | LQD | credit | 0.53% | 7.44% | -5.64% | 6.27% | -2.83% | -0.390 | 0.344 | 0.128 | -3.34% |
| HIGH_YIELD_CREDIT | HYG | credit | -0.30% | 6.10% | -3.79% | 4.10% | -2.10% | -0.036 | 0.706 | 0.181 | -2.80% |
| AGGREGATE_BONDS | AGG | rates_and_duration | 0.64% | 7.90% | -4.21% | 5.07% | -1.94% | 0.643 | 0.228 | 0.063 | -1.84% |
| DEVELOPED_EX_US | VEA | international_equity | -3.00% | 1.41% | -4.47% | 19.57% | -12.50% | 1.113 | 0.829 | 1.035 | -10.49% |
| EMERGING_MARKETS | VWO | international_equity | -2.16% | -0.08% | -6.57% | 24.41% | -17.21% | 2.271 | 0.862 | 1.141 | -13.46% |
| EUROPE | VGK | international_equity | -2.45% | 1.23% | -1.52% | 17.76% | -8.46% | 0.257 | 0.743 | 0.828 | -9.49% |
| JAPAN | EWJ | international_equity | -3.89% | 1.87% | -3.05% | 24.78% | -16.00% | -0.018 | 0.794 | 1.189 | -12.17% |
| CHINA | MCHI | international_equity | 1.80% | 0.72% | -9.89% | 20.02% | -15.17% | 0.158 | 0.498 | 0.634 | -25.72% |
| INDIA | INDA | international_equity | 1.37% | 10.51% | 3.79% | 15.95% | -6.06% | 0.260 | 0.406 | 0.433 | -2.29% |
| GOLD | IAU | precious_metals | -1.76% | 0.51% | -8.41% | 26.71% | -19.46% | 1.024 | 0.405 | 0.786 | -31.20% |
| BROAD_COMMODITIES | PDBC | non_energy_commodities | -3.61% | 0.40% | 4.61% | 18.04% | -15.90% | 0.415 | -0.195 | -0.274 | -15.90% |
| SEMICONDUCTORS | SMH | technology_and_growth | -3.12% | -8.59% | -21.18% | 63.34% | -36.89% | 0.245 | 0.811 | 2.556 | -36.16% |
| SOFTWARE | IGV | technology_and_growth | -3.80% | 2.15% | 9.78% | 31.48% | -18.65% | -0.499 | 0.532 | 1.177 | -13.83% |
| BROAD_AI_TECH | AIQ | technology_and_growth | -1.56% | -0.30% | -9.34% | 36.27% | -23.91% | -0.122 | 0.869 | 1.829 | -20.97% |
| AUTONOMOUS_ROBOTICS | ARKQ | technology_and_growth | -2.82% | -3.46% | -16.60% | 44.36% | -28.53% | 0.606 | 0.821 | 2.024 | -30.56% |
| CYBERSECURITY | CIBR | technology_and_growth | -4.78% | 17.45% | 9.94% | 41.62% | -17.26% | 1.663 | 0.526 | 1.171 | -5.69% |
| SOLAR | TAN | clean_energy | -4.54% | -9.59% | -33.22% | 43.50% | -27.27% | -0.025 | 0.647 | 1.683 | -50.52% |
| METALS_MINING | XME | materials_and_mining | -7.51% | -6.08% | -22.12% | 39.64% | -28.27% | -0.386 | 0.659 | 1.679 | -36.42% |
| EQUAL_WEIGHT_SP500 | RSP | diversified_us_equity | -3.58% | 2.35% | 3.05% | 15.72% | -7.12% | 0.566 | 0.794 | 0.658 | -5.11% |
| BIOTECH | XBI | healthcare_and_biotech | -4.96% | 7.19% | 13.99% | 36.83% | -13.40% | -0.279 | 0.530 | 1.079 | -7.80% |
| REGIONAL_BANKS | KRE | financials | -6.34% | -7.09% | -2.43% | 18.44% | -15.63% | 1.773 | 0.408 | 0.536 | -19.29% |
| AEROSPACE_DEFENSE | ITA | industrials_and_defense | 0.23% | 7.31% | -8.80% | 24.68% | -9.65% | -0.503 | 0.580 | 0.931 | -13.01% |
| CANADA | EWC | international_equity | -3.14% | 1.42% | 0.46% | 18.63% | -11.24% | 0.825 | 0.698 | 0.713 | -9.00% |
| UNITED_KINGDOM | EWU | international_equity | -2.79% | 4.04% | -0.10% | 17.54% | -8.56% | -0.058 | 0.591 | 0.628 | -6.22% |
| AUSTRALIA | EWA | international_equity | -4.50% | 0.30% | -0.92% | 18.26% | -10.48% | 0.212 | 0.669 | 0.819 | -10.02% |
| SOUTH_KOREA | EWY | international_equity | -3.84% | 3.51% | -28.09% | 61.72% | -36.01% | -0.335 | 0.692 | 2.832 | -35.04% |
| TAIWAN | EWT | international_equity | -8.29% | -10.59% | -5.32% | 65.68% | -36.64% | 1.659 | 0.826 | 2.379 | -30.18% |
| BRAZIL | EWZ | international_equity | -2.92% | 0.39% | -9.65% | 57.40% | -34.45% | 0.138 | 0.372 | 0.885 | -30.55% |
| MEXICO | EWW | international_equity | -3.29% | -2.44% | -2.46% | 20.22% | -9.88% | 0.237 | 0.511 | 0.750 | -12.26% |
| SOUTH_AFRICA | EZA | international_equity | -1.48% | -2.19% | -0.78% | 32.10% | -18.69% | -0.194 | 0.612 | 1.358 | -24.11% |
| MORTGAGE_BACKED_BONDS | MBB | rates_and_duration | 0.76% | 8.23% | -4.59% | 6.33% | -2.56% | -0.025 | 0.223 | 0.074 | -1.83% |
| MUNICIPAL_BONDS | MUB | rates_and_duration | -0.87% | 5.40% | -3.69% | 5.67% | -2.79% | 0.464 | 0.256 | 0.067 | -3.23% |
| EMERGING_MARKET_BONDS | EMB | credit | 0.04% | 5.50% | -5.26% | 6.76% | -3.41% | 0.158 | 0.638 | 0.260 | -4.40% |
| INTERNATIONAL_BONDS | BNDX | rates_and_duration | 0.67% | 8.52% | -3.37% | 3.30% | -0.99% | 1.091 | 0.363 | 0.091 | -0.10% |
| SILVER | SLV | precious_metals | -5.75% | -8.54% | -26.84% | 47.83% | -39.34% | 1.253 | 0.439 | 1.835 | -62.77% |
| COPPER | CPER | non_energy_commodities | -3.16% | -6.71% | -7.56% | 25.99% | -21.58% | -0.148 | 0.555 | 1.058 | -21.58% |
| AGRICULTURE | DBA | non_energy_commodities | -1.59% | 6.04% | -2.50% | 10.68% | -10.15% | -0.240 | 0.090 | 0.064 | -11.63% |
| OIL | USO | energy | -7.01% | -1.73% | 9.83% | 42.80% | -23.98% | -1.210 | -0.372 | -1.256 | -23.98% |
| US_DOLLAR | UUP | currencies | 0.53% | 9.97% | 2.06% | 5.42% | -0.79% | 0.480 | -0.261 | -0.097 | -0.33% |
| EURO | FXE | currencies | -0.45% | 4.50% | -6.80% | 5.63% | -6.64% | -0.315 | 0.262 | 0.097 | -9.74% |
| YEN | FXY | currencies | -0.51% | 6.27% | -2.90% | 5.75% | -4.71% | -0.295 | 0.121 | 0.063 | -5.95% |
| BITCOIN_ETF | IBIT | crypto_assets | -4.61% | -30.61% | 14.25% | 49.66% | -46.38% | 1.801 | 0.518 | 1.570 | -52.60% |
| ETHEREUM_ETF | ETHA | crypto_assets | -6.51% | -23.87% | 21.84% | 52.42% | -48.19% | -0.131 | 0.524 | 2.026 | -57.73% |
