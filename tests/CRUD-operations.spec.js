import { test, expect } from '@playwright/test';

test('Create a new employee record', async ({ page }) => {

await page.goto('https://upskillit.pro/crudoperations');

var addNewButton = await page.locator('//button[contains(text(), "Add New")]');

await expect(addNewButton).toBeVisible();

await addNewButton.click();

var nameTextbox = await page.locator('#name');
await page.waitForTimeout(2000);

await expect(nameTextbox).toBeVisible();

await nameTextbox.fill('Bruno');
await page.waitForTimeout(2000);
await page.locator('#department').fill('IT');
await page.waitForTimeout(2000);
await page.locator('#phone').fill('123456789');
await page.waitForTimeout(2000);
await page.locator('(//a[@data-original-title="Add"])[4]').click();

var successfullMessage = page.locator('//p[contains(text(), "Employee details successfully added/edited in the table.")]');

await expect(successfullMessage).toBeVisible();
await expect(successfullMessage).toHaveText('Employee details successfully added/edited in the table.');

});

test('More assertion tests', async ({ page }) => {

await page.goto('https://upskillit.pro/selectortypes');

await page.waitForTimeout(2000);

await page.getByAltText('Logo-Top').click();

await page.waitForTimeout(2000); 

await expect(page).toHaveTitle(' Home ');


});