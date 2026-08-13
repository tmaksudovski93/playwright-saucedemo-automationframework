import { Page, expect } from '@playwright/test';

export class Footer {
    constructor(private page: Page) {}

    async validateFooterContent() {
        const twitter = this.page.locator('[data-test="social-twitter"]');
        const facebook = this.page.locator('[data-test="social-facebook"]');
        const linkedin = this.page.locator('[data-test="social-linkedin"]');
        await expect(twitter).toBeVisible();
        await expect(facebook).toBeVisible();
        await expect(linkedin).toBeVisible();
    }

    async navigateToFacebook() {
        const page1Promise = this.page.waitForEvent('popup');
        await this.page.locator('[data-test="social-facebook"]').click();
        const page1 = await page1Promise;
        await expect(page1).toHaveURL('https://www.facebook.com/saucelabs');
    }

    async navigateToLinkedIn() {
        const page1Promise = this.page.waitForEvent('popup');
        await this.page.locator('[data-test="social-linkedin"]').click();
        const page1 = await page1Promise;
        await expect(page1).toHaveURL(/linkedin\.com\/company\/sauce-labs/);
    }
    async navigateToX() {
        const page1Promise = this.page.waitForEvent('popup');
        await this.page.locator('[data-test="social-twitter"]').click();
        const page1 = await page1Promise;
        await expect(page1).toHaveURL('https://x.com/saucelabs');
    }
}