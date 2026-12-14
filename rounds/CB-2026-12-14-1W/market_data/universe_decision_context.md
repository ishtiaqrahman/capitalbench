# Full-Universe Horizon-Specific Decision Context

Profile: weekly. All values stop at the requested close and are sorted by frozen option order, not performance.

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
| active_return_dispersion_5s | 2.44% |

## Option Decision Context

| option_id | symbol | economic_exposure_cluster | return_3s | active_return_5s | prior_16s_active_return | volatility_21s | max_drawdown_21s | volume_zscore_5v60 | corr_spy_63s | beta_spy_63s | distance_52w_high |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CASH |  | capital_preservation | 0.00% | 3.13% | 4.18% | 0.00% | 0.00% | 0.000 |  | 0.000 |  |
| SHORT_TREASURY | BIL | capital_preservation | 0.05% | 3.21% | 4.44% | 0.19% | 0.00% | -0.101 | 0.027 | 0.000 | 0.00% |
| SP500 | SPY | diversified_us_equity | -2.63% | 0.00% | 0.00% | 27.02% | -9.21% | 0.011 | 1.000 | 1.000 | -9.47% |
| TOTAL_US_MARKET | VTI | diversified_us_equity | -2.62% | -0.07% | 0.34% | 26.40% | -9.15% | 0.337 | 0.998 | 0.984 | -9.12% |
| NASDAQ100 | QQQ | technology_and_growth | -1.41% | 1.02% | -1.03% | 40.91% | -11.87% | 0.010 | 0.959 | 1.493 | -15.68% |
| LARGE_GROWTH | IWF | technology_and_growth | -1.73% | 0.18% | -1.48% | 43.71% | -12.78% | 1.914 | 0.961 | 1.511 | -17.35% |
| LARGE_VALUE | IWD | diversified_us_equity | -3.37% | -0.25% | 1.70% | 16.49% | -6.22% | 0.612 | 0.825 | 0.565 | -6.30% |
| MID_CAP | IJH | diversified_us_equity | -2.53% | -0.91% | 2.85% | 23.83% | -8.20% | -0.285 | 0.883 | 0.820 | -9.78% |
| SMALL_CAP | IWM | diversified_us_equity | -2.68% | -1.42% | 1.60% | 24.75% | -9.35% | 0.003 | 0.878 | 0.905 | -13.49% |
| SMALL_VALUE | IWN | diversified_us_equity | -3.04% | -1.56% | 0.41% | 19.60% | -8.28% | 1.432 | 0.783 | 0.652 | -12.59% |
| DIVIDEND | SCHD | diversified_us_equity | -3.60% | -0.85% | 3.32% | 16.81% | -6.04% | 0.990 | 0.448 | 0.326 | -5.30% |
| LOW_VOL | SPLV | diversified_us_equity | -3.63% | -1.40% | 4.27% | 13.28% | -4.86% | 1.104 | 0.321 | 0.210 | -4.86% |
| MOMENTUM | MTUM | diversified_us_equity | -3.03% | -1.65% | 1.10% | 42.38% | -13.11% | -0.134 | 0.868 | 1.581 | -25.79% |
| TECHNOLOGY | XLK | technology_and_growth | -2.18% | 0.18% | -3.60% | 52.42% | -14.54% | 0.185 | 0.928 | 1.828 | -22.74% |
| COMMUNICATIONS | XLC | technology_and_growth | -0.71% | 5.86% | 3.65% | 27.07% | -7.97% | 0.365 | 0.635 | 0.713 | -6.74% |
| CONSUMER_DISCRETIONARY | XLY | consumer_cyclical | -1.64% | -0.77% | 3.32% | 26.13% | -7.05% | 0.038 | 0.821 | 0.916 | -6.85% |
| CONSUMER_STAPLES | XLP | consumer_defensive | -2.94% | -0.48% | 5.46% | 15.40% | -3.67% | -0.173 | 0.025 | 0.022 | -3.67% |
| HEALTHCARE | XLV | healthcare_and_biotech | -3.05% | -0.06% | 2.29% | 20.99% | -6.20% | -0.036 | 0.362 | 0.338 | -5.38% |
| FINANCIALS | XLF | financials | -3.65% | -0.66% | 0.46% | 18.13% | -7.45% | 0.161 | 0.634 | 0.550 | -8.26% |
| INDUSTRIALS | XLI | industrials_and_defense | -1.94% | -1.04% | 3.99% | 27.89% | -8.54% | 0.446 | 0.837 | 0.902 | -12.09% |
| ENERGY | XLE | energy | -6.13% | -3.37% | 3.45% | 25.63% | -9.45% | -0.197 | 0.056 | 0.072 | -16.00% |
| MATERIALS | XLB | materials_and_mining | -2.48% | -2.06% | 3.37% | 26.40% | -8.83% | 0.698 | 0.644 | 0.642 | -7.50% |
| UTILITIES | XLU | rate_sensitive_defensive | -4.37% | -2.72% | 5.52% | 16.19% | -6.36% | -0.356 | 0.332 | 0.259 | -10.57% |
| REAL_ESTATE | XLRE | rate_sensitive_defensive | -1.13% | 1.35% | 3.66% | 14.57% | -4.78% | 0.130 | 0.445 | 0.346 | -4.51% |
| INTERMEDIATE_TREASURY | IEF | rates_and_duration | 0.95% | 4.07% | 4.44% | 6.61% | -1.49% | -0.170 | -0.242 | -0.076 | -3.21% |
| LONG_TREASURY | TLT | rates_and_duration | 1.74% | 4.71% | 4.07% | 12.26% | -2.58% | -0.474 | -0.148 | -0.082 | -6.40% |
| TIPS | TIP | rates_and_duration | 0.54% | 3.79% | 3.89% | 4.61% | -1.13% | -0.766 | -0.266 | -0.059 | -2.27% |
| INVESTMENT_GRADE_CREDIT | LQD | credit | 0.54% | 3.66% | 3.90% | 5.51% | -1.17% | -0.611 | 0.028 | 0.009 | -3.34% |
| HIGH_YIELD_CREDIT | HYG | credit | -0.12% | 2.83% | 3.39% | 3.34% | -1.32% | -0.525 | 0.608 | 0.120 | -2.80% |
| AGGREGATE_BONDS | AGG | rates_and_duration | 0.66% | 3.77% | 4.26% | 4.91% | -1.04% | 0.427 | -0.142 | -0.035 | -1.84% |
| DEVELOPED_EX_US | VEA | international_equity | -2.83% | 0.13% | 1.33% | 23.35% | -9.01% | 1.063 | 0.910 | 0.858 | -10.49% |
| EMERGING_MARKETS | VWO | international_equity | -1.47% | 0.97% | -1.03% | 33.00% | -11.53% | 1.449 | 0.927 | 1.089 | -13.46% |
| EUROPE | VGK | international_equity | -3.03% | 0.68% | 0.59% | 19.33% | -7.66% | 0.886 | 0.733 | 0.626 | -9.49% |
| JAPAN | EWJ | international_equity | -2.70% | -0.76% | 2.70% | 28.39% | -9.43% | -0.397 | 0.920 | 1.097 | -12.17% |
| CHINA | MCHI | international_equity | 0.34% | 4.93% | -3.93% | 22.06% | -9.21% | 0.065 | 0.456 | 0.440 | -25.72% |
| INDIA | INDA | international_equity | 0.15% | 4.50% | 6.11% | 14.75% | -1.83% | -0.437 | 0.015 | 0.012 | -2.29% |
| GOLD | IAU | precious_metals | -1.15% | 1.37% | -0.82% | 32.60% | -11.54% | 0.649 | 0.527 | 0.678 | -31.20% |
| BROAD_COMMODITIES | PDBC | non_energy_commodities | -2.88% | -0.48% | 0.88% | 17.30% | -7.08% | 0.879 | -0.075 | -0.065 | -15.90% |
| SEMICONDUCTORS | SMH | technology_and_growth | 0.97% | 0.01% | -8.88% | 85.24% | -21.09% | -0.184 | 0.872 | 2.659 | -36.16% |
| SOFTWARE | IGV | technology_and_growth | -5.42% | -0.66% | 2.89% | 36.18% | -10.34% | 0.011 | 0.766 | 1.161 | -13.83% |
| BROAD_AI_TECH | AIQ | technology_and_growth | -1.25% | 1.57% | -1.83% | 46.24% | -14.84% | -0.393 | 0.939 | 1.640 | -20.97% |
| AUTONOMOUS_ROBOTICS | ARKQ | technology_and_growth | 0.33% | 0.31% | -3.86% | 55.29% | -18.65% | 0.598 | 0.867 | 1.851 | -30.56% |
| CYBERSECURITY | CIBR | technology_and_growth | -5.69% | -1.65% | 19.99% | 51.17% | -5.69% | 0.678 | 0.622 | 1.247 | -5.69% |
| SOLAR | TAN | clean_energy | -2.27% | -1.41% | -8.63% | 51.82% | -22.71% | -0.748 | 0.694 | 1.453 | -50.52% |
| METALS_MINING | XME | materials_and_mining | -3.79% | -4.38% | -2.04% | 47.39% | -17.41% | 0.344 | 0.797 | 1.521 | -36.42% |
| EQUAL_WEIGHT_SP500 | RSP | diversified_us_equity | -2.70% | -0.45% | 2.89% | 18.80% | -6.83% | 0.049 | 0.824 | 0.624 | -5.11% |
| BIOTECH | XBI | healthcare_and_biotech | -0.79% | -1.83% | 9.41% | 39.59% | -10.32% | -0.896 | 0.618 | 1.096 | -7.80% |
| REGIONAL_BANKS | KRE | financials | -4.71% | -3.21% | -4.30% | 16.27% | -14.27% | 2.138 | 0.474 | 0.421 | -19.29% |
| AEROSPACE_DEFENSE | ITA | industrials_and_defense | 1.16% | 3.36% | 4.08% | 27.80% | -9.65% | -0.666 | 0.679 | 0.806 | -13.01% |
| CANADA | EWC | international_equity | -2.95% | -0.01% | 1.48% | 22.01% | -9.24% | -0.301 | 0.756 | 0.678 | -9.00% |
| UNITED_KINGDOM | EWU | international_equity | -3.14% | 0.34% | 3.82% | 18.84% | -6.73% | 1.443 | 0.573 | 0.484 | -6.22% |
| AUSTRALIA | EWA | international_equity | -3.73% | -1.37% | 1.69% | 20.96% | -9.08% | -0.419 | 0.721 | 0.634 | -10.02% |
| SOUTH_KOREA | EWY | international_equity | -2.83% | -0.71% | 4.36% | 69.61% | -16.61% | -0.543 | 0.823 | 2.445 | -35.04% |
| TAIWAN | EWT | international_equity | -4.24% | -5.16% | -6.15% | 93.20% | -25.37% | 0.034 | 0.905 | 2.862 | -30.18% |
| BRAZIL | EWZ | international_equity | -1.43% | 0.21% | 0.20% | 48.03% | -12.02% | -0.449 | 0.279 | 0.772 | -30.55% |
| MEXICO | EWW | international_equity | -2.43% | -0.16% | -2.36% | 23.49% | -9.88% | 0.192 | 0.398 | 0.387 | -12.26% |
| SOUTH_AFRICA | EZA | international_equity | -1.86% | 1.65% | -3.83% | 39.97% | -15.85% | -0.529 | 0.555 | 0.857 | -24.11% |
| MORTGAGE_BACKED_BONDS | MBB | rates_and_duration | 0.92% | 3.89% | 4.47% | 5.92% | -1.31% | -0.137 | -0.127 | -0.039 | -1.83% |
| MUNICIPAL_BONDS | MUB | rates_and_duration | -0.37% | 2.26% | 3.26% | 5.18% | -1.77% | 0.079 | 0.017 | 0.005 | -3.23% |
| EMERGING_MARKET_BONDS | EMB | credit | -0.04% | 3.17% | 2.46% | 6.45% | -2.34% | -0.866 | 0.523 | 0.170 | -4.40% |
| INTERNATIONAL_BONDS | BNDX | rates_and_duration | 0.42% | 3.80% | 4.85% | 3.64% | -0.63% | -0.097 | -0.002 | -0.000 | -0.10% |
| SILVER | SLV | precious_metals | -3.44% | -2.62% | -6.39% | 60.66% | -21.03% | 0.045 | 0.638 | 1.470 | -62.77% |
| COPPER | CPER | non_energy_commodities | -1.96% | -0.03% | -6.90% | 31.50% | -13.89% | -0.646 | 0.625 | 0.782 | -21.58% |
| AGRICULTURE | DBA | non_energy_commodities | -0.99% | 1.54% | 4.63% | 10.88% | -2.58% | -0.549 | 0.278 | 0.143 | -11.63% |
| OIL | USO | energy | -6.05% | -3.88% | 2.13% | 42.34% | -11.78% | -1.268 | -0.319 | -0.657 | -23.98% |
| US_DOLLAR | UUP | currencies | 0.73% | 3.66% | 6.42% | 5.60% | -0.60% | 1.723 | -0.019 | -0.005 | -0.33% |
| EURO | FXE | currencies | -0.77% | 2.68% | 1.94% | 6.21% | -2.94% | -0.141 | 0.070 | 0.019 | -9.74% |
| YEN | FXY | currencies | -0.40% | 2.62% | 3.77% | 4.94% | -2.09% | -0.644 | -0.259 | -0.072 | -5.95% |
| BITCOIN_ETF | IBIT | crypto_assets | -2.12% | -1.48% | -30.60% | 64.60% | -37.78% | 1.033 | 0.589 | 1.409 | -52.60% |
| ETHEREUM_ETF | ETHA | crypto_assets | 0.12% | -3.38% | -22.07% | 60.47% | -31.13% | -0.069 | 0.643 | 1.622 | -57.73% |
