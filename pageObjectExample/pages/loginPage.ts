
import {type Page, type Locator, expect} from '@playwright/test';

export class LoginPage {
    readonly page: Page;


    readonly loginButton: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly errorMessage:Locator  ;
    readonly elements: Promise<Array<Locator>>;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.errorMessage = page.locator('div[class="error-message-container error"]');
        this.elements =page.locator(".inventory_item_price").all()
    }


    async goto() {
        await this.page.goto("https://www.saucedemo.com/");
    }




    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();


    }



    async verifyErrorMessage(){
     console.log("verify Error message for not match user or password appears")
       const is_visible = await this.errorMessage.isVisible()
        await expect(is_visible,"Error message for incorrect password did not displayed as expected").toBe(true);
return this.errorMessage.allInnerTexts()



    }
}