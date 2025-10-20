import { Page, expect } from '@playwright/test';

export class CheckoutCompletePage {
    constructor(private page: Page) {}

    async verifyOnCheckoutCompletePage() {
        const pageTitle = this.page.locator('.title');
        await expect(pageTitle).toHaveText('Checkout: Complete!');
        await expect(this.page).toHaveURL(/.*checkout-complete.html/);
    }

    async verifyCompletionMessage(expectedMessage: string) {
        const completionMessage = this.page.locator('.complete-text');
        await expect(completionMessage).toBeVisible();
        await expect(completionMessage).toHaveText(expectedMessage);
    }

    async verifyCompletionHeaderIsVisible() {
        const completionHeader = this.page.locator('.complete-header');
        await expect(completionHeader).toBeVisible();
        await expect(completionHeader).toHaveText('Thank you for your order!');
    }

    async backHome() {
        await this.page.click('button:has-text("Back Home")');
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
        const pageTitle = this.page.locator('.title');
        await expect(pageTitle).toHaveText('Products');
    }

    async verifyImageIsVisible() {
        const completionImage = this.page.locator('.pony_express');
        await expect(completionImage).toBeVisible();
    }

}