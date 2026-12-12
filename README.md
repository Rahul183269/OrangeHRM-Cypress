# OrangeHRM E2E Test Automation

![Cypress E2E Tests](https://github.com/Rahul183269/OrangeHRM-Cypress/actions/workflows/cypress.yml/badge.svg)

An end-to-end test automation project for the OrangeHRM demo application, built using **Cypress and TypeScript** with the Page Object Model (POM) design pattern.

## Project Overview

This project automates key OrangeHRM application workflows, including user authentication and employee management. It also demonstrates API interception, response validation, and API mocking using Cypress.

**Application:** https://opensource-demo.orangehrmlive.com/

## Technology Stack

- Cypress 16.5.1
- TypeScript 7
- Node.js 24
- npm
- Visual Studio Code
- Git and GitHub

## Project Structure

```text
OrangeHRM-Cypress/
│
├── cypress/
│   ├── e2e/
│   │   ├── orangehrm-login.cy.ts
│   │   └── orangehrm-employee.cy.ts
│   │
│   ├── fixtures/
│   │   ├── users.json
│   │   ├── employees.json
│   │   └── example.json
│   │
│   ├── pages/
│   │   ├── LoginPage.ts
│   │   ├── DashboardPage.ts
│   │   └── PIMPage.ts
│   │
│   └── support/
│       ├── commands.ts
│       └── e2e.ts
│
├── cypress.config.ts
├── tsconfig.json
├── package.json
├── package-lock.json
└── .gitignore
```

## Automated Test Scenarios

### 1. Login Module

- Valid login credentials
- Invalid login credentials
- Empty username and password validation
- Monitor users API response
- Mock users API server error (HTTP 500)

### 2. Employee Management Module

- Navigate to PIM module
- Add a new employee
- Search for an employee
- Verify employee details in the employee list
- Intercept employee API request
- Validate successful API response (HTTP 200)

## Framework Features

- **Page Object Model:** Separates page locators and actions from test cases.
- **Fixtures:** Stores reusable test data.
- **Custom Commands:** Implements reusable Cypress commands.
- **API Interception:** Monitors application API requests and responses.
- **API Mocking:** Simulates server errors using `cy.intercept()`.
- **Assertions:** Validates UI elements, navigation, and API responses.
- **Video Recording:** Captures test execution videos.
- **Failure Screenshots:** Automatically captures screenshots when tests fail during a run.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/Rahul183269/OrangeHRM-Cypress.git
```

### Navigate to the project

```bash
cd OrangeHRM-Cypress
```

### Install dependencies

```bash
npm install
```

### Run Cypress tests

```bash
npm test
```

### Run tests in Chrome

```bash
npx cypress run --browser chrome
```

### Run TypeScript validation

```bash
npx tsc --noEmit
```

## Test Execution Results

Latest recorded execution:

- Total tests passed: **5**
- Failed tests: **0**
- TypeScript compilation errors: **0**
- Cypress video recording: Verified

## Reporting and Debugging

Cypress execution videos and failure screenshots are configured through `cypress.config.ts`.

Generated artifacts are stored under:

```text
cypress/videos/
cypress/screenshots/
```

These generated files are excluded from Git using `.gitignore`.

## GitHub Repository

https://github.com/Rahul183269/OrangeHRM-Cypress


## CI/CD Integration

GitHub Actions is configured to execute Cypress E2E tests automatically on:
- Push to main
- Pull requests targeting main

The workflow runs tests in headless Chrome on Ubuntu.

## Author

Rahul Janapatla

QA Automation | Cypress | TypeScript | API Testing | E2E Testing