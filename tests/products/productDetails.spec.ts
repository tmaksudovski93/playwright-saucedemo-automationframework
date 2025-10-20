import { test } from '@playwright/test';
test.use({ headless: false });
import { LoginPage } from '../../pages/LoginPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { NavigationPage } from '../../pages/NavigationPage';
import { products } from '../../data/products';
import rawloginData from '../../test-data/loginData.json' assert { type: 'json' };

test.describe('Product Details Tests', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(rawloginData.validUser.username, rawloginData.validUser.password);
        await loginPage.verifyLoginSuccess();
    });

    test('TC001: Verify Product Details Page Navigation', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        await productDetailsPage.navigateToProductDetails(products.backpack);
    });

    test('TC002: Verify Product Details Information', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        await productDetailsPage.navigateToProductDetails(products.bikeLight);
        await productDetailsPage.verifyProductDetails(products.bikeLight);
    });

    test('TC003: Back to Products Page from Product Details', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        await productDetailsPage.navigateToProductDetails(products.fleeceJacket);
        await productDetailsPage.backToProductsPage();
    });

    test('TC004: Add to Cart from Product Details Page', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        const cartPage = new CartPage(page);
        await productDetailsPage.navigateToProductDetails(products.boltShirt);
        await productDetailsPage.addToCartFromProductDetails();
        await cartPage.navigateToCart();
        await cartPage.verifyProductInCart(products.boltShirt);
    });

    test('TC005: Remove from Cart from Product Details Page', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        const cartPage = new CartPage(page);
        await productDetailsPage.navigateToProductDetails(products.backpack);
        await productDetailsPage.addToCartFromProductDetails();
        await cartPage.navigateToCart();
        await cartPage.verifyProductInCart(products.backpack);
        await cartPage.navigateToItemDetails(products.backpack);
        await productDetailsPage.removeFromCartFromProductDetails();
        await cartPage.navigateToCart();
        await cartPage.verifyCartIsEmpty();
    });

    test('TC006: Verify Product Image is Visible on Product Details Page', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        await productDetailsPage.navigateToProductDetails(products.bikeLight);
        await productDetailsPage.verifyProductImageIsVisible();
    });
});