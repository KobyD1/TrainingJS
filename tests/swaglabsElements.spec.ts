import {expect, test} from "@playwright/test";
const URL = 'https://www.saucedemo.com/';
const SAUCE_USERNAME = 'standard_user';
const SAUCE_PASSWORD = 'secret_sauce';
test.describe("SwagLabs test",()=>{

test ('eBay Advanced button ',async ({page}) => {

    await page.goto(URL);


    const usernameLocator = page.locator('input.form_input').first();
    await usernameLocator.fill(SAUCE_USERNAME);

    const passwordLocator = page.locator('input.form_input').nth(1);
    await passwordLocator.fill(SAUCE_PASSWORD);


    await page.locator('.submit-button').click();


    await expect(page.locator('.inventory_container')).toBeVisible();

})



});