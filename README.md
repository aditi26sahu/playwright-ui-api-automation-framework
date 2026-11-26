# Playwright UI & API Automation Framework

A TypeScript-based UI and REST API automation framework built using **Playwright, Node.js, and Playwright Test**.

This project demonstrates a structured automation framework using Page Object Model (POM), custom Playwright fixtures, reusable page classes, centralized test data, API automation, parallel execution, HTML reporting, failure diagnostics, and GitHub Actions CI/CD.

The framework automates an e-commerce demo application for UI testing and a RESTful booking application for API testing.

---

## 🚀 Key Features

- Playwright UI Automation
- REST API Automation
- TypeScript
- Page Object Model (POM)
- Custom Playwright Fixtures
- Reusable Page Classes
- Centralized Test Data Management
- UI Login Automation
- Product Sorting and Cart Automation
- API Request and Response Validation
- GET and POST API Operations
- Parallel Test Execution
- Chromium Browser Configuration
- Environment Variable Configuration
- Playwright HTML Reporting
- Screenshots on Test Failure
- Video Recording on Test Failure
- Trace Collection for Failure Debugging
- GitHub Actions CI/CD Integration

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | UI and API Automation |
| TypeScript | Programming Language |
| Node.js | Runtime Environment |
| Playwright Test | Test Runner and Assertions |
| Page Object Model | Framework Design Pattern |
| Custom Fixtures | Reusable Test Setup |
| REST API | Backend API Testing |
| JSON | Test Data Management |
| dotenv | Environment Configuration |
| Git | Version Control |
| GitHub | Source Code Repository |
| GitHub Actions | CI/CD Execution |

---

### Project Structure

```text
playwright-ui-api--framework/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── data/
│   └── users.ts
│
├── fixtures/
│   └── test.ts
│
├── pages/
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   └── CartPage.ts
│
├── tests/
│   ├── ui/
│   │   ├── login.spec.ts
│   │   └── cart.spec.ts
│   │
│   └── api/
│       └── bookings.spec.ts
│
├── utils/
│   └── apiClient.ts
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

---

## 🧩 Framework Design Patterns

### 1. Page Object Model (POM)

The framework follows the Page Object Model design pattern.

Each application page is represented by a separate TypeScript class containing its locators and reusable actions.

Page classes include:

- LoginPage
- InventoryPage
- CartPage

Example:

```typescript
await loginPage.goto();

await loginPage.login(
    username,
    password
);

await inventoryPage.expectLoaded();
```

This approach separates UI implementation details from test scenarios and improves code reusability and maintainability.

### 2. Custom Playwright Fixtures

Custom fixtures are implemented in:

```text
fixtures/test.ts
```

The framework extends Playwright's built-in test object to provide reusable page objects directly to test cases.

Example:

```typescript
test(
  'Login with valid credentials',
  async ({ loginPage, inventoryPage }) => {

    await loginPage.goto();

    await loginPage.login(
      users.standard.username,
      users.standard.password
    );

    await inventoryPage.expectLoaded();
  }
);
```

This avoids repeatedly creating page object instances in individual tests.

### 3. Centralized Test Data Management

Test credentials are maintained separately in:

```text
data/users.ts
```

Example:

```typescript
export const users = {
  standard: {
    username: 'standard_user',
    password: 'secret_sauce'
  }
};
```

Separating test data from test logic improves readability and makes test data easier to maintain.

---

## 🔐 Environment Configuration

Application URLs are maintained through environment variables.

Configuration is loaded using `dotenv`.

Example `.env.example`:

```env
UI_BASE_URL=https://www.saucedemo.com
API_BASE_URL=https://restful-booker.herokuapp.com
```

The framework uses the configured UI base URL to navigate without hardcoding the complete URL in every test.

Example:

```typescript
await page.goto('/');
```

Create a local `.env` file using `.env.example` as a template when required.

---

## 🧪 UI Automation

The framework uses **SauceDemo** as the UI application under test.

Application:

https://www.saucedemo.com/

### UI Test Scenarios

| Module | Test Scenarios |
|---|---|
| Login | Login with valid credentials |
| Login | Login with invalid credentials |
| Login | Login with locked-out user |
| Products | Validate product listing |
| Products | Sort products by price |
| Shopping Cart | Add product to cart |
| Shopping Cart | Remove product from cart |
| Shopping Cart | Validate cart contents |

### UI Execution Flow

```text
Launch Application
       |
       v
Navigate to Login Page
       |
       v
Enter User Credentials
       |
       v
Click Login
       |
       v
Validate Inventory Page
       |
       v
Select Product
       |
       v
Add Product to Cart
       |
       v
Validate Cart Contents
```

The framework uses reusable page methods and Playwright assertions to validate application behavior.

---

## 🔌 API Automation

The framework uses **Restful Booker** as its REST API application under test.

API Base URL:

https://restful-booker.herokuapp.com/

API automation is implemented using Playwright's `APIRequestContext`.

The reusable API client is maintained in:

```text
utils/apiClient.ts
```

### API Operations

| HTTP Method | Operation | Purpose |
|---|---|---|
| POST | Create Booking | Create a new booking |
| GET | Retrieve Booking | Fetch booking details using booking ID |
| GET | Negative Scenario | Validate behavior for a nonexistent booking |

### API Automation Flow

```text
API Test
   |
   v
Booking API Client
   |
   v
Send HTTP Request
   |
   v
Receive API Response
   |
   v
Validate Status Code
   |
   v
