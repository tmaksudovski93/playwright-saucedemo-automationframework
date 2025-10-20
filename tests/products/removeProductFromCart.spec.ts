import { test, expect } from '@playwright/test';
test.use({ headless: false });
import { ProductsPage } from '../../pages/ProductsPage';
import { LoginPage } from '../../pages/LoginPage';
import { users } from '../../data/login_users';
import { products } from '../../data/products';

test.describe('Remove Product from Cart Tests', () => {
    //Runs before each test in this describe block
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate(); //navigate to login page
        await loginPage.login(users.standardUser.username, users.standardUser.password); //perform login
        await loginPage.verifyLoginSuccess(); //verify successful login
    });

    test('TC001: Remove backpack from the cart', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.verifyOnProductsPage(); //verify on products page
        await productsPage.addProductToCart(products.backpack); //add backpack to cart
        let itemCount = await productsPage.getCartItemCount();
        expect(itemCount).toBe(1); //verify cart item count is 1
        await productsPage.removeProductFromCart(products.backpack); //remove backpack from cart
        itemCount = await productsPage.getCartItemCount();
        expect(itemCount).toBe(0); //verify cart is empty
    });

    test('TC002: Remove bike light from the cart', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.verifyOnProductsPage(); //verify on products page
        await productsPage.addProductToCart(products.bikeLight); //add bike light to cart
        let itemCount = await productsPage.getCartItemCount();
        expect(itemCount).toBe(1); //verify cart item count is 1
        await productsPage.removeProductFromCart(products.bikeLight); //remove bike light from cart
        itemCount = await productsPage.getCartItemCount();
        expect(itemCount).toBe(0); //verify cart is empty
    });
    
    test('TC003: Remove bolt t-shirt from the cart', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.verifyOnProductsPage(); //verify on products page
        await productsPage.addProductToCart(products.boltShirt); //add bolt t-shirt to cart
        let itemCount = await productsPage.getCartItemCount();
        expect(itemCount).toBe(1); //verify cart item count is 1
        await productsPage.removeProductFromCart(products.boltShirt); //remove bolt t-shirt from cart
        itemCount = await productsPage.getCartItemCount();
        expect(itemCount).toBe(0); //verify cart is empty
    });

    test('TC004: Remove fleece jacket from the cart', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.verifyOnProductsPage(); //verify on products page
        await productsPage.addProductToCart(products.fleeceJacket); //add fleece jacket to cart
        let itemCount = await productsPage.getCartItemCount();
        expect(itemCount).toBe(1); //verify cart item count is 1
        await productsPage.removeProductFromCart(products.fleeceJacket); //remove fleece jacket from cart
        itemCount = await productsPage.getCartItemCount();
        expect(itemCount).toBe(0); //verify cart is empty
    });

    test('TC005: Remove multiple products from the cart', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.verifyOnProductsPage(); //verify on products page
        const productKeys = Object.keys(products) as (keyof typeof products)[];
        // Add all products to the cart
        for (const key of productKeys) {
            await productsPage.addProductToCart(products[key]);
        }
        let itemCount = await productsPage.getCartItemCount();
        expect(itemCount).toBe(productKeys.length); //verify all products added
        // Remove all products from the cart
        for (const key of productKeys) {
            await productsPage.removeProductFromCart(products[key]);
        }
        itemCount = await productsPage.getCartItemCount();
        expect(itemCount).toBe(0); //verify cart is empty
    });

    test('TC006: Remove button has correct label', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.verifyOnProductsPage(); //verify on products page
        await productsPage.addProductToCart(products.backpack); //add backpack to cart
        const removeButton = productsPage.getProductCard(products.backpack).locator('button:has-text("Remove")');
        await expect(removeButton).toHaveText('Remove'); //verify button label
    });

    test('TC007: Remove button changes to Add to Cart after removal', async ({ page }) => {
        const productsPage = new ProductsPage(page);
        await productsPage.verifyOnProductsPage(); //verify on products page
        await productsPage.addProductToCart(products.bikeLight); //add bike light to cart
        let removeButton = productsPage.getProductCard(products.bikeLight).locator('button:has-text("Remove")');
        await expect(removeButton).toHaveText('Remove'); //verify button label is "Remove"
        await productsPage.removeProductFromCart(products.bikeLight); //remove bike light from cart
        const addToCartButton = productsPage.getProductCard(products.bikeLight).locator('button:has-text("Add to cart")');
        await expect(addToCartButton).toHaveText('Add to cart'); //verify button label changed to "Add to cart"
    });
});