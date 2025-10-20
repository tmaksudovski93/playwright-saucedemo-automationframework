import { Page, expect } from '@playwright/test';

export class LoginPage {
    constructor(private page: Page) {}

    async navigate() {
        await this.page.goto('https://www.saucedemo.com/');
        await expect(this.page).toHaveTitle(/Swag Labs/);
    }

    //Perform log in action
    async login(username: string, password: string) {
        await this.page.fill('#user-name', username);
        await this.page.fill('#password', password);
        await this.page.click('#login-button');
    }

    //Verify successful login by checking for the presence of the products page title
    async verifyLoginSuccess() {
        await expect(this.page.locator('.title')).toHaveText('Products');
    }

    //Verify unsuccessful login by checking for the presence of the error message
    async verifyLoginFailure() {
        await expect(this.page.locator('[data-test="error"]')).toBeVisible();
    }

    //Log out from the application
    async logout() {
        await this.page.click('#react-burger-menu-btn');
        await this.page.click('#logout_sidebar_link');
        await expect(this.page).toHaveTitle(/Swag Labs/);
    }

    //Verify that the user is logged out by checking for the presence of the login button
    async verifyLogout() {
        await expect(this.page.locator('#login-button')).toBeVisible();
    }

    //Verify user locked out message
    async verifyUserLockedOut() {
        await expect(this.page.locator('[data-test="error"]')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    }

    //Login with click of Enter key
    async loginWithEnterKey(username: string, password: string) {
        await this.page.fill('#user-name', username);
        await this.page.fill('#password', password);
        await this.page.press('#password', 'Enter');
    }
}