# E-Commerce Checkout Regression

End-to-end regression testing suite for [SauceDemo](https://www.saucedemo.com/) using Playwright and JavaScript. Tests run on Chromium with HTML reporting.

## Test Coverage

- **Authentication:** Valid login and locked-out user validation.
- **Inventory & Cart:** Price sorting (low to high and high to low), cart badge validation, and product name and price verification.
- **Checkout:** Successful order completion and missing first name validation.

## Tech Stack

JavaScript, Playwright Test, Node.js, Chromium.

## Run Locally

```bash
npm ci
npx playwright install chromium
npx playwright test
```

Run tests with the browser visible:

```bash
npx playwright test --headed
```

View the HTML report:

```bash
npx playwright show-report
```

## Test Results

8/8 tests passed in 9.5 seconds on Chromium.
