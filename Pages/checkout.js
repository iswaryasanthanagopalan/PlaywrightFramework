exports.CheckoutPage = class CheckoutPage {
  constructor(page) {
    this.page = page;

    // Step 1
    this.firstName = page.locator('[data-test="firstName"]');
    this.lastName = page.locator('[data-test="lastName"]');
    this.postalCode = page.locator('[data-test="postalCode"]');
    this.continueBtn = page.locator('[data-test="continue"]');

    // Overview
    this.paymentInfo = page.locator('[data-test="payment-info-value"]');
    this.shippingInfo = page.locator('[data-test="shipping-info-value"]');
    this.itemTotal = page.locator('.summary_subtotal_label');
    this.tax = page.locator('.summary_tax_label');
    this.total = page.locator('.summary_total_label');

    this.finishBtn = page.locator('[data-test="finish"]');
    this.confirmation = page.locator('.complete-header');
  }

  async enterDetails(fn, ln, zip) {
    await this.firstName.fill(String(fn));
    await this.lastName.fill(String(ln));
    await this.postalCode.fill(String(zip));
    await this.continueBtn.click();
  }
  async finishOrder() {
  await this.finishBtn.waitFor({ state: 'visible', timeout: 20000 });
    await this.finishBtn.click({ timeout: 15000 }); // click safely
}
  async validateTotalPrice() {
    const itemTotal = parseFloat(
      (await this.itemTotal.textContent()).replace("Item total: $", "")
    );
    const tax = parseFloat(
      (await this.tax.textContent()).replace("Tax: $", "")
    );
    const total = parseFloat(
      (await this.total.textContent()).replace("Total: $", "")
    );

    return itemTotal + tax === total;
  }
};