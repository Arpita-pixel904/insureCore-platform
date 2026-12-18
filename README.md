# InsureCore — Digital Insurance Policy, Underwriting & Claims Management Platform

**Project 12** | Full-stack insurance platform built with synthetic customers and policies for policy quotes, underwriting, endorsements, claims review, appeals, and settlements.

## Architecture & Tech Stack
- **Frontend:** Next.js 15, React 19 (App Router), TypeScript, Tailwind CSS (Vercel)
- **Backend:** Node.js, Express.js (Render, ES Modules, REST APIs, Zod, JWT + RBAC, `pg` Pool, Claims State Machine, Webhooks, Security Hardening)
- **Analytics Service:** Python, FastAPI (Render, Pydantic, Pytest, Auto Swagger UI)
- **Database:** PostgreSQL (`database/schema.sql`, `database/seed.sql`)
- **DevOps & Docs:** Docker Compose, Git Governance, GitHub Actions CI/CD, OpenAPI 3.0

## Assessment Progress (15/15 Complete)
- [x] Assessment 01 — Insurance frontend
- [x] Assessment 02 — Insurance backend APIs
- [x] Assessment 03 — Insurance database
- [x] Assessment 04 — Insurance access security
- [x] Assessment 05 — FastAPI claims analytics
- [x] Assessment 06 — Claims workflow engine
- [x] Assessment 07 — Insurance integrations
- [x] Assessment 08 — Docker stack
- [x] Assessment 09 — Git change governance
- [x] Assessment 10 — Insurance CI/CD
- [x] Assessment 11 — Insurance testing suite
- [x] Assessment 12 — Insurance API documentation
- [x] Assessment 13 — Insurance deployment
- [x] Assessment 14 — Security & audit hardening
- [x] Assessment 15 — InsureCore final review & submission

## Run Locally
### Frontend
```cmd
cd frontend
npm install
npm run dev