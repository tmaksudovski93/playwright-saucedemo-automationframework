import { Page, expect } from '@playwright/test';

export class ProductDetailsPage {
    constructor(private page: Page) {}

    async navigateToProductDetails(productName: string) {
        const productCard = this.page.locator('.inventory_item').filter({ hasText: productName });
        await productCard.locator('.inventory_item_name').click();
        await expect(this.page.locator('.inventory_details_name')).toHaveText(productName);
        await expect(this.page).toHaveURL(/.*inventory-item.html*/);
    }

    async verifyProductDetails(productName: string) {
        await expect(this.page.locator('.inventory_details_name')).toHaveText(productName);
        await expect(this.page.locator('.inventory_details_desc')).toBeVisible();
        await expect(this.page.locator('.inventory_details_price')).toBeVisible();
        await expect(this.page.locator('button:has-text("Add to cart"), button:has-text("Remove")')).toBeVisible();
    }

    async backToProductsPage() {
        await this.page.click('button:has-text("Back to products")');
        await expect(this.page.locator('.title')).toHaveText('Products');
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
    }

    async addToCartFromProductDetails() {
        await this.page.click('button:has-text("Add to cart")');
    }

    async removeFromCartFromProductDetails() {
        await this.page.click('button:has-text("Remove")');
    }

    async verifyProductImageIsVisible() {
        const productImage = this.page.locator('.inventory_details_img_container img');
        await expect(productImage).toBeVisible();
    }
}