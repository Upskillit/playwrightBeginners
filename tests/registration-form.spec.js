import { test, expect } from '@playwright/test';

test('Registration Form', async ({ page }) => {

    await page.pause();
    
    await page.goto('https://upskillit.pro/registrationform');

    await page.locator('#name').fill('Bruno');
    await page.getByPlaceholder('name@email.com').fill('email@email.com');
    await page.locator('#phone').fill('123456789');
    await page.locator('[name="country"]').selectOption('NZ');
    await page.getByRole('textbox', { name: 'Current Address'}).fill('123, Any Road - Nice City - 387248');
    await page.locator('[value="wednesdays"]').click();
    await page.locator('//input[@value="Submit"]').click();

    var confirmationMessage = await page.locator('//p[@class="form-submited"]');

    await expect(confirmationMessage).toBeVisible();






});