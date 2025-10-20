import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly cartBadge: Locator;
  readonly cartIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartIcon = page.locator('.shopping_cart_link');
    }

    async verifyOnProductsPage() {
        await expect(this.pageTitle).toHaveText('Products');
    }

    getProductCard(productName: string) {
        return this.page.locator('.inventory_item').filter({ hasText: productName });
    }

    async addProductToCart(productName: string) {
        await this.getProductCard(productName).locator('button:has-text("Add to cart")').click();
    }

    async removeProductFromCart(productName: string) {
        await this.getProductCard(productName).locator('button:has-text("Remove")').click();
    }

    async openCart() {
        await this.cartIcon.click();
    }

    async getCartItemCount() {
        if (await this.cartBadge.isVisible()) {
            const countText = await this.cartBadge.textContent();
            return parseInt(countText || '0', 10);
        }
        return 0; //cart is empty
    }
}