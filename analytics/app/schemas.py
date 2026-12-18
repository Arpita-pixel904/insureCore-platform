from pydantic import BaseModel, Field
from typing import List


class ClaimRecord(BaseModel):
    claim_number: str
    product: str
    claim_amount: float = Field(..., gt=0)
    sum_insured: float = Field(..., gt=0)
    status: str


class SummaryResponse(BaseModel):
    total_claims: int
    total_claim_amount: float
    total_sum_insured: float
    loss_ratio_percent: float
    approved_or_settled_count: int


class RiskScoreRequest(BaseModel):
    product: str
    claim_amount: float = Field(..., gt=0)
    sum_insured: float = Field(..., gt=0)
    prior_claims_count: int = Field(default=0, ge=0)
    days_since_policy_start: int = Field(default=120, ge=0)


class RiskScoreResponse(BaseModel):
    risk_score: int
    severity_band: str
    recommended_action: str


class FraudCheckRequest(BaseModel):
    claim_number: str
    claim_amount: float = Field(..., gt=0)
    sum_insured: float = Field(..., gt=0)
    days_since_policy_start: int = Field(..., ge=0)
    prior_claims_count: int = Field(default=0, ge=0)


class FraudCheckResponse(BaseModel):
    claim_number: str
    anomaly_detected: bool
    anomaly_score: int
    flags: List[str]