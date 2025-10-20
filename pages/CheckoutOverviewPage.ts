import { Page, expect } from '@playwright/test';

export class CheckoutOverviewPage {
    constructor(private page: Page) {}

    async verifyOnCheckoutOverviewPage() {
        const pageTitle = this.page.locator('.title');
        await expect(pageTitle).toHaveText('Checkout: Overview');
        await expect(this.page).toHaveURL(/.*checkout-step-two.html/);
    }

    async verifyOverviewDetailsAreVisible() {
        await expect(this.page.locator('.summary_info')).toBeVisible();
        await expect(this.page.locator('.cart_list')).toBeVisible();
    }

    async finishCheckout() {
        await this.page.click('button:has-text("Finish")');
        await expect(this.page).toHaveURL(/.*checkout-complete.html/);
        const pageTitle = this.page.locator('.title');
        await expect(pageTitle).toHaveText('Checkout: Complete!');
    }

    async cancelCheckout() {
        await this.page.click('button:has-text("Cancel")');
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
        const pageTitle = this.page.locator('.title');
        await expect(pageTitle).toHaveText('Products');
    }

    async verifyProductInOverview(productName: string) {
        const productCard = this.page.locator('.cart_item').filter({ hasText: productName });
        await expect(productCard).toBeVisible();
    }

    async navigateToItemDetailsFromOverview(productName: string) {
        const productCard = this.page.locator('.cart_item').filter({ hasText: productName });
        await productCard.locator('.inventory_item_name').click();
        await expect(this.page.locator('.inventory_details_name')).toHaveText(productName);
        await expect(this.page).toHaveURL(/.*inventory-item.html/);
    }
}