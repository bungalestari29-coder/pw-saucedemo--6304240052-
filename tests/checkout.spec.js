import { test, expect } from './fixtures.js';

test.describe('Belanja & checkout', () => {
  test('menambah barang ke keranjang dan menyelesaikan pesanan', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await inventoryPage.addItemBySlug('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillInformation('Bunga', 'Lestari', '28711');
    await checkoutPage.finishOrder();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });
});
