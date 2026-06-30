import { test, expect } from '@playwright/test';
import { gotoWithPerf, capturePerf } from '../tests/Metrics/PerfMetrics'; // tc6
import fs from 'fs';

test('img → details: measure performance', async ({ page }) => {
  // 1) วัดหน้า login
  const loginPerf = await gotoWithPerf(page, 'https://www.saucedemo.com/', 'login');
  expect(loginPerf.responseStart).toBeLessThan(1500);   // TTFB < 1.5s

  // 2) ล็อกอิน
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // เข้าหน้า inventory แล้ว
  await expect(page).toHaveURL(/\/inventory\.html$/);

  // วัด inventory
  const invPerf = await capturePerf(page, 'inventory');
  expect(invPerf.loadEvent).toBeLessThan(2500); // ให้สอดคล้องทั้ง expect และผลสรุป

  // 3) คลิกรูป Backpack ไปหน้า detail
  await page.locator('[data-test="inventory-item-sauce-labs-backpack-img"]').click();
  await expect(page).toHaveURL(/\/inventory-item\.html\?id=4$/);

  // 4) วัดหน้า detail
  const detailPerf = await capturePerf(page, 'backpack-detail');
  expect(detailPerf.loadEvent).toBeLessThan(3000);

  // --- บันทึกผลการทดสอบ ---
  const result = {
    testName: 'img → details: measure performance',
    steps: [
      { step: 'Login TTFB < 1500ms', passed: loginPerf.responseStart < 1500, value: Math.round(loginPerf.responseStart) },
      { step: 'Inventory Load < 2500ms', passed: invPerf.loadEvent < 2500, value: Math.round(invPerf.loadEvent) },
      { step: 'Detail Load < 3000ms', passed: detailPerf.loadEvent < 3000, value: Math.round(detailPerf.loadEvent) },
    ],
    overallPassed:
      loginPerf.responseStart < 1500 &&
      invPerf.loadEvent < 2500 &&
      detailPerf.loadEvent < 3000,
    urlAtEnd: page.url(),
    timestamp: new Date().toISOString(),
  };

  fs.mkdirSync('results', { recursive: true });
  fs.writeFileSync('results/tc17_perf_img_detail.json', JSON.stringify(result, null, 2), 'utf-8');
  fs.writeFileSync('results/tc17_perf_img_detail.js', `module.exports = ${JSON.stringify(result, null, 2)};`, 'utf-8');
});
