# Login Test Plan

## Executive Summary

This test plan covers the login functionality for the web application reachable at `https://practicesoftwaretesting.com/` as exercised in `tests/seed.spec.ts`. The goal is to validate correct authentication behavior for typical users, cover negative and boundary cases, validate UI and accessibility for the login flow, and document success/failure criteria for automation and manual testing.

Assumption: tests start with a blank browser session (no cookies/localStorage) and network access to the target site. Use the existing valid test account: `customer@practicesoftwaretesting.com` / `welcome01`.

## Scope

- UI login flow: visit home, open sign-in, enter credentials, submit, verify successful account landing.
- Negative flows: invalid credentials, empty fields, malformed email.
- Edge cases: long/short passwords, persistence after refresh, concurrent sessions.
- Accessibility and keyboard navigation for login form elements.
- Basic security checks (password field hides characters, secure connection).

Out of scope: deep security penetration testing, backend-only API authentication not exposed through UI (unless API endpoints are separately covered in `api.spec.ts`).

## Environment & Execution

- Local: Run with Playwright (node) on Windows dev machine.
- CI: GitHub Actions / Azure DevOps (configure job to run `npx playwright test` and upload `playwright-report/` and `test-results/`).
- Browsers: Chromium, Firefox, WebKit.

Run commands (local):

```powershell
npx playwright test tests/seed.spec.ts
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Test Data & Fixtures

- Valid account: `customer@practicesoftwaretesting.com` / `welcome01` (seeded in `tests/seed.spec.ts`).
- Invalid account: `noone@example.com` / `wrongpass` (use ephemeral data).
- Boundary strings: 1-char password, 256-char password, long email local-part > 64 chars for validation tests.
- Seed/cleanup: ensure tests run in isolation (clear cookies/localStorage between tests). Use Playwright fixtures or `test.beforeEach` to ensure blank session.

## Test Scenarios

Each scenario includes: Preconditions (assume blank session), Steps (numbered), Expected Results, Success Criteria, and Failure Conditions.

**1. Login — Happy Path (Valid Credentials)**

- Preconditions: Blank browser session.
- Steps:
  1. Go to `https://practicesoftwaretesting.com/`.
  2. Click the sign-in control (`[data-test="nav-sign-in"]`).
  3. Fill email with `customer@practicesoftwaretesting.com`.
  4. Fill password with `welcome01`.
  5. Click the `Login` button.
- Expected Results:
  - The navigation menu shows the user (e.g., contains `Jane Doe`).
  - The page title or heading contains `My account`.
  - No validation or error messages are visible.
- Success Criteria: All expected results are true within a reasonable timeout (e.g., 5–10s).
- Failure Conditions: Any error message appears, or the account page does not load.

**2. Login — Invalid Password**

- Preconditions: Blank session.
- Steps:
  1. Navigate to site and open sign-in.
  2. Enter `customer@practicesoftwaretesting.com` as email.
  3. Enter `wrongpassword` as password.
  4. Click `Login`.
- Expected Results:
  - An inline or toast error appears saying credentials are incorrect.
  - User remains on or is returned to the login form.
- Success Criteria: Error message is informative and focus is placed on the first relevant field (email or password).
- Failure Conditions: Silent failure or redirect to an authenticated area.

**3. Login — Non-existent User**

- Preconditions: Blank session.
- Steps:
  1. Open sign-in, fill `noone@example.com`, `somepass`.
  2. Submit form.
- Expected Results:
  - Error message indicates user not found or invalid credentials.
- Failure Conditions: Unexpected behavior, account created implicitly, or server error.

**4. Login — Empty Fields (Validation)**

- Preconditions: Blank session.
- Steps:
  1. Open sign-in and click `Login` without entering any data.
- Expected Results:
  - Field-level validation messages appear for email and password.
  - Submit is blocked, or an inline error is shown.
- Failure Conditions: Blank submission accepted or server error instead of clear validation.

**5. Login — Malformed Email**

