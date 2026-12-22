# Full-Universe Horizon-Specific Decision Context

Profile: monthly. All values stop at the requested close and are sorted by frozen option order, not performance.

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
| active_return_dispersion_5s |  |

## Option Decision Context

| option_id | symbol | economic_exposure_cluster | return_5s | active_return_21s | prior_105s_active_return | volatility_63s | max_drawdown_63s | volume_zscore_20v120 | corr_spy_252s | beta_spy_252s | distance_52w_high |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CASH |  | capital_preservation | 0.00% | -2.51% | 2.17% | 0.00% | 0.00% | 0.000 |  | 0.000 |  |
| SHORT_TREASURY | BIL | capital_preservation | 0.07% | -2.18% | 3.69% | 0.21% | -0.01% | 0.455 | -0.057 | -0.001 | 0.00% |
| SP500 | SPY | diversified_us_equity | 5.22% | 0.00% | 0.00% | 22.08% | -11.62% | 0.477 | 1.000 | 1.000 | -5.80% |
| TOTAL_US_MARKET | VTI | diversified_us_equity | 5.04% | 0.18% | -0.41% | 21.71% | -11.12% | 0.726 | 0.997 | 0.995 | -5.59% |
| NASDAQ100 | QQQ | technology_and_growth | 7.50% | 2.78% | -7.35% | 33.34% | -19.90% | 0.463 | 0.940 | 1.448 | -10.60% |
| LARGE_GROWTH | IWF | technology_and_growth | 7.98% | 2.63% | -7.40% | 33.96% | -21.26% | 2.849 | 0.945 | 1.387 | -11.91% |
| LARGE_VALUE | IWD | diversified_us_equity | 2.71% | -1.92% | 6.94% | 15.13% | -8.45% | 0.575 | 0.815 | 0.639 | -4.63% |
| MID_CAP | IJH | diversified_us_equity | 2.18% | -0.82% | -3.93% | 19.93% | -8.20% | 0.292 | 0.838 | 0.875 | -8.60% |
| SMALL_CAP | IWM | diversified_us_equity | 2.97% | -0.83% | -8.13% | 22.20% | -10.65% | 0.227 | 0.838 | 1.019 | -11.71% |
| SMALL_VALUE | IWN | diversified_us_equity | 1.71% | -4.46% | -4.11% | 18.22% | -11.95% | 1.218 | 0.753 | 0.771 | -12.10% |
| DIVIDEND | SCHD | diversified_us_equity | 1.67% | -1.75% | 10.69% | 15.99% | -8.03% | 1.458 | 0.371 | 0.293 | -4.83% |
| LOW_VOL | SPLV | diversified_us_equity | 0.39% | -4.30% | 5.71% | 13.79% | -6.30% | 0.104 | 0.167 | 0.121 | -4.65% |
| MOMENTUM | MTUM | diversified_us_equity | 6.80% | 3.26% | -20.16% | 38.54% | -25.70% | -0.289 | 0.800 | 1.606 | -21.53% |
| TECHNOLOGY | XLK | technology_and_growth | 10.22% | 2.56% | -10.48% | 42.61% | -26.23% | 0.631 | 0.883 | 1.799 | -16.41% |
| COMMUNICATIONS | XLC | technology_and_growth | 6.21% | 9.99% | -1.72% | 23.13% | -12.36% | 0.066 | 0.585 | 0.688 | -2.85% |
| CONSUMER_DISCRETIONARY | XLY | consumer_cyclical | 2.06% | -0.85% | 4.26% | 23.44% | -8.07% | 0.112 | 0.767 | 0.999 | -4.80% |
| CONSUMER_STAPLES | XLP | consumer_defensive | -1.02% | -4.43% | 10.21% | 18.41% | -5.35% | 0.791 | -0.008 | -0.008 | -4.90% |
| HEALTHCARE | XLV | healthcare_and_biotech | 0.21% | -1.77% | 19.23% | 19.66% | -7.26% | 0.511 | 0.261 | 0.285 | -5.74% |
| FINANCIALS | XLF | financials | 2.80% | -3.26% | 5.69% | 18.43% | -10.79% | 0.621 | 0.589 | 0.594 | -6.82% |
| INDUSTRIALS | XLI | industrials_and_defense | 3.18% | 1.17% | -7.01% | 23.37% | -8.86% | 0.641 | 0.756 | 0.937 | -10.06% |
| ENERGY | XLE | energy | 4.59% | -2.41% | 14.64% | 26.66% | -18.65% | -0.134 | -0.096 | -0.145 | -12.95% |
| MATERIALS | XLB | materials_and_mining | 0.31% | -2.85% | -0.23% | 21.10% | -11.06% | 0.229 | 0.567 | 0.690 | -8.62% |
| UTILITIES | XLU | rate_sensitive_defensive | 2.47% | -2.09% | -1.70% | 16.17% | -6.36% | -0.102 | 0.163 | 0.164 | -7.62% |
| REAL_ESTATE | XLRE | rate_sensitive_defensive | 1.90% | 0.96% | -0.96% | 16.00% | -5.90% | 0.720 | 0.314 | 0.296 | -2.76% |
| INTERMEDIATE_TREASURY | IEF | rates_and_duration | -1.06% | -1.92% | 0.33% | 6.52% | -2.12% | 0.433 | 0.081 | 0.027 | -3.93% |
| LONG_TREASURY | TLT | rates_and_duration | -2.47% | -2.17% | -2.76% | 11.75% | -5.30% | 0.219 | 0.096 | 0.061 | -8.09% |
| TIPS | TIP | rates_and_duration | -1.02% | -2.71% | 0.42% | 4.50% | -1.84% | 0.258 | 0.038 | 0.009 | -3.03% |
| INVESTMENT_GRADE_CREDIT | LQD | credit | -0.55% | -1.75% | -1.25% | 6.11% | -2.77% | -0.347 | 0.312 | 0.112 | -3.68% |
| HIGH_YIELD_CREDIT | HYG | credit | 0.63% | -1.93% | 0.37% | 4.05% | -2.04% | -0.048 | 0.698 | 0.174 | -2.21% |
| AGGREGATE_BONDS | AGG | rates_and_duration | -0.76% | -2.02% | 0.68% | 5.01% | -1.86% | 0.683 | 0.185 | 0.050 | -2.35% |
| DEVELOPED_EX_US | VEA | international_equity | 0.21% | -3.08% | -3.97% | 20.14% | -12.50% | 1.384 | 0.813 | 0.997 | -11.25% |
| EMERGING_MARKETS | VWO | international_equity | 0.93% | -2.02% | -8.95% | 25.21% | -17.15% | 2.175 | 0.844 | 1.104 | -13.70% |
| EUROPE | VGK | international_equity | 0.18% | -3.73% | -0.56% | 18.01% | -8.85% | 0.421 | 0.731 | 0.796 | -10.13% |
| JAPAN | EWJ | international_equity | 3.99% | 0.70% | -4.02% | 25.76% | -16.00% | -0.148 | 0.799 | 1.173 | -9.58% |
| CHINA | MCHI | international_equity | 1.20% | -1.74% | -7.07% | 19.66% | -15.17% | 0.204 | 0.498 | 0.617 | -25.77% |
| INDIA | INDA | international_equity | -1.24% | -1.30% | 8.16% | 15.41% | -5.65% | 0.255 | 0.389 | 0.403 | -3.52% |
| GOLD | IAU | precious_metals | -1.19% | -3.63% | -8.96% | 26.95% | -19.26% | 0.643 | 0.396 | 0.751 | -33.10% |
| BROAD_COMMODITIES | PDBC | non_energy_commodities | 3.15% | -3.24% | 11.26% | 18.11% | -16.82% | 0.613 | -0.164 | -0.225 | -13.86% |
| SEMICONDUCTORS | SMH | technology_and_growth | 12.60% | 1.88% | -25.89% | 65.75% | -36.89% | 0.086 | 0.811 | 2.520 | -30.16% |
| SOFTWARE | IGV | technology_and_growth | 8.97% | 6.34% | 12.23% | 32.44% | -18.65% | -0.544 | 0.538 | 1.163 | -7.15% |
| BROAD_AI_TECH | AIQ | technology_and_growth | 8.49% | 6.93% | -11.92% | 36.84% | -23.91% | -0.268 | 0.868 | 1.784 | -15.08% |
| AUTONOMOUS_ROBOTICS | ARKQ | technology_and_growth | 8.42% | 7.54% | -19.86% | 45.21% | -28.53% | 0.490 | 0.816 | 1.958 | -24.61% |
| CYBERSECURITY | CIBR | technology_and_growth | 12.37% | 20.02% | 16.70% | 42.33% | -17.26% | 1.675 | 0.527 | 1.147 | 0.00% |
| SOLAR | TAN | clean_energy | 4.82% | 3.11% | -35.28% | 43.12% | -26.95% | -0.260 | 0.642 | 1.625 | -47.67% |
| METALS_MINING | XME | materials_and_mining | 5.87% | -0.23% | -20.79% | 40.09% | -28.27% | -0.231 | 0.664 | 1.642 | -34.17% |
| EQUAL_WEIGHT_SP500 | RSP | diversified_us_equity | 2.55% | -0.64% | 3.86% | 16.43% | -7.12% | 0.340 | 0.803 | 0.657 | -3.46% |
| BIOTECH | XBI | healthcare_and_biotech | 1.43% | 7.20% | 0.19% | 36.29% | -13.40% | -0.353 | 0.527 | 1.047 | -6.74% |
| REGIONAL_BANKS | KRE | financials | -0.61% | -14.19% | -2.57% | 18.99% | -18.74% | 2.483 | 0.419 | 0.541 | -21.06% |
| AEROSPACE_DEFENSE | ITA | industrials_and_defense | 2.78% | 7.13% | -11.01% | 25.95% | -9.65% | -0.570 | 0.583 | 0.918 | -11.31% |
| CANADA | EWC | international_equity | 1.99% | -0.43% | -0.29% | 18.89% | -11.24% | 0.893 | 0.695 | 0.692 | -8.33% |
| UNITED_KINGDOM | EWU | international_equity | -0.20% | -1.66% | 1.93% | 17.78% | -8.56% | 0.167 | 0.592 | 0.616 | -7.17% |
| AUSTRALIA | EWA | international_equity | 0.76% | -3.31% | -0.79% | 18.54% | -12.67% | 0.123 | 0.664 | 0.801 | -11.36% |
| SOUTH_KOREA | EWY | international_equity | 3.26% | 4.49% | -27.80% | 62.12% | -36.01% | -0.344 | 0.684 | 2.732 | -34.30% |
| TAIWAN | EWT | international_equity | 8.24% | 1.35% | -18.05% | 68.10% | -36.64% | 1.296 | 0.821 | 2.346 | -26.10% |
| BRAZIL | EWZ | international_equity | 4.40% | 3.02% | -11.42% | 57.74% | -34.45% | 0.014 | 0.379 | 0.875 | -28.48% |
| MEXICO | EWW | international_equity | 1.67% | -4.94% | -0.79% | 20.03% | -12.27% | 0.055 | 0.511 | 0.722 | -11.61% |
| SOUTH_AFRICA | EZA | international_equity | 1.90% | 1.11% | -7.17% | 32.19% | -18.69% | -0.272 | 0.608 | 1.312 | -24.78% |
| MORTGAGE_BACKED_BONDS | MBB | rates_and_duration | -0.99% | -1.97% | 0.35% | 6.25% | -2.18% | -0.053 | 0.179 | 0.058 | -2.56% |
| MUNICIPAL_BONDS | MUB | rates_and_duration | -0.67% | -3.42% | -0.38% | 5.68% | -2.68% | 0.709 | 0.230 | 0.059 | -3.97% |
| EMERGING_MARKET_BONDS | EMB | credit | 0.06% | -2.21% | -1.89% | 6.54% | -3.34% | 0.037 | 0.618 | 0.243 | -4.33% |
| INTERNATIONAL_BONDS | BNDX | rates_and_duration | -2.25% | -2.58% | 0.88% | 5.47% | -2.31% | 0.425 | 0.200 | 0.056 | -2.29% |
| SILVER | SLV | precious_metals | 0.40% | -6.90% | -26.70% | 47.95% | -39.34% | 0.652 | 0.436 | 1.769 | -64.11% |
| COPPER | CPER | non_energy_commodities | 3.72% | -5.83% | -7.37% | 26.07% | -24.04% | -0.657 | 0.560 | 1.044 | -21.22% |
| AGRICULTURE | DBA | non_energy_commodities | -1.15% | -4.15% | 0.71% | 10.45% | -10.64% | -0.199 | 0.099 | 0.070 | -12.58% |
| OIL | USO | energy | 6.46% | -2.62% | 26.29% | 42.13% | -24.86% | -1.297 | -0.341 | -1.118 | -18.63% |
| US_DOLLAR | UUP | currencies | -2.01% | -2.31% | 6.32% | 7.91% | -2.66% | 0.753 | -0.244 | -0.098 | -2.66% |
| EURO | FXE | currencies | -0.42% | -4.97% | -0.99% | 6.07% | -6.57% | -0.207 | 0.254 | 0.093 | -10.43% |
| YEN | FXY | currencies | 0.00% | -3.79% | 3.19% | 5.49% | -3.34% | -0.281 | 0.120 | 0.060 | -6.15% |
| BITCOIN_ETF | IBIT | crypto_assets | -3.92% | -30.48% | 1.52% | 46.81% | -49.29% | 1.657 | 0.517 | 1.529 | -54.42% |
| ETHEREUM_ETF | ETHA | crypto_assets | 2.69% | -18.92% | 7.98% | 52.46% | -50.90% | -0.235 | 0.531 | 2.011 | -56.73% |
