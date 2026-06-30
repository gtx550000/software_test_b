import { test, expect } from '@playwright/test';
import fs from 'fs';

test.only('check button remove in cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // add to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // go to cart
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

  // item should be in cart
  await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');

  // --- เก็บสถานะก่อนลบ: ปุ่ม Remove ต้องมองเห็นใน cart ---
  const isRemoveVisible = await page.locator('[data-test="remove-sauce-labs-backpack"]').isVisible();

  // remove item
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

  // ไม่มี item ใน cart แล้ว
  await expect(page.locator('.cart_item')).toHaveCount(0);

  // (ทางเลือก) กลับไปหน้า inventory เพื่อตรวจว่า ปุ่ม Add โผล่อีกครั้ง
  await page.locator('[data-test="continue-shopping"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  const isAddVisibleAgain = await page
    .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
    .isVisible();

  // --- บันทึกผลลัพธ์แบบเป็นขั้นตอน ---
  const result = {
    testName: 'click button remove in cart',
    steps: [
      { step: 'Remove button visible in cart before remove', passed: isRemoveVisible },
      { step: 'After remove → cart empty (0 items)', passed: true }, // เรา assert แล้วด้านบน
      { step: 'After continue shopping → Add button visible again', passed: isAddVisibleAgain },
    ],
    overallPassed: isRemoveVisible && isAddVisibleAgain,
    urlAtEnd: page.url(),
    timestamp: new Date().toISOString(),
  };

  fs.mkdirSync('results', { recursive: true });
  fs.writeFileSync('results/tc11_TestResult.json', JSON.stringify(result, null, 2), 'utf-8');
  fs.writeFileSync('results/tc11_TestResult.js', `module.exports = ${JSON.stringify(result, null, 2)};`, 'utf-8');
});
