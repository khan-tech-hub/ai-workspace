# Branch Strategy

## Default Branch

- Use `main` as the protected integration branch.

## Branch Model

- Create short-lived feature branches for each change.
- Keep branch names descriptive, such as `feature/authentication`, `fix/ci-pipeline`, or `docs/onboarding`.
- Merge through pull requests rather than directly pushing to `main`.

## Release Flow

- Merge validated work into `main`.
- Use tags or release branches when preparing formally released versions.
