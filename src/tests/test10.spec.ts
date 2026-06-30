import { test, expect } from '@playwright/test';
import fs from 'fs';

test.only('check button add to cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // Add to Cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  const isRemoveVisible = await page.locator('[data-test="remove-sauce-labs-backpack"]').isVisible();
  await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();

  // Remove
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  const isAddVisibleAgain = await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').isVisible();
  await expect(page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')).toBeVisible();

  // สรุปผลที่ “ถูกต้องตามวัตถุประสงค์ของ TC”
  const result = {
    testName: 'click button switch add to cart and remove',
    steps: [
      { step: 'After Add to Cart → Remove button visible', passed: isRemoveVisible },
      { step: 'After Remove → Add to Cart visible again', passed: isAddVisibleAgain },
    ],
    overallPassed: isRemoveVisible && isAddVisibleAgain,
    urlAtEnd: page.url(),
    timestamp: new Date().toISOString(),
  };

  fs.mkdirSync('results', { recursive: true });
  fs.writeFileSync('results/tc10_TestResult.json', JSON.stringify(result, null, 2), 'utf-8');
  fs.writeFileSync('results/tc10_TestResult.js', `module.exports = ${JSON.stringify(result, null, 2)};`, 'utf-8');
});
