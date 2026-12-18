from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .schemas import (
    ClaimRecord,
    FraudCheckRequest,
    FraudCheckResponse,
    RiskScoreRequest,
    RiskScoreResponse,
    SummaryResponse,
)
from .service import check_fraud_anomalies, compute_summary, score_claim_risk

app = FastAPI(
    title="InsureCore Claims Analytics Service",
    version="1.0.0",
    description="FastAPI microservice for claims loss ratio, risk scoring, and fraud anomaly detection.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

SYNTHETIC_CLAIMS = [
    ClaimRecord(
        claim_number="CLM-2026-501",
        product="Health",
        claim_amount=85000,
        sum_insured=1000000,
        status="Under Review",
    ),
    ClaimRecord(
        claim_number="CLM-2026-509",
        product="Motor",
        claim_amount=42000,
        sum_insured=850000,
        status="Approved",
    ),
]


@app.get("/health")
def health():
    return {"status": "ok", "service": "insurecore-analytics"}


@app.get("/api/analytics/summary", response_model=SummaryResponse)
def get_summary():
    return compute_summary(SYNTHETIC_CLAIMS)


@app.post("/api/analytics/risk-score", response_model=RiskScoreResponse)
def post_risk_score(payload: RiskScoreRequest):
    return score_claim_risk(payload)


@app.post("/api/analytics/fraud-check", response_model=FraudCheckResponse)
def post_fraud_check(payload: FraudCheckRequest):
    return check_fraud_anomalies(payload)