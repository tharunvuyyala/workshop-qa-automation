import { test, expect } from '@playwright/test';
import { credentials } from '../helpers/config';

// ADAPT: change the labels/roles/URLs below to match your React login page.
test.describe('Login journey', () => {
  test('admin logs in and reaches the dashboard', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel(/email/i).fill(credentials.admin.email);
    await page.getByLabel(/password/i).fill(credentials.admin.password);
    await page.getByRole('button', { name: /log ?in|sign ?in/i }).click();

    await expect(page).toHaveURL(/dashboard/);
  });

  test('invalid credentials show an error and stay on login', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel(/email/i).fill(credentials.admin.email);
    await page.getByLabel(/password/i).fill('wrong-password');
    await page.getByRole('button', { name: /log ?in|sign ?in/i }).click();

    await expect(page.getByText(/invalid|incorrect|failed/i)).toBeVisible();
    await expect(page).toHaveURL(/login/);
  });

  test('student cannot open an admin page', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel(/email/i).fill(credentials.student.email);
    await page.getByLabel(/password/i).fill(credentials.student.password);
    await page.getByRole('button', { name: /log ?in|sign ?in/i }).click();
    await expect(page).toHaveURL(/dashboard/);

    await page.goto('/admin');
    await expect(page).not.toHaveURL(/\/admin$/);
  });
});
