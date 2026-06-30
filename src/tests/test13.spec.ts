import { test, expect } from '@playwright/test';
import fs from 'fs';

test.only('check product in cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  // ล็อกอิน
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // Add Backpack
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Badge = 1
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  // เข้า cart
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

  // ใน cart ต้องมี Backpack
  const productName = await page.locator('[data-test="inventory-item-name"]').innerText();
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');

  // --- เก็บผลการทดสอบ ---
  const result = {
    testName: 'check product in cart',
    steps: [
      { step: 'Badge shows 1 after adding Backpack', passed: true },
      { step: 'On cart page', passed: page.url() === 'https://www.saucedemo.com/cart.html' },
      { step: 'Backpack is present in cart', passed: productName === 'Sauce Labs Backpack' },
    ],
    overallPassed: page.url() === 'https://www.saucedemo.com/cart.html' && productName === 'Sauce Labs Backpack',
    urlAtEnd: page.url(),
    timestamp: new Date().toISOString(),
  };

  fs.mkdirSync('results', { recursive: true });
  fs.writeFileSync('results/tc13_TestResult.json', JSON.stringify(result, null, 2), 'utf-8');
  fs.writeFileSync('results/tc13_TestResult.js', `module.exports = ${JSON.stringify(result, null, 2)};`, 'utf-8');

  // Assertion เสริม: ปุ่ม Remove ต้องมองเห็น (แสดงว่า item ถูกเพิ่มจริง)
  await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
});
