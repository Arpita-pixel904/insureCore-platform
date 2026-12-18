# Assessment 09 — Git Change Governance

## Summary
Established Git change governance rules for **InsureCore**:
- `.github/CODEOWNERS` for ownership across critical paths (`database/`, `middleware/`, `claimsWorkflow.js`, `docker-compose.yml`).
- `.github/PULL_REQUEST_TEMPLATE.md` to enforce structured PR reviews and test checklists.
- `CONTRIBUTING.md` defining branching strategy and Conventional Commits standards.

## Recommended Branch Protection (GitHub Settings)
- Require a pull request before merging to `main`
- Require status checks to pass before merging
- Disallow force pushes and branch deletion on `main`