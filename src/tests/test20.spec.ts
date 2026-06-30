import { test, expect } from '@playwright/test';
import { gotoWithPerf, capturePerf } from '../tests/Metrics/PerfMetrics'; //tc9
import fs from 'fs';

test('label→ details: measure performance', async ({ page }) => {
  // 1) วัดหน้า login
  const loginPerf = await gotoWithPerf(page, 'https://www.saucedemo.com/', 'login');
  expect(loginPerf.responseStart).toBeLessThan(1500);   

  // 2) ล็อกอิน
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // verify inventory page
  await expect(page).toHaveURL(/.*inventory.html/);

  // click ที่ชื่อ "Sauce Labs Backpack"
  await page.locator('#item_0_title_link').click();

  // verify backpack detail page
  const item = await capturePerf(page, 'label-click');
  await expect(page).toHaveURL(/.*inventory-item.html\?id=0/);
  expect(item.domContentLoaded).toBeLessThan(3000);

  // --- บันทึกผล ---
  const result = {
    testName: 'label→ details: measure performance',
    steps: [
      { step: 'Detail Load < 3000ms', passed: item.domContentLoaded < 3000, value: Math.round(item.domContentLoaded) },
    ],
    overallPassed: item.domContentLoaded < 3000,
    urlAtEnd: page.url(),
    timestamp: new Date().toISOString(),
  };

  fs.mkdirSync('results', { recursive: true });
  fs.writeFileSync('results/tc20_perf_details.json', JSON.stringify(result, null, 2), 'utf-8');
  fs.writeFileSync('results/tc20_perf_details.js', `module.exports = ${JSON.stringify(result, null, 2)};`, 'utf-8');
});
