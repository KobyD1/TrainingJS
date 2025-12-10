import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';


test.describe('Swaglabs login process test', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({page}) => {

        loginPage = new LoginPage(page);
        await page.goto("");


    });
    test('positive test - login with correct parameters', async ({page}) => {

        await loginPage.login("standard_user", "secret_sauce")


    });

    test('positive test - login with correct parameters - locetor by class ', async ({page}) => {

        await loginPage.loginByClass("standard_user", "secret_sauce")


    });

    test('negative test - login with incorrect parameters', async ({page}) => {

        await loginPage.login('testuser', 'securepassword123');
        await expect(page).toHaveURL("https://www.saucedemo.com/");
        const text = await loginPage.verifyErrorMessage();
        console.log("*** error message text ***\n", text);

    });
});