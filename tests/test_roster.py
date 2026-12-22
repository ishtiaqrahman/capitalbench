from pathlib import Path

import pytest

from capitalbench.config import load_model_configs
from capitalbench.roster import (
    active_portfolio_v2_model_ids,
    canonical_portfolio_v2_model_ids,
    portfolio_v2_roster_version,
    validate_official_portfolio_v2_roster,
    validate_official_portfolio_v2_run_manifest,
)


PROJECT_ROOT = Path(__file__).resolve().parents[1]
EXPECTED_PORTFOLIO_V2_MODEL_IDS = {
    "openai-gpt-5-5",
    "openai-gpt-5-6-sol",
    "anthropic-claude-opus-4-7",
    "anthropic-claude-opus-4-8",
    "anthropic-claude-opus-5",
    "anthropic-claude-fable-5",
    "anthropic-claude-fable-5-1",
    "google-gemini-3-1-pro",
    "xai-grok-4-3",
    "xai-grok-4-5",
    "xai-grok-4-6",
}
EXPECTED_POST_OPUS_4_7_RETIREMENT_MODEL_IDS = EXPECTED_PORTFOLIO_V2_MODEL_IDS - {
    "anthropic-claude-opus-4-7"
}
EXPECTED_PRE_FABLE_5_1_ACTIVE_MODEL_IDS = EXPECTED_POST_OPUS_4_7_RETIREMENT_MODEL_IDS - {
    "openai-gpt-5-5",
    "anthropic-claude-fable-5-1",
}
EXPECTED_POST_OPUS_4_8_RETIREMENT_MODEL_IDS = EXPECTED_PRE_FABLE_5_1_ACTIVE_MODEL_IDS - {
    "anthropic-claude-opus-4-8"
}
EXPECTED_PRE_GROK_4_6_MODEL_IDS = EXPECTED_PRE_FABLE_5_1_ACTIVE_MODEL_IDS - {
    "xai-grok-4-6"
}
EXPECTED_POST_FABLE_5_RETIREMENT_MODEL_IDS = (
    EXPECTED_POST_OPUS_4_8_RETIREMENT_MODEL_IDS
    - {"anthropic-claude-fable-5"}
) | {"anthropic-claude-fable-5-1"}


def test_canonical_portfolio_v2_roster_preserves_history_and_adds_successors() -> None:
    assert set(canonical_portfolio_v2_model_ids()) == EXPECTED_PORTFOLIO_V2_MODEL_IDS | {
        "anthropic-claude-opus-5-6",
        "openai-gpt-6-astra", "anthropic-claude-opus-5-5", "google-gemini-4-argon",
        "openai-gpt-6-3-astra", "anthropic-claude-fable-5-2", "google-gemini-4-carbon", "xai-grok-4-7", "google-gemini-4-neon"
    }


def test_opus_56_replaces_only_opus_55_at_cutover() -> None:
    before = set(active_portfolio_v2_model_ids("2026-12-22T03:02:17Z"))
    after = set(active_portfolio_v2_model_ids("2026-12-22T03:02:18Z"))
    assert len(before) == len(after) == 6
    assert before - after == {"anthropic-claude-opus-5-5"}
    assert after - before == {"anthropic-claude-opus-5-6"}


def test_december_refresh_keeps_six_models_and_retires_five() -> None:
    before = set(active_portfolio_v2_model_ids("2026-12-14T16:11:36Z"))
    after = set(active_portfolio_v2_model_ids("2026-12-14T16:11:37Z"))
    assert before & after == {"anthropic-claude-opus-5-5"}
    assert len(before) == len(after) == 6
    assert after - before == {
        "openai-gpt-6-3-astra", "anthropic-claude-fable-5-2", "google-gemini-4-carbon",
        "google-gemini-4-neon", "xai-grok-4-7",
    }


