import { test, expect } from './fixtures.js';

test.describe('Login', () => {
  test('berhasil login dengan akun standar', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('gagal login dengan kredensial salah', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'salah');

    await expect(loginPage.errorBanner).toContainText(
      'Username and password do not match'
    );
  });
});
