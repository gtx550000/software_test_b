import { test, expect } from '@playwright/test';
import { gotoWithPerf, capturePerf } from '../tests/Metrics/PerfMetrics'; // tc18
import fs from 'fs';

test('Button → Cart: measure performance', async ({ page }) => {
  // 1) วัดหน้า login
  const loginPerf = await gotoWithPerf(page, 'https://www.saucedemo.com/', 'login');
  expect(loginPerf.responseStart).toBeLessThan(1500);

  // 2) ล็อกอิน
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // 3) กด Add to Cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  // 4) คลิกไปที่ cart icon และวัด performance
  await page.locator('[data-test="shopping-cart-link"]').click();
  const cartPerf = await capturePerf(page, 'cart-icon-click');
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  expect(cartPerf.loadEvent).toBeLessThan(2000);

  // 5) ตรวจสอบว่า Backpack อยู่ใน cart
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');

  // --- บันทึกผล ---
  const result = {
    testName: 'button → cart: measure performance',
    steps: [
      { step: 'Badge shows 1 after add', passed: true },
      { step: 'Cart Load < 2000ms', passed: cartPerf.loadEvent < 2000, value: Math.round(cartPerf.loadEvent) },
    ],
    overallPassed:
      loginPerf.responseStart < 1500 && cartPerf.loadEvent < 2000,
    urlAtEnd: page.url(),
    timestamp: new Date().toISOString(),
  };

  fs.mkdirSync('results', { recursive: true });
  fs.writeFileSync('results/tc18_perf_cart.json', JSON.stringify(result, null, 2), 'utf-8');
  fs.writeFileSync('results/tc18_perf_cart.js', `module.exports = ${JSON.stringify(result, null, 2)};`, 'utf-8');
});
