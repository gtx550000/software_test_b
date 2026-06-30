import { test, expect } from '@playwright/test';
import fs from 'fs';

test.only('shows error when password is missing', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // กรอกแต่ username
  await page.locator('[data-test="username"]').fill('secret_sauce');

  // คลิก login
  await page.locator('[data-test="login-button"]').click();

  // ตรวจสอบข้อความ error
  const errorMessage = page.locator('[data-test="error"]');
  await expect(errorMessage).toContainText('Epic sadface: Password is required');

  const actualText = await errorMessage.innerText();
   
     // เตรียมผลลัพธ์
     const result = {
       testName: 'shows error when Password is required',
       expected: 'Password is required',
       actual: actualText,
       passed: actualText.includes('Password is required'),
       timestamp: new Date().toISOString()
     };
   
     // สร้างโฟลเดอร์ results ถ้ายังไม่มี
     fs.mkdirSync('results', { recursive: true });
   
     // เขียนไฟล์ JSON เก็บผล
     fs.writeFileSync('results/tc4_errorTestResult.json', JSON.stringify(result, null, 2), 'utf-8');
   
     // หรือถ้าต้องการ .js (เป็นโมดูล export)
     fs.writeFileSync(
       'results/tc4_errorTestResult.js',
       `module.exports = ${JSON.stringify(result, null, 2)};`,
       'utf-8'
     );

});
