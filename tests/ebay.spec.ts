import {test} from "@playwright/test";
const URL = 'http://www.ebay.com';
test.describe("Ebay test",()=>{

test ('eBay Advanced button ',async ({page}) => {

    await page.goto(URL);
    const advancedButton = page.getByText('Advanced');
    await advancedButton.click();
console.log('Test end');

})


test('Search for product ', async ({page}) => {

await page.goto(URL);
const search_menu = page.getByRole("combobox",{name:"Search for anything"});
await search_menu.click();
await search_menu.fill("Shoes");
const search_button = page.getByRole("button",{name:"Search"});
await search_button.click();
const prices  = page.locator("div[class*='su-card-container']")
    const count = await prices.count();

    console.log("Test End");
});
});