import { test, expect, type Page } from '@playwright/test';
const BASE_URL ="https://www.saucedemo.com/";
const USER="standard_user";
const PASSWORD="secret_sauce";
test.describe('SauceDemo Login Page Tests', () => {
    test('Successful Login to SauceDemo', async ({page}) => {
        // 1. Navigate to the Login URL
        console.log('Navigating to the login page...');
        await page.goto(BASE_URL);

        // 2. Locate and fill the Username field
        const usernameLocator = page.locator('#user-name');
        await usernameLocator.fill(USER);
        console.log('Entered username:'+USER);

        // 3. Locate and fill the Password field
        const passwordLocator = page.locator('#password');
        await passwordLocator.fill(PASSWORD);
        console.log('Entered password:'+PASSWORD);

        // 4. Locate and click the Login button
        const loginButtonLocator = page.locator('#login-button');
        await loginButtonLocator.click();
        console.log('Clicked login button.');

        // 5. Assertion: Verify successful login by checking the URL and the page title text
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        const productsTitleLocator = page.locator('.title');
        await expect(productsTitleLocator).toHaveText('Products');
        console.log('Login successful! Verified the "Products" title on the inventory page.');
    });
    test('Should show error for locked out user', async ({page}) => {
        // 1. Navigate
        await page.goto('https://www.saucedemo.com/');

        // 2. Perform Login Action
        await page.locator('#user-name').fill('locked_out_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        // 3. Assertion
        const errorMessage = page.locator('.error-message-container');
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toContainText('Sorry, this user has been locked out.');
    });

    test ('get all prices ', async ({page}) => {

        await page.goto('https://www.saucedemo.com/');

        // 2. Perform Login Action
        await page.locator('#user-name').fill(USER);
        await page.locator('#password').fill(PASSWORD);
        await page.locator('#login-button').click();
        const prices = page.locator('.inventory_item_price');
        const totalButtons = await prices.count();
        for (let i = 0; i < totalButtons; i++) {
            const button = prices.nth(i);
            const text = await button.textContent();
            console.log(text)
        }
        console.log("Test End");

    });

});