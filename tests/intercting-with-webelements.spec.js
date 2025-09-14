import { test } from '@playwright/test';

test('Interacting with Webelements', async ({ page }) => {

// Navigate to Interacting With Web Elements page
await page.goto('https://upskillit.pro/interactingwithwebelements');

await page.locator('#name').fill('Bruno');
await page.waitForTimeout(2000);
await page.locator('#email').fill('email@email.com');
await page.waitForTimeout(2000);
await page.locator('#courses').fill('All the courses available!');
await page.waitForTimeout(2000);
await page.locator('#button').click();
await page.waitForTimeout(2000);
await page.locator('#yes').click();
await page.waitForTimeout(2000);
await page.locator('#language3').click();
await page.waitForTimeout(2000);
await page.locator('#upskill').selectOption('Java Beginner');
await page.waitForTimeout(8000);

});