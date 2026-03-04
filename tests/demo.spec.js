const { test, expect } = require('@playwright/test');
const { getExcelData } = require('../utils/excelReader');

const loginData = getExcelData('testData1/logindata.xlsx', 'Sheet1');
const checkoutData = getExcelData('testData1/logindata.xlsx', 'Sheet2');

const { LoginPage } = require('../Pages/login');
const { ProductsPage } = require('../Pages/productpage');
const { CartPage } = require('../Pages/addtocart');
const { CheckoutPage } = require('../Pages/checkout');

//  Choose which TC you want from each sheet
const loginTC = "TC01";
const checkoutTC = "TC02";

test(`Login ${loginTC} with Checkout ${checkoutTC}`, async ({ page }) => {

  const loginUser = loginData.find(d => d['Testcase ID'] === loginTC);
  const checkoutUser = checkoutData.find(d => d['Testcase ID'] === checkoutTC);

  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await login.goto();
  await login.login(loginUser.username, loginUser.password);

  if (loginUser.username === "locked_out_user") {
    await expect(login.errorMsg).toContainText(/locked out/i);
    return;
  }

  await products.addBackpack();
  await products.goToCart();
  await cart.checkout();

  await checkout.enterDetails(
    checkoutUser.firstName,
    checkoutUser.lastName,
    checkoutUser.zip.toString()

  );

  await checkout.finishOrder();

  await expect(checkout.confirmation).toContainText(/thank you/i);
});

