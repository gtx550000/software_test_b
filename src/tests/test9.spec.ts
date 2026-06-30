import { test, expect } from '@playwright/test';
import fs from 'fs';

test.only('show bike light from name link', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // verify inventory page
  await expect(page).toHaveURL(/.*inventory.html/);

  // click ที่ชื่อ "Sauce bike light"
  await page.locator('#item_0_title_link').click();

  // verify bike light detail page
  await expect(page).toHaveURL(/.*inventory-item.html\?id=0/);

  // เก็บ URL จริง
      const actualPage = page.url();
    
      // เตรียมผลลัพธ์
      const result = {
        testName: 'click label and show bike light',
        expected: '/.*inventory-item.html\\?id=0/',
        actual: actualPage,
        passed: actualPage === '/.*inventory-item.html\\?id=0/',
        timestamp: new Date().toISOString()
      };
    
      // สร้างโฟลเดอร์ results ถ้ายังไม่มี
      fs.mkdirSync('results', { recursive: true });
    
      // เขียนไฟล์ JSON เก็บผล
      fs.writeFileSync('results/tc9_TestResult.json', JSON.stringify(result, null, 2), 'utf-8');
    
      // หรือถ้าต้องการ .js (เป็นโมดูล export)
      fs.writeFileSync(
        'results/tc9_TestResult.js',
        `module.exports = ${JSON.stringify(result, null, 2)};`,
        'utf-8'
      );

});
