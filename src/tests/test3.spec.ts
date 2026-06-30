import { test, expect } from '@playwright/test';
import fs from 'fs';

test.only('shows error when Username is missing', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // กรอกแต่ password
  await page.locator('[data-test="password"]').fill('secret_sauce');

  // คลิก login
  await page.locator('[data-test="login-button"]').click();

  // ตรวจสอบข้อความ error
  const errorMessage = page.locator('[data-test="error"]');
  await expect(errorMessage).toContainText('Epic sadface: Username is required');

 const actualText = await errorMessage.innerText();
 
   // เตรียมผลลัพธ์
   const result = {
     testName: 'shows error when Username is required',
     expected: 'Username is required',
     actual: actualText,
     passed: actualText.includes('Username is required'),
     timestamp: new Date().toISOString()
   };
 
   // สร้างโฟลเดอร์ results ถ้ายังไม่มี
   fs.mkdirSync('results', { recursive: true });
 
   // เขียนไฟล์ JSON เก็บผล
   fs.writeFileSync('results/tc3_errorTestResult.json', JSON.stringify(result, null, 2), 'utf-8');
 
   // หรือถ้าต้องการ .js (เป็นโมดูล export)
   fs.writeFileSync(
     'results/tc3_errorTestResult.js',
     `module.exports = ${JSON.stringify(result, null, 2)};`,
     'utf-8'
   );

});
