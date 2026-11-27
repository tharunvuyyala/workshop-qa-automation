# Workshop Management System: Test Automation

Automated API and end-to-end tests written in **TypeScript with Playwright** for my
Workshop Management System (React, Node.js, Express, MongoDB).

## What is tested
| Area | File | Examples |
|------|------|----------|
| Authentication (negative cases) | `tests/api/auth.spec.ts` | wrong password, missing fields, no token, tampered token |
| Role-based access control | `tests/api/rbac.spec.ts` | admin vs student permissions (201 vs 403), hidden fields |
| Input validation / boundaries | `tests/api/rbac.spec.ts` | empty title, negative and zero capacity |
| Login journey (UI) | `tests/e2e/login.spec.ts` | valid login, invalid login, blocked admin page |

## Design choices
- **Fixtures** (`tests/helpers/fixtures.ts`) give each test an authenticated API client per role.
- **Test-data factory** creates unique data per run so tests don't collide.
- **No retries** in the config: flaky tests get fixed, not retried.
- **CI** runs on every pull request via GitHub Actions and uploads the HTML report.

## Run locally
```bash
npm install
npx playwright install chromium
cp .env.example .env      # then fill in test accounts
npm test                  # all tests
npm run test:api          # API only
npm run report            # open the HTML report
```

## Roadmap
- [ ] Registration and attendance flow tests
- [ ] Certificate generation checks
- [ ] Concurrency test for 100+ users (k6)
- [ ] Database cleanup helper using MongoDB queries
