import { Page, expect } from '@playwright/test';

export class CartPage {
    constructor(private page: Page) {}

    async navigateToCart() {
        await this.page.click('.shopping_cart_link');
        await expect(this.page).toHaveURL(/.*cart.html/);
    }

    async removeProductFromCart(productName: string) {
        const productCard = this.page.locator('.cart_item').filter({ hasText: productName });
        await productCard.locator('button:has-text("Remove")').click();
    }

    async verifyCartIsEmpty() {
        const cartItems = this.page.locator('.cart_item');
        await expect(cartItems).toHaveCount(0);
    }

    async verifyProductInCart(productName: string) {
        const productCard = this.page.locator('.cart_item').filter({ hasText: productName });
        await expect(productCard).toBeVisible();
    }

    async continueShopping() {
        await this.page.click('button:has-text("Continue Shopping")');
        await expect(this.page.locator('.title')).toHaveText('Products');
        await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
    }

    async proceedToCheckout() {
        await this.page.click('button:has-text("Checkout")');
        await expect(this.page).toHaveURL(/.*checkout-step-one.html/);
        await expect(this.page.locator('.title')).toHaveText('Checkout: Your Information');
    }

    async navigateToItemDetails(productName: string) {
        const productCard = this.page.locator('.cart_item').filter({ hasText: productName });
        await productCard.locator('.inventory_item_name').click();
        await expect(this.page.locator('.inventory_details_name')).toHaveText(productName);
        await expect(this.page).toHaveURL(/.*inventory-item.html/);
    }

    async validateProductDetailsInCart(productName: string) {
        const productCard = this.page.locator('.cart_item').filter({ hasText: productName });
        await expect(productCard.locator('.inventory_item_desc')).toBeVisible();
        await expect(productCard.locator('.inventory_item_price')).toBeVisible();
    }
}