import { test, expect } from '@playwright/test';
import { GlobalPage } from '../../pages/GlobalPage';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';
import { products } from '../../data/products';
import rawLoginData from '../../test-data/loginData.json' assert { type: 'json' };
import { NavigationPage } from '../../pages/NavigationPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutYourInformationPage } from '../../pages/CheckoutYourInformationPage';
import { CheckoutOverviewPage } from '../../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../../pages/CheckoutCompletePage';
import { customerInfo } from '../../data/customer_info';
test.use({ headless: false });

test.describe('Checkout Complete Tests', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(rawLoginData.validUser.username, rawLoginData.validUser.password);
        await loginPage.verifyLoginSuccess();
    });

    test('TC001: Validate Checkout Complete page elements', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const navigationPage = new NavigationPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await checkoutOverviewPage.verifyOnCheckoutOverviewPage();
        await checkoutOverviewPage.finishCheckout();
        const checkoutCompletePage = new CheckoutCompletePage(page);
        await checkoutCompletePage.verifyOnCheckoutCompletePage();
        await checkoutCompletePage.verifyCompletionHeaderIsVisible();
        await checkoutCompletePage.verifyCompletionMessage('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
        await checkoutCompletePage.verifyImageIsVisible();
    });

    test('TC002: Validate Back Home button functionality on Checkout Complete page', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const navigationPage = new NavigationPage(page);
        await productsPage.addProductToCart(products.bikeLight);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await checkoutOverviewPage.verifyOnCheckoutOverviewPage();
        await checkoutOverviewPage.finishCheckout();
        const checkoutCompletePage = new CheckoutCompletePage(page);
        await checkoutCompletePage.verifyOnCheckoutCompletePage();
        await checkoutCompletePage.backHome();
        await expect(page).toHaveURL(/.*inventory.html/);
    });
});