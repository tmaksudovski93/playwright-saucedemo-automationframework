import { test, expect } from '@playwright/test';
import { Footer } from '../../pages/Footer';
import { LoginPage } from '../../pages/LoginPage';
import rawLoginData from '../../test-data/loginData.json' with { type: 'json' };
test.use({ headless: false });

test.describe('Footer Tests', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(rawLoginData.validUser.username, rawLoginData.validUser.password);
        await loginPage.verifyLoginSuccess();
    });

    test('TC001: Footer should display correct content', async ({ page }) => {
        const footer = new Footer(page);
        await footer.validateFooterContent();
    });

    test('TC002: Footer should allow navigation to Facebook', async ({ page }) => {
        const footer = new Footer(page);
        await footer.navigateToFacebook();
    });

    test('TC003: Footer should allow navigation to Linkedin', async ({ page }) => {
        const footer = new Footer(page);
        await footer.navigateToLinkedIn();
    });

    test('TC004: Footer should allow navigation to X', async ({ page }) => {
        const footer = new Footer(page);
        await footer.navigateToX();
    });
});
