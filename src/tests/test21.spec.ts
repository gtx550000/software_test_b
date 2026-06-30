import { test, expect } from '@playwright/test';
import fs from 'fs';

test('click button and show T-Shirt (Red) in cart', async ({ page }, testInfo) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  await page.locator('.shopping_cart_link').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

  const item = page.locator('.cart_item .inventory_item_name');
  await expect(item).toHaveText('Test.allTheThings() T-Shirt (Red)');

  const result = {
    testName: 'click button and show T-Shirt (Red) in cart',
    expectedUrl: 'https://www.saucedemo.com/cart.html',
    actualUrl: page.url(),
    expectedItem: 'Test.allTheThings() T-Shirt (Red)',
    actualItem: await item.innerText(),
    passed: page.url() === 'https://www.saucedemo.com/cart.html' && (await item.innerText()) === 'Test.allTheThings() T-Shirt (Red)',
    timestamp: new Date().toISOString()
  };

  fs.mkdirSync('results', { recursive: true });
  fs.writeFileSync('results/tc21_TestResult.json', JSON.stringify(result, null, 2), 'utf-8');

  await testInfo.attach('tc21 result', {
    body: Buffer.from(JSON.stringify(result, null, 2)),
    contentType: 'application/json',
  });
});
