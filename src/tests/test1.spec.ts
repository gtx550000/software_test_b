import { expect, test } from '@playwright/test'
import fs from 'fs';

test('basic test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  await page.locator('#user-name').fill('standard_user');

  // ดึงค่าจริงจาก input
  const actualText = await page.locator('#user-name').inputValue();

  // เตรียมผลลัพธ์
  const result = {
    testName: 'input username',
    expected: 'standard_user',
    actual: actualText,
    passed: actualText.includes('standard_user'),
    timestamp: new Date().toISOString()
  };

  // สร้างโฟลเดอร์ results ถ้ายังไม่มี
  fs.mkdirSync('results', { recursive: true });

  // เขียนไฟล์ JSON เก็บผล
  fs.writeFileSync('results/tc1_TestResult.json', JSON.stringify(result, null, 2), 'utf-8');

  // หรือถ้าต้องการ .js (เป็นโมดูล export)
  fs.writeFileSync(
    'results/tc1_TestResult.js',
    `module.exports = ${JSON.stringify(result, null, 2)};`,
    'utf-8'
  );
});
