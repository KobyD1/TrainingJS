import {expect, Locator, Page} from "@playwright/test";


class ProductsPage {
    readonly page: Page;

    readonly firstPrice: Locator;
    readonly products: Locator;
    readonly itemPrices: Locator;

    constructor(page: Page) {
        this.page = page;
this.firstPrice=page.locator(".inventory_item_price").nth(0)
        this.products = page.locator(".inventory_item_price")

        // Define the collection locator once
        this.itemPrices = page.locator('.inventory_item_price');
    }


    async goto() {
        await this.page.goto("https://www.saucedemo.com/");
    }

    async getFirstPrice(): Promise<number> {
        let priceText = await this.firstPrice.innerText();
        const index =  priceText.indexOf(".")
        priceText = priceText.substring(0,index)
        priceText=priceText.replace("$","");
        const priceAsInt= parseInt(priceText);
        return priceAsInt

    }



    async getAllPricesAsNumbers(): Promise<number[]> {
        timeout: 100 * 1000
        // 1. Get the total count of elements matched by the locator
        const productCount = await this.itemPrices.count();
        const prices: number[] = [];

        // 2. Iterate using a traditional index-based for loop
        for (let i = 0; i < productCount; i++) {

            // Get the text content of the nth price element
            const priceText = await this.itemPrices.nth(i).innerText();

            // Clean the string (remove '$') and convert to a number
            const cleanedPriceString = priceText.replace('$', '');
            const priceValue = parseFloat(cleanedPriceString);

            // Check for NaN just in case the selector was wrong or data is bad
            if (!isNaN(priceValue)) {
                prices.push(priceValue);
            } else {
                console.error(`Skipping invalid price text: ${priceText}`);
            }
        }

        return prices;
    }

}

export default ProductsPage