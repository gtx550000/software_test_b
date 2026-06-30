import { test, expect } from '@playwright/test';
import fs from 'fs';

test.only('show backpack from name link', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // verify inventory page
  await expect(page).toHaveURL(/.*inventory.html/);

  // click ที่ชื่อ "Sauce Labs Backpack"
  await page.locator('#item_4_title_link').click();

  // verify backpack detail page
  await expect(page).toHaveURL(/.*inventory-item.html\?id=4/);

  // เก็บ URL จริง
    const actualPage = page.url();
  
    // เตรียมผลลัพธ์
    const result = {
      testName: 'click label and show backpack',
      expected: '/.*inventory-item.html\\?id=4/',
      actual: actualPage,
      passed: actualPage === '/.*inventory-item.html\\?id=4/',
      timestamp: new Date().toISOString()
    };
  
    // สร้างโฟลเดอร์ results ถ้ายังไม่มี
    fs.mkdirSync('results', { recursive: true });
  
    // เขียนไฟล์ JSON เก็บผล
    fs.writeFileSync('results/tc7_TestResult.json', JSON.stringify(result, null, 2), 'utf-8');
  
    // หรือถ้าต้องการ .js (เป็นโมดูล export)
    fs.writeFileSync(
      'results/tc7_TestResult.js',
      `module.exports = ${JSON.stringify(result, null, 2)};`,
      'utf-8'
    );

});
