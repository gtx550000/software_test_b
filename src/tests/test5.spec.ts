import { test, expect } from '@playwright/test';
import fs from 'fs';

test.only('navigates to products page when username and password are correct', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // กรอก username และ password ที่ถูกต้อง
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');

  // คลิก login
  await page.locator('[data-test="login-button"]').click();

  // ตรวจสอบว่าไปหน้าสินค้า (products page) แล้ว
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // เก็บ URL จริง
  const actualPage = page.url();

  // เตรียมผลลัพธ์
  const result = {
    testName: 'navigates to products page when username and password are correct',
    expected: 'https://www.saucedemo.com/inventory.html',
    actual: actualPage,
    passed: actualPage === 'https://www.saucedemo.com/inventory.html',
    timestamp: new Date().toISOString()
  };

  // สร้างโฟลเดอร์ results ถ้ายังไม่มี
  fs.mkdirSync('results', { recursive: true });

  // เขียนไฟล์ JSON เก็บผล
  fs.writeFileSync('results/tc5_TestResult.json', JSON.stringify(result, null, 2), 'utf-8');

  // หรือถ้าต้องการ .js (เป็นโมดูล export)
  fs.writeFileSync(
    'results/tc5_TestResult.js',
    `module.exports = ${JSON.stringify(result, null, 2)};`,
    'utf-8'
  );
});