Validate Response Body
   |
   v
Verify Booking Details
```

Example:

```typescript
const response = await client.createBooking(payload);

expect(response.status()).toBe(200);

const booking = await response.json();

expect(booking.bookingid).toBeTruthy();
```

The reusable API client keeps request logic separate from test implementation.

---

## 🧱 Reusable Framework Components

The framework separates reusable functionality into dedicated folders.

| Folder | Responsibility |
|---|---|
| `pages/` | Page locators and UI actions |
| `fixtures/` | Custom Playwright fixtures |
| `data/` | Centralized test data |
| `utils/` | Reusable API client |
| `tests/ui/` | UI automation scenarios |
| `tests/api/` | API automation scenarios |

This structure makes the framework easier to extend as new test scenarios are introduced.

---

## ⚙️ Test Execution Configuration

The Playwright configuration is maintained in:

```text
playwright.config.ts
```

The framework includes:

- Chromium browser execution
- Parallel test execution
- CI-based retries
- Configurable test timeouts
- List reporter
- HTML reporter
- Screenshot capture on failure
- Video retention on failure
- Trace retention on failure

### Browser Configuration

The current framework is configured for Chromium.

Additional browser projects such as Firefox and WebKit can be introduced as future enhancements.

---

## 📊 Test Reporting and Failure Diagnostics

The framework uses Playwright's built-in HTML reporter.

Generate the report after test execution:

```bash
npm run report
```

The report provides information about:

- Passed tests
- Failed tests
- Skipped tests
- Test execution duration
- Error details
- Available failure artifacts

### Failure Diagnostics

The framework is configured to capture:

| Artifact | Configuration | Purpose |
|---|---|---|
| Screenshot | `only-on-failure` | Capture failed test state |
| Video | `retain-on-failure` | Review browser execution |
| Trace | `retain-on-failure` | Investigate test execution |

These artifacts help identify and debug automation failures.

---

## 🔄 GitHub Actions CI/CD Integration

The framework uses GitHub Actions to automate test execution.

Workflow configuration:

```text
.github/workflows/playwright.yml
```

### CI/CD Pipeline

```text
Developer Push / Pull Request
             |
             v
      GitHub Actions
             |
             v
      Checkout Repository
             |
             v
       Setup Node.js
             |
             v
     Install Dependencies
             |
             v
     Install Chromium
             |
             v
        Run Tests
             |
             v
    Generate Test Results
             |
             v
    Upload Test Artifacts
```

The workflow is configured to execute on:

- Push to main or master
- Pull requests targeting main or master
- Manual workflow dispatch

The pipeline installs project dependencies, sets up Chromium, executes the Playwright tests, and uploads test artifacts.

---

## ▶️ Running the Framework

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/playwright-ui-api-automation-framework.git
```

Navigate to the project:

```bash
cd playwright-sdet-framework
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Playwright Browser

```bash
npx playwright install chromium
```

### 4. Configure Environment

Create a `.env` file using `.env.example` as a template.

### 5. Run All Tests

```bash
npm test
```

### 6. Run Only UI Tests

```bash
npm run test:ui
```

### 7. Run Only API Tests

```bash
npm run test:api
```

### 8. Run Tests in Headed Mode

```bash
npm run test:headed
```

### 9. TypeScript Validation

```bash
npm run typecheck
```

### 10. View HTML Report

```bash
npm run report
```

---

## 📋 Test Coverage

### UI Automation

- Valid login
- Invalid login
- Locked user login
- Product listing validation
- Product sorting
- Add product to cart
- Remove product from cart
- Cart content validation

### API Automation

- Create booking using POST
- Retrieve booking using GET
- Validate booking response
- Negative booking retrieval scenario

---

## 🌐 Applications Under Test

### SauceDemo

https://www.saucedemo.com/

Used for UI automation covering login, product listing, sorting, and shopping cart functionality.

### Restful Booker

https://restful-booker.herokuapp.com/

Used for REST API automation covering booking creation, retrieval, and negative scenarios.

Both are publicly available demo applications intended for learning and automation practice.

---

## 🎯 Project Goals

The goal of this project is to demonstrate practical implementation of a maintainable Playwright automation framework rather than simply writing individual test scripts.

The framework focuses on:

- Reusability
- Maintainability
- Separation of concerns
- UI automation
- API automation
- Test data management
- Parallel execution
- Failure debugging
- CI/CD integration

---

## 📚 Skills Demonstrated

- Playwright
- TypeScript
- JavaScript / Node.js
- UI Automation
- REST API Testing
- APIRequestContext
- Page Object Model
- Custom Playwright Fixtures
- Data-Driven Testing Fundamentals
- Locators and Assertions
- Async/Await
- Parallel Test Execution
- Environment Configuration
- HTML Reporting
- Screenshots, Videos and Traces
- Git and GitHub
- GitHub Actions CI/CD

---

## 🚀 Future Enhancements

Potential improvements planned for future iterations:

- Firefox and WebKit browser execution
- Additional UI and API test scenarios
- API authentication and authorization testing
- API schema validation
- Enhanced test data management
- API and UI integration scenarios
- Network request mocking
- Docker-based test execution
- Allure reporting
- Jenkins CI/CD integration

---

## 👩‍💻 Author

**Aditi Sahu**

Automation Test Engineer | Playwright | TypeScript | Selenium | Java | API Testing

GitHub: https://github.com/aditi26sahu

LinkedIn: https://www.linkedin.com/in/aditi-sahu-2a0253217/

