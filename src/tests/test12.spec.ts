import { test, expect } from '@playwright/test';
import fs from 'fs';

test.only('check button continue-shopping', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  // ล็อกอินก่อน
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // ไปหน้า inventory
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // กด Add to Cart (Backpack)
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // เข้า cart
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

  // กด Continue Shopping
  await page.locator('[data-test="continue-shopping"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // หลังกลับมา inventory → ปุ่ม Add ของ Backpack ควรยังแสดง (เพราะยังไม่ได้กด Remove ที่ cart)
  const isAddVisible = await page
    .locator('[data-test="remove-sauce-labs-backpack"]') // หมายเหตุ: หลัง Add แล้ว ปุ่มควรเป็น "Remove"
    .isVisible();

  // --- บันทึกผลลัพธ์ ---
  const result = {
    testName: 'continue shopping returns to inventory and item remains added',
    steps: [
      { step: 'Returned to inventory after continue-shopping', passed: page.url() === 'https://www.saucedemo.com/inventory.html' },
      { step: 'Backpack still added (Remove button visible)', passed: isAddVisible },
    ],
    overallPassed: (page.url() === 'https://www.saucedemo.com/inventory.html') && isAddVisible,
    urlAtEnd: page.url(),
    timestamp: new Date().toISOString(),
  };

  fs.mkdirSync('results', { recursive: true });
  fs.writeFileSync('results/tc12_TestResult.json', JSON.stringify(result, null, 2), 'utf-8');
  fs.writeFileSync('results/tc12_TestResult.js', `module.exports = ${JSON.stringify(result, null, 2)};`, 'utf-8');

  // Assertion ตาม TC
  await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();
});
