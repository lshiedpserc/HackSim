import { test } from '@playwright/test';

test('verify frontend pages', async ({ page }) => {
  // App should redirect to login initially
  await page.goto('http://localhost:4173/');
  await page.waitForSelector('text=Operator Authentication', { timeout: 10000 });
  await page.screenshot({ path: 'screenshot_login.png', fullPage: true });

  // Navigate to Register
  await page.click('text=Request New Clearance');
  await page.waitForSelector('text=Clearance Registration', { timeout: 10000 });
  await page.screenshot({ path: 'screenshot_register.png', fullPage: true });

  // Perform Login
  await page.goto('http://localhost:4173/login');
  await page.fill('input[placeholder="NEO_ADMIN"]', 'TEST_USER');
  await page.fill('input[type="password"]', 'password123');
  await page.click('text=Init Session');

  // Should redirect to Dashboard
  await page.waitForSelector('text=New Session', { timeout: 10000 });
  await page.screenshot({ path: 'screenshot_dashboard.png', fullPage: true });

  // Navigate to Workspace via the button
  await page.click('text=New Session');
  // Wait for Workspace specific elements
  await page.waitForSelector('text=ATTACKER_DESKTOP', { timeout: 10000 });
  await page.screenshot({ path: 'screenshot_workspace.png', fullPage: true });

  // Navigate to Settings
  await page.click('text=設定');
  await page.waitForSelector('text=System Settings', { timeout: 10000 });
  await page.screenshot({ path: 'screenshot_settings.png', fullPage: true });
});
