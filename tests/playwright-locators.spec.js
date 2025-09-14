import { test } from '@playwright/test';

test('Playwright Locators', async ({ page }) => {

await page.goto('https://upskillit.pro/selectortypes');

await page.waitForTimeout(2000);

await page.getByAltText('Logo-Top').click();

// await page.getByText('Where do you come from?').click();

// await page.waitForTimeout(2000);

// await page.getByPlaceholder('Username').fill('This is a username!');

// await page.waitForTimeout(2000);

// await page.getByRole('link', { name: 'Link to Home Page' }).click();

await page.waitForTimeout(5000);






});