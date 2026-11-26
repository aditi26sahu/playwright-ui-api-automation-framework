import { test, expect } from '../../fixtures/test';
import { users } from '../../data/users';

test.describe('Login', () => {
  test('should login with valid credentials', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('should show an error for invalid credentials', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.invalid.username, users.invalid.password);
    await loginPage.expectLoginError('Username and password do not match');
  });

  test('should show an error for a locked user', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.locked.username, users.locked.password);
    await loginPage.expectLoginError('locked out');
  });
});
