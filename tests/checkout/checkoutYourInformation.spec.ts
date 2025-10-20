import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { NavigationPage } from '../../pages/NavigationPage';
import { CartPage } from '../../pages/CartPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';
import { products } from '../../data/products';
import { CheckoutYourInformationPage } from '../../pages/CheckoutYourInformationPage';
import { customerInfo } from '../../data/customer_info';
import rawloginData from '../../test-data/loginData.json' assert { type: 'json' };
test.use({ headless: false });

test.describe('Checkout Your Information Tests', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(rawloginData.validUser.username, rawloginData.validUser.password);
        await loginPage.verifyLoginSuccess();
    });

    test('TC001: Validate the fields on Checkout Your Information page', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const navigationPage = new NavigationPage(page);
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        await checkoutYourInformationPage.verifyOnCheckoutYourInformationPage();
        await checkoutYourInformationPage.verifyCheckoutFormFieldsAreVisible();
    });

    test('TC002: Validate error message for empty Checkout Your Information form', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const navigationPage = new NavigationPage(page);
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await productsPage.addProductToCart(products.bikeLight);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        await page.click('input:has-text("Continue")');
        await checkoutYourInformationPage.verifyErrorMessageForEmptyForm('Error: First Name is required');
    });

    test('TC003: Fill Checkout Your Information form and continue to Overview', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const navigationPage = new NavigationPage(page);
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await productsPage.addProductToCart(products.fleeceJacket);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
    });

    test('TC004: Cancel from Checkout Your Information page back to Cart', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const navigationPage = new NavigationPage(page);
        const cartPage = new CartPage(page);
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await productsPage.addProductToCart(products.boltShirt);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        await checkoutYourInformationPage.cancelCheckout();
        await cartPage.verifyProductInCart(products.boltShirt);
    });
});