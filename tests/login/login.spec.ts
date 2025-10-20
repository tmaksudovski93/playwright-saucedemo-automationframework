import { test } from '@playwright/test';
test.use({ headless: false });
import { LoginPage } from '../../pages/LoginPage';
import rawloginData from '../../test-data/loginData.json' assert { type: 'json' };

interface UserData {
    username: string;
    password: string;
}

interface LoginData {
    validUser: UserData;
    invalidUser: UserData;
    nullUsername: UserData;
    nullPassword: UserData;
    nullCredentials: UserData;
    lockedOutUser: UserData;
}

const loginData: LoginData = rawloginData;

test.describe('Login Tests', () => {
    test('TC001: User can log in with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(loginData.validUser.username, loginData.validUser.password);
        await loginPage.verifyLoginSuccess();
        await loginPage.logout();
        await loginPage.verifyLogout();
    });

    test('TC002: User cannot log in with invalid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(loginData.invalidUser.username, loginData.invalidUser.password);
        await loginPage.verifyLoginFailure();
    });

    test('TC003: User cannot log in with empty username', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(loginData.nullUsername.username, loginData.nullUsername.password);
        await loginPage.verifyLoginFailure();
    });

    test('TC004: User cannot log in with empty password', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(loginData.nullPassword.username, loginData.nullPassword.password);
        await loginPage.verifyLoginFailure();
    });

    test('TC005: User cannot log in with both fields empty', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(loginData.nullCredentials.username, loginData.nullCredentials.password);
        await loginPage.verifyLoginFailure();
    });

    test('TC006: User can log out successfully', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(loginData.validUser.username, loginData.validUser.password);
        await loginPage.verifyLoginSuccess();
        await loginPage.logout();
        await loginPage.verifyLogout();
    });

    test('TC007: Locked out user cannot log in', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.login(loginData.lockedOutUser.username, loginData.lockedOutUser.password);
        await loginPage.verifyUserLockedOut();
    });

    test('TC008: User can log in using Enter key', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigate();
        await loginPage.loginWithEnterKey(loginData.validUser.username, loginData.validUser.password);
        await loginPage.verifyLoginSuccess();
        await loginPage.logout();
        await loginPage.verifyLogout();
    });
});