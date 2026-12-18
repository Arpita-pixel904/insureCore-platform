from typing import List
from .schemas import (
    ClaimRecord,
    FraudCheckRequest,
    FraudCheckResponse,
    RiskScoreRequest,
    RiskScoreResponse,
    SummaryResponse,
)


def compute_summary(claims: List[ClaimRecord]) -> SummaryResponse:
    total_claims = len(claims)
    total_claim_amount = round(sum(c.claim_amount for c in claims), 2)
    total_sum_insured = round(sum(c.sum_insured for c in claims), 2)
    loss_ratio = (
        round((total_claim_amount / total_sum_insured) * 100, 2)
        if total_sum_insured > 0
        else 0.0
    )
    approved_or_settled = sum(
        1 for c in claims if c.status in {"Approved", "Settled"}
    )
    return SummaryResponse(
        total_claims=total_claims,
        total_claim_amount=total_claim_amount,
        total_sum_insured=total_sum_insured,
        loss_ratio_percent=loss_ratio,
        approved_or_settled_count=approved_or_settled,
    )


def score_claim_risk(payload: RiskScoreRequest) -> RiskScoreResponse:
    ratio = payload.claim_amount / payload.sum_insured
    base = 20
    if ratio >= 0.7:
        base += 40
    elif ratio >= 0.4:
        base += 25
    elif ratio >= 0.15:
        base += 10

    base += min(25, payload.prior_claims_count * 8)
    if payload.days_since_policy_start < 30:
        base += 20
    elif payload.days_since_policy_start < 90:
        base += 10

    if payload.product.lower() == "commercial":
        base += 8

    score = min(100, base)
    if score >= 75:
        band, action = "High", "Escalate to Senior Adjuster & SIU Review"
    elif score >= 45:
        band, action = "Medium", "Manual Document Verification Required"
    else:
        band, action = "Low", "Eligible for Fast-Track Review"

    return RiskScoreResponse(
        risk_score=score, severity_band=band, recommended_action=action
    )


def check_fraud_anomalies(payload: FraudCheckRequest) -> FraudCheckResponse:
    flags: List[str] = []
    score = 0
    ratio = payload.claim_amount / payload.sum_insured

    if ratio >= 0.8:
        flags.append("Claim amount exceeds 80% of sum insured")
        score += 45
    if payload.days_since_policy_start <= 15:
        flags.append("Early claim filed within 15 days of policy start")
        score += 35
    if payload.prior_claims_count >= 3:
        flags.append("High claim frequency (3 or more prior claims)")
        score += 25

    score = min(100, score)
    return FraudCheckResponse(
        claim_number=payload.claim_number,
        anomaly_detected=score >= 50,
        anomaly_score=score,
        flags=flags,
    )