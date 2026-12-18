# Assessment 06 — Claims Workflow Engine

## Summary
Implemented a deterministic state-machine workflow engine for **InsureCore** claims with strict transition validation (`409 Conflict` on invalid jumps), appeals support, and an audit trail.

## Allowed Transitions
- `Submitted` → `Under Review`, `Rejected`
- `Under Review` → `Approved`, `Rejected`
- `Rejected` → `Appealed`
- `Appealed` → `Under Review`, `Approved`, `Rejected`
- `Approved` → `Settled`
- `Settled` → *(terminal state)*

## New Endpoint
- `GET /api/claims/:id/audit` — Returns the claim's full transition audit trail.