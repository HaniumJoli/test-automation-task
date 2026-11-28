# OrangeHRM User Management Tests

Cypress end-to-end tests for the [OrangeHRM public demo](https://opensource-demo.orangehrmlive.com/), written for the MISL SQA test
automation assessment (Option 2). A video demonstration of the tests is available [here](https://drive.google.com/file/d/1akaSUnpaDAbisxXkcryPzvXqh8tTHk5H/view?usp=drive_link).

## What is covered

The main scenario, `cypress/e2e/admin/user-management.cy.js`, follows the brief:

1. Open the demo site
2. Log in as Admin
3. Open the Admin module
4. Add a new user (role, employee name, username, status, password)
5. Search for the user by username
6. Open the user and verify the saved details

Smaller tests cover the login page, valid and invalid login, the cached login
command, Admin navigation, searching for an unknown user, and the test data
builder.

## Requirements

- Node.js 22, 24 or 26 (Cypress 16 does not support Node 25)
- npm
- Cypress 16.3.0 (installed by npm)
- Google Chrome, only needed for `npm run cy:run:chrome`

## Setup

```bash
git clone https://github.com/HaniumJoli/test-automation-task.git
cd test-automation-task
npm install
```

Create your credentials file from the example:

```bash
cp cypress.env.example.json cypress.env.json
```

On Windows PowerShell use `Copy-Item cypress.env.example.json cypress.env.json`.

Open `cypress.env.json` and fill in the admin username and password. They are
shown on the login page of the demo site. This file is ignored by git.

## Running the tests

| Command | What it does |
| --- | --- |
| `npm run cy:open` | Opens the interactive Cypress runner |
| `npm run cy:run` | Runs all specs headless |
| `npm run cy:run:chrome` | Runs all specs headless in Chrome |
| `npm run cy:run:scenario` | Runs only the six-step scenario from the brief |

The demo site is slow, so a full run takes a few minutes.

## Project structure

```
cypress/
  e2e/
    admin/      navigation, search and the full user scenario
    auth/       smoke, login and session specs
    helpers/    tests for the data builder
  pages/        page objects (one class per page)
  support/
    commands.js         custom commands (loginAsAdmin)
    helpers/            test data builder
cypress.config.js
cypress.env.example.json
```

## How the tests are built

- **Page Object Model:** each page has a class with its locators and actions,
  so specs read like the steps they test.
- **No fixed waits:** the tests rely on Cypress retrying and on
  `cy.intercept` aliases that wait for the real network request.
- **Unique data:** `buildUserData()` generates a new username and password on
  every run.
- **Credentials:** read with `cy.env()` from `cypress.env.json`, never written in
  a spec.
- **Cached login:** `cy.loginAsAdmin()` uses `cy.session` so smaller specs do
  not repeat the slow login.

## Known limitations

- The password cannot be verified on the Edit User page, because OrangeHRM
  never displays it. The test checks role, employee name, username and status.
- Clicking the username in the user list does nothing in this version of the
  demo, so the test opens the user with the pencil icon in the same row.
- The demo is shared and its data is reset regularly. Each test creates its own
  user and never depends on earlier runs.
- Every run creates a real user on the public demo site.
