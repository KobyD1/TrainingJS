import { test, expect, type Page } from '@playwright/test';

// Define the base URL once
const BASE_URL = 'https://www.saucedemo.com/';

// Credentials provided on the login page for successful testing
const SUCCESS_USER = 'standard_user';
const SUCCESS_PASS = 'secret_sauce';

// Helper function to perform the login action (re-usable)
async function login(page: Page, username: string, password: string) {
    // Navigate to the login page
    await page.goto(BASE_URL);

    // 1. Locate and fill the username field (using ID selector)
    await page.locator('#user-name').fill(username);

    // 2. Locate and fill the password field (using ID selector)
    await page.locator('#password').fill(password);

    // 3. Locate and click the Login button (using ID selector)
    await page.locator('#login-button').click();
}

test.describe('Sauce Demo Login Tests', () => {

    test('should successfully log in with standard credentials', async ({ page }) => {

        // --- 1. Perform Login ---
        await login(page, SUCCESS_USER, SUCCESS_PASS);

        // --- 2. Assert Success ---

        // A. Check for URL change to the inventory page
        await expect(page).toHaveURL(`${BASE_URL}inventory.html`);

        // B. Check for the "Products" heading on the inventory page
        // Playwright's built-in `getByText` locator is very robust for visible text
        const productsTitle = page.getByText('Products');
        await expect(productsTitle).toBeVisible();

        // C. Optionally, check for the presence of the shopping cart icon
        await expect(page.locator('.shopping_cart_link')).toBeVisible();
    });

    test('should display an error message for invalid credentials', async ({ page }) => {

        // Credentials that are known to fail
        const INVALID_USER = 'locked_out_user'; // Any invalid/locked user
        const INVALID_PASS = 'wrong_password';

        // --- 1. Attempt Login with Invalid Credentials ---
        await login(page, INVALID_USER, INVALID_PASS);

        // --- 2. Assert Failure ---

        // A. Check that the URL did NOT change (still on the login page)
        await expect(page).toHaveURL(BASE_URL);

        // B. Locate the error message element (using data-test attribute selector)
        const errorMessage = page.locator('[data-test="error"]');

        // C. Assert the error message is visible and contains the expected text
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toHaveText(/Epic sadface: Username and password do not match/);

        // D. Optionally, ensure the Login button is still visible
        await expect(page.locator('#login-button')).toBeVisible();
    });
});
