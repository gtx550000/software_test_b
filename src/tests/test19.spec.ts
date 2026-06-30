import { test, expect } from '@playwright/test';
import { gotoWithPerf, capturePerf } from '../tests/Metrics/PerfMetrics'; // tc7
import fs from 'fs';

test('label → details: measure performance', async ({ page }) => {
  // 1) วัดหน้า login
  const loginPerf = await gotoWithPerf(page, 'https://www.saucedemo.com/', 'login');
  expect(loginPerf.responseStart).toBeLessThan(1500); // TTFB < 1.5s (1500 ms)

  // 2) ล็อกอิน
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // verify inventory page
  await expect(page).toHaveURL(/\/inventory\.html$/);

  // 3) คลิกชื่อ "Sauce Labs Backpack" → ไปหน้า detail
  await page.locator('#item_4_title_link').click();
  await expect(page).toHaveURL(/\/inventory-item\.html\?id=4$/);

  // 4) เก็บ perf ของหน้า detail
  const detailPerf = await capturePerf(page, 'label-click');
  expect(detailPerf.loadEvent).toBeLessThan(3000); // Load < 3s (3000 ms)

  // --- บันทึกผล ---
  const result = {
    testName: 'label → details: measure performance',
    steps: [
      { step: 'Detail Load < 3000ms', passed: detailPerf.loadEvent < 3000, value: Math.round(detailPerf.loadEvent) },
    ],
    overallPassed:  detailPerf.loadEvent < 3000,
    urlAtEnd: page.url(),
    timestamp: new Date().toISOString(),
  };

  fs.mkdirSync('results', { recursive: true });
  fs.writeFileSync('results/tc19_perf_details.json', JSON.stringify(result, null, 2), 'utf-8');
  fs.writeFileSync('results/tc19_perf_details.js', `module.exports = ${JSON.stringify(result, null, 2)};`, 'utf-8');
});
