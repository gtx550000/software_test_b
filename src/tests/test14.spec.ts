import { test, expect } from '@playwright/test';
import fs from 'fs';

test.only('check button remove in cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  // login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // add to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // badge = 1
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  // go to cart
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

  // ก่อนลบ ต้องเห็นชื่อ Backpack
  const nameBeforeRemove = await page.locator('[data-test="inventory-item-name"]').innerText();
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');

  // กด Remove
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

  // หลังลบ: ไม่มี item ใน cart แล้ว
  const cartItemsCount = await page.locator('.cart_item').count();
  await expect(page.locator('.cart_item')).toHaveCount(0);

  // badge ควรหาย (เพราะไม่มีสินค้าใน cart)
  const badgeCount = await page.locator('[data-test="shopping-cart-badge"]').count();
  const badgeCleared = badgeCount === 0;

  // --- บันทึกผลลัพธ์ ---
  const onCartPage = page.url() === 'https://www.saucedemo.com/cart.html';
  const result = {
    testName: 'remove product in cart',
    steps: [
      { step: 'Badge shows 1 after adding Backpack', passed: true },
      { step: 'On cart page', passed: onCartPage },
      { step: 'Backpack present before remove', passed: nameBeforeRemove === 'Sauce Labs Backpack' },
      { step: 'Cart is empty after remove', passed: cartItemsCount === 0 },
      { step: 'Cart badge cleared after remove', passed: badgeCleared },
    ],
    overallPassed: onCartPage && nameBeforeRemove === 'Sauce Labs Backpack' && cartItemsCount === 0 && badgeCleared,
    urlAtEnd: page.url(),
    timestamp: new Date().toISOString(),
  };

  fs.mkdirSync('results', { recursive: true });
  fs.writeFileSync('results/tc14_TestResult.json', JSON.stringify(result, null, 2), 'utf-8');
  fs.writeFileSync('results/tc14_TestResult.js', `module.exports = ${JSON.stringify(result, null, 2)};`, 'utf-8');

  //Assertion สุดท้ายให้สอดคล้องกับผลหลังลบ: ไม่ควรเห็นปุ่ม Remove อีกต่อไป
  await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toHaveCount(0);
});
