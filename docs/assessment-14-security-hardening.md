# Assessment 14 — Security & Audit Hardening

## Summary
Hardened the **InsureCore** backend with production security controls and structured observability.

## Controls Implemented
- **Security Headers:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-XSS-Protection`, `Referrer-Policy`, `Permissions-Policy`, and disabled `X-Powered-By`.
- **Rate Limiting:** In-memory sliding window limiter (100 requests per 15 minutes per IP) returning `429 Too Many Requests`.
- **Payload Size Limit:** `express.json({ limit: "1mb" })` to mitigate oversized payload abuse.
- **Structured Audit Logging:** JSON access logs recording HTTP method, path, status code, duration (`durationMs`), and ISO timestamp.