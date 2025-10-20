import { test } from '@playwright/test';
test.use({ headless: false });
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import rawloginData from '../../test-data/loginData.json' assert { type: 'json' };
import { products } from '../../data/products';

test.describe('Cart Tests', () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(rawloginData.validUser.username, rawloginData.validUser.password);
        await loginPage.verifyLoginSuccess();
    });

    test('TC001: Remove product from cart', async ({ page }) => {
        const cartPage = new CartPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.backpack);
        await cartPage.navigateToCart();
        await cartPage.verifyProductInCart(products.backpack);
        await cartPage.removeProductFromCart(products.backpack);
        await cartPage.verifyCartIsEmpty();
    });

    test('TC002: Verify cart is empty on new session', async ({ page }) => {
        const cartPage = new CartPage(page);
        await cartPage.navigateToCart();
        await cartPage.verifyCartIsEmpty();
    });

    test('TC003: Verify Continue Shopping button functionality', async ({ page }) => {
        const cartPage = new CartPage(page);
        await cartPage.navigateToCart();
        await cartPage.continueShopping();
    });

    test('TC004: Verify Proceed to Checkout button functionality', async ({ page }) => {
        const cartPage = new CartPage(page);
        await cartPage.navigateToCart();
        await cartPage.proceedToCheckout();
    });

    test('TC005: Navigate to Item Details from Cart', async ({ page }) => {
        const cartPage = new CartPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.bikeLight);
        await cartPage.navigateToCart();
        await cartPage.verifyProductInCart(products.bikeLight);
        await cartPage.navigateToItemDetails(products.bikeLight);
    });

    test('TC006: Validate Product Details in Cart', async ({ page }) => {
        const cartPage = new CartPage(page);
        const productsPage = new ProductsPage(page);
        await productsPage.addProductToCart(products.fleeceJacket);
        await cartPage.navigateToCart();
        await cartPage.verifyProductInCart(products.fleeceJacket);
        await cartPage.validateProductDetailsInCart(products.fleeceJacket);
    });
});