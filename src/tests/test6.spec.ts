import { test, expect } from '@playwright/test';
import fs from 'fs';

test.only('show backpack', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // ล็อกอินก่อน
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // ไปหน้า inventory อัตโนมัติหลัง login
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // คลิกที่รูปเป้
  await page.locator('[data-test="inventory-item-sauce-labs-backpack-img"]').click();

  // ตรวจสอบว่าไปหน้าสินค้า Backpack
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');

// เก็บ URL จริง
  const actualPage = page.url();

  // เตรียมผลลัพธ์
  const result = {
    testName: 'click img and show backpack',
    expected: 'https://www.saucedemo.com/inventory-item.html?id=4',
    actual: actualPage,
    passed: actualPage === 'https://www.saucedemo.com/inventory-item.html?id=4',
    timestamp: new Date().toISOString()
  };

  // สร้างโฟลเดอร์ results ถ้ายังไม่มี
  fs.mkdirSync('results', { recursive: true });

  // เขียนไฟล์ JSON เก็บผล
  fs.writeFileSync('results/tc6_TestResult.json', JSON.stringify(result, null, 2), 'utf-8');

  // หรือถ้าต้องการ .js (เป็นโมดูล export)
  fs.writeFileSync(
    'results/tc6_TestResult.js',
    `module.exports = ${JSON.stringify(result, null, 2)};`,
    'utf-8'
  );

});
