import { test, expect } from '../../fixtures/test';
import { users } from '../../data/users';

test.describe('Shopping cart', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('should add a product to the cart', async ({ inventoryPage, page }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    await inventoryPage.openCart();
    await page.getByText('Sauce Labs Backpack', { exact: true }).waitFor();
  });

  test('should remove a product from the cart', async ({ inventoryPage, page }) => {
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.removeProductFromCart('Sauce Labs Backpack');
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });

  test('should sort products by price low to high', async ({ inventoryPage, page }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await page.locator('.inventory_item_price').allTextContents();
    const numericPrices = prices.map(price => Number(price.replace('$', '')));
    expect(numericPrices).toEqual([...numericPrices].sort((a, b) => a - b));
  });
});
