# Contributing to InsureCore

## Branching Strategy
- `main` — Protected production-ready branch.
- `feat/<short-name>` — New features or assessment modules.
- `fix/<short-name>` — Bug fixes and hotfixes.
- `docs/<short-name>` — Documentation updates.

## Conventional Commits
Use clear commit prefixes:
- `feat(scope): ...`
- `fix(scope): ...`
- `test(scope): ...`
- `docs(scope): ...`
- `chore(scope): ...`

## Pull Request Policy
1. Create a feature branch from `main`.
2. Make focused commits and pass local tests.
3. Open a Pull Request using `.github/PULL_REQUEST_TEMPLATE.md`.
4. Ensure CI checks pass before merging into `main`.