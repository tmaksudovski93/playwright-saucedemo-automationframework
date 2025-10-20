import { test, expect } from '@playwright/test';
import { GlobalPage } from '../../pages/GlobalPage';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';
import { CheckoutOverviewPage } from '../../pages/CheckoutOverviewPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutYourInformationPage } from '../../pages/CheckoutYourInformationPage';
import { products } from '../../data/products';
import rawLoginData from '../../test-data/loginData.json' assert { type: 'json' };
import { customerInfo } from '../../data/customer_info';
import { NavigationPage } from '../../pages/NavigationPage';
test.use({ headless: false });

test.describe('Checkout Overview Tests', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(rawLoginData.validUser.username, rawLoginData.validUser.password);
        await loginPage.verifyLoginSuccess();
    });

    test('TC001: Validate Checkout Overview page elements', async ({ page }) => {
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
        await checkoutOverviewPage.verifyOverviewDetailsAreVisible();
    });

    test('TC002: Validate items in Checkout Overview page', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const navigationPage = new NavigationPage(page);
        await productsPage.addProductToCart(products.bikeLight);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await checkoutOverviewPage.verifyProductInOverview(products.bikeLight);
    });

    test('TC003: Validate Cancel button functionality on Checkout Overview page', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const navigationPage = new NavigationPage(page);
        await productsPage.addProductToCart(products.fleeceJacket);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await checkoutOverviewPage.cancelCheckout();
    });

    test('TC004: Validate Finish button functionality on Checkout Overview page', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const navigationPage = new NavigationPage(page);
        await productsPage.addProductToCart(products.boltShirt);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await checkoutOverviewPage.finishCheckout();
    });

    test('TC005: Go to Product Details from Checkout Overview page', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const navigationPage = new NavigationPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await checkoutOverviewPage.navigateToItemDetailsFromOverview(products.backpack);
        await productDetailsPage.verifyProductDetails(products.backpack);
        await productDetailsPage.verifyProductImageIsVisible();
    });
});