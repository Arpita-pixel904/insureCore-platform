# Assessment 10 — Insurance CI/CD

## Summary
Configured an automated **GitHub Actions** CI pipeline (`.github/workflows/ci.yml`) for **InsureCore** that runs on every push and pull request targeting `main`.

## Pipeline Jobs
1. **Backend API Tests:** Node.js 20 — installs dependencies and runs `npm test`.
2. **FastAPI Analytics Tests:** Python 3.12 — installs dependencies from `requirements.txt` and runs `python -m pytest`.
3. **Frontend Build Check:** Node.js 20 — installs dependencies and runs `npm run build`.