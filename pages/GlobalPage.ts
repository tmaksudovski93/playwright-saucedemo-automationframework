import { Page, expect } from '@playwright/test';

export class GlobalPage {
    constructor(private page: Page) {}

    async SwagLabsLogoIsVisible() {
        const logo = this.page.locator('.app_logo');
        await expect(logo).toBeVisible();
    }

    async HamburgerMenuIsVisible() {
        const menuButton = this.page.locator('#react-burger-menu-btn');
        await expect(menuButton).toBeVisible();
    }

    async ShoppingCartIconIsVisible() {
        const cartIcon = this.page.locator('.shopping_cart_link');
        await expect(cartIcon).toBeVisible();
    }

    async FooterIsVisible() {
        const footer = this.page.locator('.footer_copy');
        await expect(footer).toBeVisible();
    }

    async verifyTwitterLink() {
        const twitterLink = this.page.locator('a[href="https://twitter.com/saucelabs"]');
        await expect(twitterLink).toBeVisible();
    }

    async verifyFacebookLink() {
        const facebookLink = this.page.locator('a[href="https://www.facebook.com/saucelabs"]');
        await expect(facebookLink).toBeVisible();
    }

    async verifyLinkedInLink() {
        const linkedInLink = this.page.locator('a[href="https://www.linkedin.com/company/sauce-labs/"]');
        await expect(linkedInLink).toBeVisible();
    }

    async verifyAllItemsInHamburgerMenu() {
        const menuButton = this.page.locator('#react-burger-menu-btn');
        await menuButton.click();
        const allItemsLink = this.page.locator('#inventory_sidebar_link');
        await expect(allItemsLink).toBeVisible();
    }

    async verifyAboutLinkInHamburgerMenu() {
        const menuButton = this.page.locator('#react-burger-menu-btn');
        await menuButton.click();
        const aboutLink = this.page.locator('#about_sidebar_link');
        await expect(aboutLink).toBeVisible();
    }

    async verifyLogoutLinkInHamburgerMenu() {
        const menuButton = this.page.locator('#react-burger-menu-btn');
        await menuButton.click();
        const logoutLink = this.page.locator('#logout_sidebar_link');
        await expect(logoutLink).toBeVisible();
    }

    async verifyResetAppStateLinkInHamburgerMenu() {
        const menuButton = this.page.locator('#react-burger-menu-btn');
        await menuButton.click();
        const resetAppStateLink = this.page.locator('#reset_sidebar_link');
        await expect(resetAppStateLink).toBeVisible();
    }

    async closeHamburgerMenu() {
        const closeButton = this.page.locator('#react-burger-cross-btn');
        await closeButton.click();
    }
}
    