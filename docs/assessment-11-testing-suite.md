# Assessment 11 — Insurance Testing Suite

## Summary
Expanded the automated testing suite across **InsureCore** backend and analytics microservices.

## Test Suites
- **Backend Core APIs:** `backend/src/__tests__/backend.test.js`
- **Claims Workflow State Machine:** `backend/src/__tests__/workflow.test.js`
- **Integrations & Idempotent Webhooks:** `backend/src/__tests__/integrations.test.js`
- **Authentication & JWT Security:** `backend/src/__tests__/auth.test.js`
- **FastAPI Claims Analytics:** `analytics/tests/test_analytics.py`

## Commands
```cmd
cd backend && npm test
cd analytics && python -m pytest