def test_argon_replaces_gemini_only_from_its_eligibility_timestamp() -> None:
    before = set(active_portfolio_v2_model_ids("2026-10-14T20:38:27Z"))
    after = set(active_portfolio_v2_model_ids("2026-10-14T20:38:28Z"))
    assert "google-gemini-3-1-pro" in before
    assert "google-gemini-4-argon" not in before
    assert after == (before - {"google-gemini-3-1-pro"}) | {"google-gemini-4-argon"}
    assert len(after) == 7


def test_grok_4_3_retirement_is_forward_only() -> None:
    before = set(active_portfolio_v2_model_ids("2026-10-18T02:19:41Z"))
    after = set(active_portfolio_v2_model_ids("2026-10-18T02:19:42Z"))
    assert "xai-grok-4-3" in before
    assert after == before - {"xai-grok-4-3"}
    assert len(after) == 6
    configs = load_model_configs(PROJECT_ROOT / "configs" / "models.v2.yaml")
    retired = next(config for config in configs if config.model_id == "xai-grok-4-3")
    assert retired.enabled
    assert retired.successor_model_id is None
    historical = [config for config in configs if config.model_id in before]
    assert set(validate_official_portfolio_v2_roster(
        "portfolio-v2.2", historical, before
    )) == before


def test_astra_replaces_sol_only_from_its_eligibility_timestamp() -> None:
    assert set(active_portfolio_v2_model_ids(
        "2026-09-05T02:39:59Z", round_id="CB-2026-09-04-1W"
    )) == EXPECTED_POST_FABLE_5_RETIREMENT_MODEL_IDS
    assert set(active_portfolio_v2_model_ids(
        "2026-09-05T02:40:00Z", round_id="CB-2026-09-04-1W"
    )) == (EXPECTED_POST_FABLE_5_RETIREMENT_MODEL_IDS - {"openai-gpt-5-6-sol"}) | {
        "openai-gpt-6-astra"
    }


def test_opus_5_5_replaces_opus_5_only_from_its_eligibility_timestamp() -> None:
    expected_before = (EXPECTED_POST_FABLE_5_RETIREMENT_MODEL_IDS - {"openai-gpt-5-6-sol"}) | {
        "openai-gpt-6-astra"
    }
    assert set(active_portfolio_v2_model_ids(
        "2026-09-23T04:52:19Z", round_id="CB-2026-09-23-1W"
    )) == expected_before
    assert set(active_portfolio_v2_model_ids(
        "2026-09-23T04:52:20Z", round_id="CB-2026-09-23-1W"
    )) == (expected_before - {"anthropic-claude-opus-5"}) | {
        "anthropic-claude-opus-5-5"
    }


