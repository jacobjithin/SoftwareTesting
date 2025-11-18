// spec: tests/login-test-plan.md
import { test, expect } from '@playwright/test';

test.describe('Login — Invalid Password', () => {
  test('Login — Invalid Password', async ({ page }) => {
    // 1. Go to https://practicesoftwaretesting.com/.
    await page.goto('https://practicesoftwaretesting.com/');

    // 2. Click the sign-in control (`[data-test="nav-sign-in"]`).
    await page.locator('[data-test="nav-sign-in"]').click();

    // 3. Fill email with `customer@practicesoftwaretesting.com`.
    await page.locator('[data-test="email"]').fill('customer@practicesoftwaretesting.com');

    // 4. Fill password with `wrongpassword`.
    await page.locator('[data-test="password"]').fill('wrongpassword');

    // 5. Click the `Login` button.
    await page.getByRole('button', { name: 'Login' }).click();

    // Verification: An inline or toast error appears saying credentials are incorrect.
    // Try to match common error text like "invalid" or "incorrect" (case-insensitive).
    await expect(page.getByText(/invalid|incorrect/i)).toBeVisible({ timeout: 5000 });

    // Verification: The email input remains visible (user is still on the login form).
    await expect(page.locator('[data-test="email"]')).toBeVisible();
  });
});
