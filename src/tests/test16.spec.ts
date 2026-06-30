import { test, expect } from '@playwright/test';
import { gotoWithPerf, capturePerf } from '../tests/Metrics/PerfMetrics'; // tc1
import fs from 'fs';

test('login → inventory: measure performance', async ({ page }) => {
  // login page performance
  const loginPerf = await gotoWithPerf(page, 'https://www.saucedemo.com/', 'login');
  expect(loginPerf.loadEvent).toBeLessThan(3000);                     // Load < 3s
  // login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(/inventory\.html/);

  // inventory page performance
  const invPerf = await capturePerf(page, 'inventory');
  expect(invPerf.loadEvent).toBeLessThan(800);        // Load < 0.8s

  // --- บันทึกผลการทดสอบลงไฟล์ ---
  const result = {
    testName: 'login → inventory: measure performance',
    steps: [
      { step: 'Inventory Load < 0.8s', passed: invPerf.loadEvent < 800, value: Math.round(invPerf.loadEvent) },
    ],
    overallPassed: invPerf.loadEvent < 800,
    urlAtEnd: page.url(),
    timestamp: new Date().toISOString(),
  };

  fs.mkdirSync('results', { recursive: true });
  fs.writeFileSync('results/tc16_perf_login_inventory.json', JSON.stringify(result, null, 2), 'utf-8');
  fs.writeFileSync('results/tc16_perf_login_inventory.js', `module.exports = ${JSON.stringify(result, null, 2)};`, 'utf-8');
});
