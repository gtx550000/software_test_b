import { test, expect } from '@playwright/test';
import fs from 'fs';

test.only('check out product in cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Inventory
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // Add to cart (Backpack)
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Badge = 1
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  // ไป cart
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');
  const onCartPage = page.url() === 'https://www.saucedemo.com/cart.html';

  // เช็กชื่อสินค้าบนหน้า cart (ต้องทำ "ก่อน" ไป checkout)
  const productNameOnCart = await page.locator('[data-test="inventory-item-name"]').innerText();
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');

  // ไป checkout step one
  await page.locator('[data-test="checkout"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  const onCheckoutPage = page.url() === 'https://www.saucedemo.com/checkout-step-one.html';

  // ตรวจว่า form checkout โผล่จริง (เช็ก field แรก)
  await expect(page.locator('[data-test="firstName"]')).toBeVisible();

  // --- บันทึกผลการทดสอบ ---
  const result = {
    testName: 'check out product in cart',
    steps: [
      { step: 'Badge shows 1 after adding Backpack', passed: true },
      { step: 'On cart page', passed: onCartPage },
      { step: 'Backpack present in cart (before checkout)', passed: productNameOnCart === 'Sauce Labs Backpack' },
      { step: 'Navigated to checkout step one', passed: onCheckoutPage },
      { step: 'Checkout form visible (firstName field)', passed: true },
    ],
    overallPassed: onCartPage && productNameOnCart === 'Sauce Labs Backpack' && onCheckoutPage,
    urlAtEnd: page.url(),
    timestamp: new Date().toISOString(),
  };

  fs.mkdirSync('results', { recursive: true });
  fs.writeFileSync('results/tc15_TestResult.json', JSON.stringify(result, null, 2), 'utf-8');
  fs.writeFileSync('results/tc15_TestResult.js', `module.exports = ${JSON.stringify(result, null, 2)};`, 'utf-8');

  // Assertions สุดท้ายให้สอดคล้องกับหน้า checkout
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  await expect(page.locator('[data-test="firstName"]')).toBeVisible();
});
