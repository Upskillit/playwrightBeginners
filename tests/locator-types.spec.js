import { test } from '@playwright/test';

test('Locator types', async ({ page }) => {

await page.goto('https://upskillit.pro/selectortypes');

// Locate "Yes" option and click on it using CSS Selector
await page.waitForTimeout(2000);
await page.locator('[value="yes"]').click();

await page.waitForTimeout(5000);

// Locate textbox "Name" and typing "Playwright Beginners" using XPath
await page.locator('//input[@name="userName"]').fill('Playwright Beginners');

await page.waitForTimeout(5000);


});