- Preconditions: Blank session.
- Steps:
  1. Enter `not-an-email` into the email field and a valid password.
  2. Submit.
- Expected Results:
  - Email field shows format validation error.
- Failure Conditions: Submission accepted or cryptic server error.

**6. Login — Password Visibility & Masking**

- Preconditions: Blank session.
- Steps:
  1. Type password into the password input.
- Expected Results:
  - Characters are masked.
  - If a show/hide toggle exists, toggling changes input type to `text`/`password` safely.
- Failure Conditions: Password entered in clear text by default.

**7. Login — Remember Me / Persistence (if applicable)**

- Preconditions: Blank session.
- Steps:
  1. Log in with valid credentials and enable `Remember me` (if present).
  2. Close and reopen browser (or create new context) and revisit site.
- Expected Results:
  - User remains logged in when expected.
- Failure Conditions: Persistent login works when it should not or doesn't persist when it should.

**8. Login — Session & Logout Flow**

- Preconditions: Successfully logged in.
- Steps:
  1. Click logout control.
  2. Attempt to access a protected page.
- Expected Results:
  - Logout clears session data; protected pages redirect to login.
- Failure Conditions: Access still allowed after logout.

**9. Accessibility & Keyboard Navigation**

- Preconditions: Blank session.
- Steps:
  1. Tab through the login form controls.
  2. Use screen-reader compatible queries to check labels (aria-label, for attributes).
- Expected Results:
  - Logical tab order, visible focus styles, and form controls have accessible names.
- Failure Conditions: Missing labels, non-focusable controls, inaccessible error messages.

**10. Network Error / Timeout Handling**

- Preconditions: Blank session; simulate network failure (mock or throttle if available).
- Steps:
  1. Submit credentials while the network is down or slow.
- Expected Results:
  - User sees an informative message (e.g., "Network error, please try again").
- Failure Conditions: App hangs indefinitely or shows raw stack traces/server errors.

**11. Rate-limiting & Account Lockout (Security)**

- Preconditions: Blank session.
- Steps:
  1. Submit several invalid login attempts in quick succession (follow your security policy).
- Expected Results:
  - System enforces rate-limiting or returns lockout message as per spec.
- Failure Conditions: No protection or unclear messaging.

**12. Boundary & Stress Cases**

- Preconditions: Blank session.
- Steps:
  1. Use extremely long inputs (256+ chars) for email and password.
  2. Use special characters and unicode characters.
- Expected Results:
  - Server-side validation handles input safely; no crashes; errors are user-friendly.
- Failure Conditions: Uncaught exceptions or security-sensitive data exposure.

## Test Design Notes

- Tests must be idempotent and independent. Use Playwright fixtures to reset state between tests.
- Tag critical tests as `@smoke` and `@regression` for quick CI runs.
- Prefer selectors with `data-test` attributes (e.g., `[data-test="email"]`) to reduce flakiness.
- Add retries (1-2) for known flaky environments, but investigate flaky tests rather than masking.

## Reporting & Artifacts

- Generate Playwright HTML report: `playwright-report/` (auto-generated).
- Produce JUnit or JSON test results for CI: use Playwright reporter config to output `test-results/`.
- Capture screenshots on failure and attach to CI job.

## Acceptance Criteria

- All smoke login tests pass on supported browsers in CI.
- Error messages are user-friendly and accessible.
- No unexpected redirects or leaking of credentials in UI.
- Automation is stable with <5% flakiness for login-related specs on CI.

## Implementation Tasks (next steps)

- Map these scenarios to Playwright spec files. Example mapping:
  - `tests/login.happy.spec.ts` — happy path and logout
  - `tests/login.failure.spec.ts` — invalid credentials, malformed email, empty fields
  - `tests/login.accessibility.spec.ts` — keyboard & ARIA checks
  - `tests/login.edge.spec.ts` — boundary and stress cases
- Add `@smoke` tags to high-priority tests and configure CI to run smoke on PRs.

---

File created: `tests/login-test-plan.md`
