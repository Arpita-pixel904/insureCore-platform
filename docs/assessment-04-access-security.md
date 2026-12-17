# Assessment 04 — Insurance Access Security

## Summary
Implemented JWT authentication and Role-Based Access Control (RBAC) for **InsureCore** using `jsonwebtoken` and `bcryptjs`.

## Roles
- `customer`
- `agent`
- `underwriter`
- `adjuster`
- `admin`

## Auth Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (protected via `Bearer` token)