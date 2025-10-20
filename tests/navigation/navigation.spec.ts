import { test } from '@playwright/test';
test.use({ headless: false });
import { LoginPage } from '../../pages/LoginPage';
import { NavigationPage } from '../../pages/NavigationPage';
import rawloginData from '../../test-data/loginData.json' assert { type: 'json' };

test.describe('Navigation Tests', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(rawloginData.validUser.username, rawloginData.validUser.password);
        await loginPage.verifyLoginSuccess();
    });

    test('TC001: Navigate to About Page and back to Products Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        await navigationPage.navigateToAboutPage();
        await navigationPage.navigateBackToProductsPage();
    });

    test('TC002: Navigate to Cart Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        await navigationPage.navigateToCart();
    });
});