def test_active_portfolio_v2_roster_excludes_models_after_retirement() -> None:
    pre_opus_5_ids = EXPECTED_PORTFOLIO_V2_MODEL_IDS - {
        "anthropic-claude-opus-5",
        "anthropic-claude-fable-5-1",
        "xai-grok-4-6",
    }
    assert set(active_portfolio_v2_model_ids("2026-07-20T23:59:59Z")) == pre_opus_5_ids
    assert set(active_portfolio_v2_model_ids("2026-07-21T00:00:00Z")) == (
        EXPECTED_POST_OPUS_4_7_RETIREMENT_MODEL_IDS
        - {"anthropic-claude-opus-5", "anthropic-claude-fable-5-1", "xai-grok-4-6"}
    )
    assert set(
        active_portfolio_v2_model_ids(
            "2026-07-24T00:00:00Z",
            round_id="CB-2026-07-24-1W",
        )
    ) == (
        EXPECTED_POST_OPUS_4_7_RETIREMENT_MODEL_IDS
        - {"anthropic-claude-fable-5-1", "xai-grok-4-6"}
    )
    assert set(
        active_portfolio_v2_model_ids(
            "2026-08-13T02:59:23Z",
            round_id="CB-2026-08-12-1W",
        )
    ) == (
        EXPECTED_POST_OPUS_4_7_RETIREMENT_MODEL_IDS
        - {"anthropic-claude-fable-5-1", "xai-grok-4-6"}
    )
    assert set(
        active_portfolio_v2_model_ids(
            "2026-08-13T02:59:24Z",
            round_id="CB-2026-08-12-1W",
        )
    ) == EXPECTED_PRE_GROK_4_6_MODEL_IDS
    assert set(
        active_portfolio_v2_model_ids(
            "2026-08-13T03:14:52Z",
            round_id="CB-2026-08-13-1W",
        )
    ) == EXPECTED_PRE_FABLE_5_1_ACTIVE_MODEL_IDS
    assert set(
        active_portfolio_v2_model_ids(
            "2026-08-19T05:54:19Z",
            round_id="CB-2026-08-19-1W",
        )
    ) == EXPECTED_PRE_FABLE_5_1_ACTIVE_MODEL_IDS
    assert set(
        active_portfolio_v2_model_ids(
            "2026-08-19T05:54:20Z",
            round_id="CB-2026-08-19-1W",
        )
    ) == EXPECTED_POST_OPUS_4_8_RETIREMENT_MODEL_IDS
    assert set(
        active_portfolio_v2_model_ids(
            "2026-09-04T01:24:55Z",
            round_id="CB-2026-09-03-1W",
        )
    ) == EXPECTED_POST_OPUS_4_8_RETIREMENT_MODEL_IDS
    assert set(
        active_portfolio_v2_model_ids(
            "2026-09-04T01:24:56Z",
            round_id="CB-2026-09-03-1W",
        )
    ) == EXPECTED_POST_FABLE_5_RETIREMENT_MODEL_IDS


def test_roster_version_is_order_independent() -> None:
    model_ids = list(EXPECTED_POST_FABLE_5_RETIREMENT_MODEL_IDS)
    assert portfolio_v2_roster_version(model_ids) == portfolio_v2_roster_version(reversed(model_ids))


def test_official_portfolio_v2_rejects_partial_roster() -> None:
    configs = load_model_configs(PROJECT_ROOT / "configs" / "models.v2.yaml")

    with pytest.raises(ValueError, match="complete frozen model roster"):
        validate_official_portfolio_v2_roster("portfolio-v2.0", configs[:4])


def test_official_portfolio_v2_2_accepts_exact_frozen_roster() -> None:
    configs = load_model_configs(PROJECT_ROOT / "configs" / "models.v2.yaml")
    active_configs = [
        config for config in configs if config.model_id in EXPECTED_POST_FABLE_5_RETIREMENT_MODEL_IDS
    ]

    actual_ids = validate_official_portfolio_v2_roster(
        "portfolio-v2.2",
        active_configs,
        EXPECTED_POST_FABLE_5_RETIREMENT_MODEL_IDS,
    )

    assert set(actual_ids) == EXPECTED_POST_FABLE_5_RETIREMENT_MODEL_IDS


def test_official_portfolio_v2_2_requires_frozen_roster() -> None:
    configs = load_model_configs(PROJECT_ROOT / "configs" / "models.v2.yaml")

    with pytest.raises(ValueError, match="freeze expected_model_ids"):
        validate_official_portfolio_v2_roster("portfolio-v2.2", configs)


def test_official_portfolio_v2_acceptance_rejects_wrong_count() -> None:
    with pytest.raises(ValueError, match="model_count"):
        validate_official_portfolio_v2_run_manifest(
            "portfolio-v2.0",
            {"model_count": 4, "model_ids": sorted(EXPECTED_PORTFOLIO_V2_MODEL_IDS)[:4]},
        )


def test_official_portfolio_v2_2_acceptance_uses_frozen_roster() -> None:
    model_ids = sorted(EXPECTED_POST_FABLE_5_RETIREMENT_MODEL_IDS)

    validate_official_portfolio_v2_run_manifest(
        "portfolio-v2.2",
        {"model_count": len(model_ids), "model_ids": model_ids},
        model_ids,
    )
