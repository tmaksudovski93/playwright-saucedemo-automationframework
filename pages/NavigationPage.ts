import { Page, expect } from '@playwright/test';

export class NavigationPage {
    constructor(private page: Page) {}

    async navigateToAboutPage() {
        await this.page.click('#react-burger-menu-btn');
        await this.page.click('#about_sidebar_link');
        await expect(this.page).toHaveURL('https://saucelabs.com/');
    }

    async navigateBackToProductsPage() {
        await this.page.goBack();
        await expect(this.page.locator('.title')).toHaveText('Products');
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
    }

    async navigateToCart() {
        await this.page.click('.shopping_cart_link');
        await expect(this.page).toHaveURL(/.*cart.html/);
    }

    async navigateToCheckoutYourInformation() {
        await this.page.click('button:has-text("Checkout")');
        await expect(this.page).toHaveURL(/.*checkout-step-one.html/);
        await expect(this.page.locator('.title')).toHaveText('Checkout: Your Information');
    }
}