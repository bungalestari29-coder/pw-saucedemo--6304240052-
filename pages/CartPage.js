export class CartPage {
  constructor(page) {
    this.page = page;
    this.checkoutButton = page.getByTestId('checkout');
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
