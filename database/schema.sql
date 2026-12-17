CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role VARCHAR(30) NOT NULL DEFAULT 'customer'
    CHECK (role IN ('customer', 'agent', 'underwriter', 'adjuster', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS quotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  applicant_name VARCHAR(100) NOT NULL,
  product VARCHAR(30) NOT NULL
    CHECK (product IN ('Health', 'Motor', 'Home', 'Commercial')),
  coverage_amount NUMERIC(14, 2) NOT NULL CHECK (coverage_amount >= 100000),
  risk_score INT NOT NULL CHECK (risk_score BETWEEN 1 AND 100),
  estimated_premium NUMERIC(12, 2) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Quoted'
    CHECK (status IN ('Draft', 'Quoted', 'Approved')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS policies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  policy_number VARCHAR(40) UNIQUE NOT NULL,
  holder_name VARCHAR(100) NOT NULL,
  product VARCHAR(30) NOT NULL
    CHECK (product IN ('Health', 'Motor', 'Home', 'Commercial')),
  sum_insured NUMERIC(14, 2) NOT NULL CHECK (sum_insured >= 100000),
  annual_premium NUMERIC(12, 2) NOT NULL CHECK (annual_premium > 0),
  status VARCHAR(30) NOT NULL DEFAULT 'Pending Underwriting'
    CHECK (status IN ('Active', 'Pending Underwriting', 'Expired', 'Cancelled')),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS endorsements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  policy_id UUID REFERENCES policies(id) ON DELETE CASCADE,
  policy_number VARCHAR(40) NOT NULL,
  change_type VARCHAR(60) NOT NULL,
  description TEXT NOT NULL,
  premium_delta NUMERIC(12, 2) NOT NULL DEFAULT 0,
  status VARCHAR(30) NOT NULL DEFAULT 'Pending'
    CHECK (status IN ('Pending', 'Approved', 'Applied')),
  requested_at DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS claims (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  claim_number VARCHAR(40) UNIQUE NOT NULL,
  policy_id UUID REFERENCES policies(id) ON DELETE SET NULL,
  policy_number VARCHAR(40) NOT NULL,
  claimant VARCHAR(100) NOT NULL,
  incident_date DATE NOT NULL,
  claim_amount NUMERIC(12, 2) NOT NULL CHECK (claim_amount > 0),
  reason TEXT NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Submitted'
    CHECK (status IN ('Submitted', 'Under Review', 'Approved', 'Rejected', 'Appealed', 'Settled')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS settlements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  claim_id UUID REFERENCES claims(id) ON DELETE SET NULL,
  claim_number VARCHAR(40) NOT NULL,
  beneficiary VARCHAR(100) NOT NULL,
  approved_amount NUMERIC(12, 2) NOT NULL CHECK (approved_amount > 0),
  payout_mode VARCHAR(10) NOT NULL CHECK (payout_mode IN ('NEFT', 'RTGS', 'IMPS')),
  settlement_date DATE NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'Scheduled'
    CHECK (status IN ('Processed', 'Scheduled')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_policies_number ON policies(policy_number);
CREATE INDEX IF NOT EXISTS idx_claims_policy_number ON claims(policy_number);
CREATE INDEX IF NOT EXISTS idx_claims_status ON claims(status);
CREATE INDEX IF NOT EXISTS idx_settlements_claim_number ON settlements(claim_number);