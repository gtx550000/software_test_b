import { test, expect } from '@playwright/test';
import fs from 'fs';

test.only('show bike light', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // ล็อกอินก่อน
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // ไปหน้า inventory อัตโนมัติหลัง login
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // คลิกที่ bike-light
  await page.locator('[data-test="inventory-item-sauce-labs-bike-light-img"]').click();

  // ตรวจสอบว่าไปหน้าสินค้า bike-light
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=0');

// เก็บ URL จริง
    const actualPage = page.url();
  
    // เตรียมผลลัพธ์
    const result = {
      testName: 'click img and show bike-light',
      expected: 'https://www.saucedemo.com/inventory-item.html?id=0',
      actual: actualPage,
      passed: actualPage === 'https://www.saucedemo.com/inventory-item.html?id=0',
      timestamp: new Date().toISOString()
    };
  
    // สร้างโฟลเดอร์ results ถ้ายังไม่มี
    fs.mkdirSync('results', { recursive: true });
  
    // เขียนไฟล์ JSON เก็บผล
    fs.writeFileSync('results/tc8_TestResult.json', JSON.stringify(result, null, 2), 'utf-8');
  
    // หรือถ้าต้องการ .js (เป็นโมดูล export)
    fs.writeFileSync(
      'results/tc8_TestResult.js',
      `module.exports = ${JSON.stringify(result, null, 2)};`,
      'utf-8'
    );

});
