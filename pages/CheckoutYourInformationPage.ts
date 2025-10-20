import { Page, expect } from '@playwright/test';

export class CheckoutYourInformationPage {
    constructor(private page: Page) {}

    async verifyOnCheckoutYourInformationPage() {
        const pageTitle = this.page.locator('.title');
        await expect(pageTitle).toHaveText('Checkout: Your Information');
        await expect(this.page).toHaveURL(/.*checkout-step-one.html/);
    }

    async verifyCheckoutFormFieldsAreVisible() {
        await expect(this.page.locator('#first-name')).toBeVisible();
        await expect(this.page.locator('#last-name')).toBeVisible();
        await expect(this.page.locator('#postal-code')).toBeVisible();
    }

    async fillCheckoutInformationForm(firstName: string, lastName: string, postalCode: string) {
        await this.page.fill('#first-name', firstName);
        await this.page.fill('#last-name', lastName);
        await this.page.fill('#postal-code', postalCode);
    }

    async verifyErrorMessageForEmptyForm(expectedMessage: string) {
        const errorMessage = this.page.locator('[data-test="error"]');
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toHaveText(expectedMessage);
    }

    async continueToCheckoutOverview() {
        await this.page.click('input:has-text("Continue")');
        await expect(this.page).toHaveURL(/.*checkout-step-two.html/);
        const pageTitle = this.page.locator('.title');
        await expect(pageTitle).toHaveText('Checkout: Overview');
    }

    async cancelCheckout() {
        await this.page.click('button:has-text("Cancel")');
        await expect(this.page).toHaveURL('https://www.saucedemo.com/cart.html');
        const pageTitle = this.page.locator('.title');
        await expect(pageTitle).toHaveText('Your Cart');
    }
}