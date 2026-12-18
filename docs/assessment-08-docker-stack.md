# Assessment 08 — Docker Stack

## Summary
Containerized the full **InsureCore** stack with Docker Compose:
- `db` — PostgreSQL 16 Alpine with automatic `schema.sql` and `seed.sql` initialization
- `analytics` — Python FastAPI service on port `8000`
- `backend` — Node.js Express API on port `5000`
- `frontend` — Next.js 15 production build on port `3000`

## Run Locally with Docker
```cmd
docker compose up --build