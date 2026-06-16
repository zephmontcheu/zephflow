# Workflow Rules

## Branching Strategy
- **Main Branch:** `main` (requires PR and human approval).
- **Feature Branches:** `feature/<track-id>-<description>`
- **Bugfix Branches:** `bugfix/<track-id>-<description>`

## Validation & Reviews
- **Cross-Agent Reviews:** Before assigning to a human, code must pass a Security/Quality agent review and a Specification Validator review.
- **Human-in-the-Loop:** A human must explicitly approve the code via the UI before a PR can be merged into `main`.
- **CI/CD Triggers:** Automated test suites and linting must pass on all branches before review. If CI fails, the Developer Agent is triggered to attempt automatic fixes up to 3 times.

## Deployment
- Merging to `main` triggers an automatic deployment to the staging environment.
- Production deployment requires manual trigger from the UI after staging validation.
