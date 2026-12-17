# Assessment 03 — Insurance Database (PostgreSQL)

## Summary
Designed and seeded the relational PostgreSQL database for **InsureCore** and added a reusable `pg` connection pool in the Express backend.

## Tables
- `users` — Role-based accounts (`customer`, `agent`, `underwriter`, `adjuster`, `admin`)
- `quotes` — Underwriting quotes and risk scores
- `policies` — Policy records and coverage terms
- `endorsements` — Policy modification requests linked to `policies`
- `claims` — Claims lifecycle records linked to `policies`
- `settlements` — Payout schedules linked to `claims`