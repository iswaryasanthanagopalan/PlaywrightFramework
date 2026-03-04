exports.ProductsPage = class ProductsPage {
  constructor(page) {
    this.page = page;
    this.addBackpackBtn = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.pageTitle = page.locator('.title');
  }

  async addBackpack() {
    await this.addBackpackBtn.click();
  }

  async addProduct(productName) {
    await this.page
      .locator(`button[data-test="add-to-cart-${productName}"]`)
      .click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }
};