import { test, expect } from '@playwright/test';
test.use({ headless: false });
import { ProductsPage } from '../../pages/ProductsPage';
import { LoginPage } from '../../pages/LoginPage';
import { users } from '../../data/login_users';
import { products } from '../../data/products';

test.describe('Add Product to Cart Tests', () => {

    //Runs before each test in this describe block
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate(); //navigate to login page
        await loginPage.login(users.standardUser.username, users.standardUser.password); //perform login
        await loginPage.verifyLoginSuccess(); //verify successful login
    });

    test('TC001: Add backpack to the cart', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.verifyOnProductsPage(); //verify on products page
        await productsPage.addProductToCart(products.backpack); //add backpack to cart
        const itemCount = await productsPage.getCartItemCount();
        expect(itemCount).toBe(1); //verify cart item count is 1
    });

    test('TC002: Add bike light to the cart', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.verifyOnProductsPage(); //verify on products page
        await productsPage.addProductToCart(products.bikeLight); //add bike light to cart
        const itemCount = await productsPage.getCartItemCount();
        expect(itemCount).toBe(1); //verify cart item count is 1
    });
    
    test('TC003: Add bolt t-shirt to the cart', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.verifyOnProductsPage(); //verify on products page
        await productsPage.addProductToCart(products.boltShirt); //add bolt t-shirt to cart
        const itemCount = await productsPage.getCartItemCount();
        expect(itemCount).toBe(1); //verify cart item count is 1
    });

    test('TC004: Add fleece jacket to the cart', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.verifyOnProductsPage(); //verify on products page
        await productsPage.addProductToCart(products.fleeceJacket); //add fleece jacket to cart
        const itemCount = await productsPage.getCartItemCount();
        expect(itemCount).toBe(1); //verify cart item count is 1
    });

    test('TC005: Add multiple products to the cart', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.verifyOnProductsPage(); //verify on products page

        let expectedCount = 0;
        for (const key in products) {
            expectedCount += 1;
            await productsPage.addProductToCart(products[key as keyof typeof products]); //add product to cart
            const actualCount = await productsPage.getCartItemCount();
            expect(actualCount).toBe(expectedCount); //verify cart item count
        }
    });

    test('TC006: Add to Cart button has correct label', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.verifyOnProductsPage(); //verify on products page
        const productCard = productsPage.getProductCard(products.backpack);
        const addToCartButton = productCard.locator('button:has-text("Add to cart")');
        await expect(addToCartButton).toHaveText('Add to cart'); //verify button label
    });
});