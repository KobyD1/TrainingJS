import {expect, test} from "@playwright/test";
import {beforeEach} from "node:test";
import {LoginPage} from "../pages/loginPage";
import ProductsPage from "../pages/productsPage";

test.describe('Swaglabs price process test', () => {
    let loginPage: LoginPage;
    let productPage: ProductsPage

    test.beforeEach(async ({page}) => {

        productPage = new ProductsPage(page);
        loginPage = new LoginPage(page);
        await page.goto("");
        await loginPage.login("standard_user", "secret_sauce")
        await expect(page).toHaveURL(/inventory\.html/);



    });
    test('get the price of first product ', async ({page}) => {

       const priceFirst =  await productPage.getFirstPrice()

        await expect(priceFirst,"first price is not as expected").toBeGreaterThan(20)



    });


    test ("get and assert for range of prices ",async ({page}) => {
        const priceFirst =  await productPage.getFirstPrice()
        await expect(priceFirst,"first price is not as expected").toBeGreaterThan(20)

        productPage.getAllPricesAsNumbers()



    })


});
