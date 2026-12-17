INSERT INTO quotes (applicant_name, product, coverage_amount, risk_score, estimated_premium, status)
VALUES
  ('Priya Joshi', 'Health', 1500000, 32, 24500, 'Quoted'),
  ('Vikram Nair', 'Commercial', 10000000, 61, 98000, 'Draft');

INSERT INTO policies (policy_number, holder_name, product, sum_insured, annual_premium, status, start_date, end_date)
VALUES
  ('INC-HL-2026-1001', 'Aarav Deshmukh', 'Health', 1000000, 18500, 'Active', '2026-01-15', '2027-01-14'),
  ('INC-MT-2026-1042', 'Sneha Kulkarni', 'Motor', 850000, 14200, 'Active', '2026-03-01', '2027-02-28'),
  ('INC-HM-2026-1109', 'Rohan Mehta', 'Home', 4500000, 21000, 'Pending Underwriting', '2026-12-01', '2027-11-30')
ON CONFLICT (policy_number) DO NOTHING;

INSERT INTO endorsements (policy_id, policy_number, change_type, description, premium_delta, status, requested_at)
SELECT id, policy_number, 'Add Dependent', 'Add spouse coverage under family floater', 6500, 'Pending', '2026-12-05'
FROM policies WHERE policy_number = 'INC-HL-2026-1001';

INSERT INTO claims (claim_number, policy_id, policy_number, claimant, incident_date, claim_amount, reason, status)
SELECT 'CLM-2026-501', id, policy_number, 'Aarav Deshmukh', '2026-11-10', 85000, 'Hospitalization & surgical recovery', 'Under Review'
FROM policies WHERE policy_number = 'INC-HL-2026-1001'
ON CONFLICT (claim_number) DO NOTHING;

INSERT INTO claims (claim_number, policy_id, policy_number, claimant, incident_date, claim_amount, reason, status)
SELECT 'CLM-2026-509', id, policy_number, 'Sneha Kulkarni', '2026-11-28', 42000, 'Front bumper & headlight collision damage', 'Approved'
FROM policies WHERE policy_number = 'INC-MT-2026-1042'
ON CONFLICT (claim_number) DO NOTHING;

INSERT INTO settlements (claim_id, claim_number, beneficiary, approved_amount, payout_mode, settlement_date, status)
SELECT id, claim_number, 'Sneha Kulkarni', 42000, 'NEFT', '2026-12-10', 'Processed'
FROM claims WHERE claim_number = 'CLM-2026-509';