# SQA Automation Logic Test — Selenium

This repository contains **Bundle A** of the SQA Automation screening assessment: the Selenium solutions for Questions 1, 4, and 5.

## What is covered

| Question | Implementation | Approach |
| --- | --- | --- |
| 1 — Late checkout button | `src/pages/checkoutPage.js` | Uses an explicit wait (up to 10 seconds) for the specific submit button to be displayed and enabled, then clicks it. |
| 4 — Staged results table | `src/pages/resultsPage.js` | Waits for the loading placeholder to disappear, skips hidden rows, and reads visible cell text in DOM order. |
| 5 — Transient click retry | `src/helpers/clickWithRetry.js` | Re-finds the element on each attempt and retries only stale-element and intercepted-click errors. |

The Mocha tests use Chai and Sinon. Question 5 is tested with a mocked WebDriver.

## Requirements

- Node.js and npm
- Firefox installed (the test driver uses Firefox by default), or another browser supported by Selenium
- The `sqa-local-lab` folder supplied with the assessment

## Run the tests

First, start the local assessment site in one terminal. Replace the path below with the location of the supplied `sqa-local-lab` folder:

```bash
cd /path/to/sqa-local-lab
node server.js
```

Keep the server running at `http://127.0.0.1:4173`. In a second terminal, from this repository's root, install the locked dependencies and run the Selenium assessment tests:

```bash
npm ci
npm run test:selenium-assessment
```

To run one area at a time:

```bash
npm run test:checkout
npm run test:results
npm run test:click-retry
```

The driver defaults to Firefox. To use an installed Chrome browser instead, set `SELENIUM_BROWSER=chrome` for the test command.

## Allure report

Generate the report after running the assessment suite:

```bash
npm run test:selenium-report
npm run allure:open
```

The generated report is HTML and is saved in `allure-report/`. To submit a PDF, open the report in a browser and use **Print → Save as PDF**. Raw Allure result and report folders are excluded from Git.