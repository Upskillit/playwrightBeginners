import { test } from '@playwright/test';

test('Playwright Record', async ({ page }) => {

    await page.pause();
    
    await page.goto('https://upskillit.pro/interactingwithwebelements');
    await page.getByRole('textbox', { name: 'Name' }).click();
    await page.getByRole('textbox', { name: 'Name' }).fill('Bruno');
    await page.getByRole('textbox', { name: 'Email' }).click();
    await page.getByRole('textbox', { name: 'Email' }).fill('email@email.com');
    await page.getByRole('textbox', { name: 'Courses you would like to' }).click();
    await page.getByRole('textbox', { name: 'Courses you would like to' }).fill('I\'d like to purchase every single course available!');
    await page.getByRole('button', { name: 'Button!' }).click();
    await page.locator('#not_applicable').check();
    await page.locator('#language2').check();
    await page.getByLabel('Choose your next course at').selectOption('C# Advanced');






});