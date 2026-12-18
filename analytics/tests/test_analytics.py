from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health():
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_summary():
    res = client.get("/api/analytics/summary")
    assert res.status_code == 200
    body = res.json()
    assert body["total_claims"] >= 1
    assert body["loss_ratio_percent"] >= 0


def test_risk_score():
    res = client.post(
        "/api/analytics/risk-score",
        json={
            "product": "Health",
            "claim_amount": 500000,
            "sum_insured": 1000000,
            "prior_claims_count": 2,
            "days_since_policy_start": 40,
        },
    )
    assert res.status_code == 200
    assert res.json()["severity_band"] in {"Low", "Medium", "High"}


def test_fraud_check_flags_anomaly():
    res = client.post(
        "/api/analytics/fraud-check",
        json={
            "claim_number": "CLM-2026-999",
            "claim_amount": 900000,
            "sum_insured": 1000000,
            "days_since_policy_start": 5,
            "prior_claims_count": 3,
        },
    )
    assert res.status_code == 200
    assert res.json()["anomaly_detected"] is True