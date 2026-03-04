exports.CartPage = class CartPage {
  constructor(page) {
    this.page = page;
    this.checkoutBtn = page.locator('[data-test="checkout"]');
    this.cartItem = page.locator('.cart_item');
  }

  async verifyItemInCart() {
    await this.cartItem.first().waitFor();
  }

  async checkout() {
    await this.checkoutBtn.click();
  }
};