# Playwright UI & API Automation Framework

A learning/portfolio project demonstrating end-to-end UI and API automation using **Playwright + TypeScript**.

## Covered concepts

- Page Object Model (POM)
- Custom Playwright fixtures
- UI automation against SauceDemo
- API testing against Restful Booker
- Data-driven credentials
- Assertions and response validation
- Parallel test execution
- HTML report, screenshots, video and trace on failure
- GitHub Actions CI workflow

## Prerequisites

- Node.js 20 or later
- npm
- Git

## Setup

```bash
npm install
npx playwright install chromium
```

Optional: copy `.env.example` to `.env` and adjust base URLs if needed. `dotenv` loads these values when the Playwright config starts.

## Run tests

```bash
# All UI and API tests
npm test

# Only UI tests
npm run test:ui

# Only API tests
npm run test:api

# Run with a visible browser
npm run test:headed

# TypeScript type-check
npm run typecheck

# Open the HTML report after a run
npm run report
```

## Project structure

```text
.
├── .github/workflows/playwright.yml
├── data/
│   └── users.ts
├── fixtures/
│   └── test.ts
├── pages/
│   ├── CartPage.ts
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── tests/
│   ├── api/
│   │   └── bookings.spec.ts
│   └── ui/
│       ├── cart.spec.ts
│       └── login.spec.ts
├── utils/
│   └── apiClient.ts
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Test applications

- UI: https://www.saucedemo.com/
- API: https://restful-booker.herokuapp.com/

The demo services are external and can occasionally be unavailable or change. A failed test can therefore be caused by the demo service, network, or application changes—not only by the framework.

## Before publishing to GitHub

1. Install dependencies and run the tests locally.
2. Fix any failures and review the test output.
3. Update this README with your own observations and screenshots.
4. Commit your work with meaningful messages.
5. Be transparent that this is a portfolio project built and maintained by you; do not claim production usage or work experience you did not have.

## Suggested next improvements

- Add checkout workflow coverage.
- Add API schema validation.
- Add environment-specific configuration and secret management.
- Add linting and code formatting.
- Add a Jenkins pipeline if you want to demonstrate Jenkins separately.
