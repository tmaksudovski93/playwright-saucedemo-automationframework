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

test.describe('Global Tests', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(rawLoginData.validUser.username, rawLoginData.validUser.password);
        await loginPage.verifyLoginSuccess();
    });

    test('TC001: Validate Swag Labs title after login', async ({ page }) => {
        await expect(page).toHaveTitle(/Swag Labs/);
    });

    test('TC002: Validate URL after login', async ({ page }) => {
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });

    test('TC003: Validate logo presence', async ({ page }) => {
        const globalPage = new GlobalPage(page);
        await globalPage.SwagLabsLogoIsVisible();
    });

    test('TC004: Validate hamburger menu presence', async ({ page }) => {
        const globalPage = new GlobalPage(page);
        await globalPage.HamburgerMenuIsVisible();
    });

    test('TC005: Validate shopping cart icon presence', async ({ page }) => {
        const globalPage = new GlobalPage(page);
        await globalPage.ShoppingCartIconIsVisible();
    });

    test('TC006: Validate footer presence', async ({ page }) => {
        const globalPage = new GlobalPage(page);
        await globalPage.FooterIsVisible();
    });

    test('TC007: Validate Twitter icon presence', async ({ page }) => {
        const globalPage = new GlobalPage(page);
        await globalPage.verifyTwitterLink();
    });

    test('TC008: Validate Facebook icon presence', async ({ page }) => {
        const globalPage = new GlobalPage(page);
        await globalPage.verifyFacebookLink();
    });

    test('TC009: Validate LinkedIn icon presence', async ({ page }) => {
        const globalPage = new GlobalPage(page);
        await globalPage.verifyLinkedInLink();
    });

    test('TC010: Validate All Items is Visible in hamburger menu', async ({ page }) => {
        const globalPage = new GlobalPage(page);
        await globalPage.verifyAllItemsInHamburgerMenu();
    });

    test('TC011: Validate About is Visible in hamburger menu', async ({ page }) => {
        const globalPage = new GlobalPage(page);
        await globalPage.verifyAboutLinkInHamburgerMenu();
    });

    test('TC012: Validate Logout is Visible in hamburger menu', async ({ page }) => {
        const globalPage = new GlobalPage(page);
        await globalPage.verifyLogoutLinkInHamburgerMenu();
    });

    test('TC013: Validate Reset App State is Visible in hamburger menu', async ({ page }) => {
        const globalPage = new GlobalPage(page);
        await globalPage.verifyResetAppStateLinkInHamburgerMenu();
    });

    test('TC014: Validate Footer visible on Product Details page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        await productDetailsPage.navigateToProductDetails(products.backpack);
        const globalPage = new GlobalPage(page);
        await globalPage.FooterIsVisible();
    });

    test('TC015: Validate Hamburger Menu visible on Product Details page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        await productDetailsPage.navigateToProductDetails(products.backpack);
        const globalPage = new GlobalPage(page);
        await globalPage.HamburgerMenuIsVisible();
    });

    test('TC016: Validate Shopping Cart Icon visible on Product Details page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        await productDetailsPage.navigateToProductDetails(products.backpack);
        const globalPage = new GlobalPage(page);
        await globalPage.ShoppingCartIconIsVisible();
    });

    test('TC017: Validate Swag Labs Logo visible on Product Details page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        await productDetailsPage.navigateToProductDetails(products.backpack);
        const globalPage = new GlobalPage(page);
        await globalPage.SwagLabsLogoIsVisible();
    });

    test('TC018: Validate Hamburger Menu Items on Product Details page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        await productDetailsPage.navigateToProductDetails(products.backpack);
        const globalPage = new GlobalPage(page);
        await globalPage.verifyAllItemsInHamburgerMenu();
        await globalPage.verifyAboutLinkInHamburgerMenu();
        await globalPage.verifyLogoutLinkInHamburgerMenu();
        await globalPage.verifyResetAppStateLinkInHamburgerMenu();
    });

    test('TC019: Validate Hamburger Menu Items from Cart Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        const globalPage = new GlobalPage(page);
        await globalPage.verifyAllItemsInHamburgerMenu();
        await globalPage.verifyAboutLinkInHamburgerMenu();
        await globalPage.verifyLogoutLinkInHamburgerMenu();
        await globalPage.verifyResetAppStateLinkInHamburgerMenu();
    });

    test('TC020: Validate Swag Labs Logo visible on Cart Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        const globalPage = new GlobalPage(page);
        await globalPage.SwagLabsLogoIsVisible();
    });

    test('TC021: Validate Footer visible on Cart Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        const globalPage = new GlobalPage(page);
        await globalPage.FooterIsVisible();
    });

    test('TC022: Validate Shopping Cart Icon visible on Cart Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        const globalPage = new GlobalPage(page);
        await globalPage.ShoppingCartIconIsVisible();
    });

    test('TC023: Validate Hamburger Menu Items from Checkout Your Information Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const globalPage = new GlobalPage(page);
        await globalPage.verifyAllItemsInHamburgerMenu();
        await globalPage.verifyAboutLinkInHamburgerMenu();
        await globalPage.verifyLogoutLinkInHamburgerMenu();
        await globalPage.verifyResetAppStateLinkInHamburgerMenu();
    });

    test('TC024: Validate Swag Labs Logo visible on Checkout Your Information Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const globalPage = new GlobalPage(page);
        await globalPage.SwagLabsLogoIsVisible();
    });

    test('TC025: Validate Footer visible on Checkout Your Information Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const globalPage = new GlobalPage(page);
        await globalPage.FooterIsVisible();
    });

    test('TC026: Validate Shopping Cart Icon visible on Checkout Your Information Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const globalPage = new GlobalPage(page);
        await globalPage.ShoppingCartIconIsVisible();
    });

    test('TC027: Validate Hamburger Menu Items from Checkout Overview Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const globalPage = new GlobalPage(page);
        await globalPage.verifyAllItemsInHamburgerMenu();
        await globalPage.verifyAboutLinkInHamburgerMenu();
        await globalPage.verifyLogoutLinkInHamburgerMenu();
        await globalPage.verifyResetAppStateLinkInHamburgerMenu();
    });

    test('TC028: Validate Swag Labs Logo visible on Checkout Overview Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const globalPage = new GlobalPage(page);
        await globalPage.SwagLabsLogoIsVisible();
    });

    test('TC029: Validate Footer visible on Checkout Overview Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const globalPage = new GlobalPage(page);
        await globalPage.FooterIsVisible();
    });

    test('TC030: Validate Shopping Cart Icon visible on Checkout Overview Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const globalPage = new GlobalPage(page);
        await globalPage.ShoppingCartIconIsVisible();
    });

    test('TC031: Validate Hamburger Menu Items from Checkout Complete Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await checkoutOverviewPage.finishCheckout();
        const globalPage = new GlobalPage(page);
        await globalPage.verifyAllItemsInHamburgerMenu();
        await globalPage.verifyAboutLinkInHamburgerMenu();
        await globalPage.verifyLogoutLinkInHamburgerMenu();
        await globalPage.verifyResetAppStateLinkInHamburgerMenu();
    });

    test('TC032: Validate Swag Labs Logo visible on Checkout Complete Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await checkoutOverviewPage.finishCheckout();
        const globalPage = new GlobalPage(page);
        await globalPage.SwagLabsLogoIsVisible();
    });

    test('TC033: Validate Footer visible on Checkout Complete Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await checkoutOverviewPage.finishCheckout();
        const globalPage = new GlobalPage(page);
        await globalPage.FooterIsVisible();
    });

    test('TC034: Validate Shopping Cart Icon visible on Checkout Complete Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await checkoutOverviewPage.finishCheckout();
        const globalPage = new GlobalPage(page);
        await globalPage.ShoppingCartIconIsVisible();
    });

    test('TC035: Validate Social Media Links on Checkout Complete Page', async ({ page }) => {
        const navigationPage = new NavigationPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await navigationPage.navigateToCart();
        await navigationPage.navigateToCheckoutYourInformation();
        const checkoutYourInformationPage = new CheckoutYourInformationPage(page);
        await checkoutYourInformationPage.fillCheckoutInformationForm(customerInfo.firstName, customerInfo.lastName, customerInfo.postalCode);
        await checkoutYourInformationPage.continueToCheckoutOverview();
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await checkoutOverviewPage.finishCheckout();
        const globalPage = new GlobalPage(page);
        await globalPage.verifyTwitterLink();
        await globalPage.verifyFacebookLink();
        await globalPage.verifyLinkedInLink();
    });
});