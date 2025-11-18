import { test, expect } from '@playwright/test';
import { loginPage } from '../Page Object/loginpage';
import { registerUser } from '../library/data';

// test ('Login',async({page})=>{
//     const login = new loginPage(page);
//     await login.NavigateToURL();
//     await login.Login();
// })


test('Login with New Created User', async ({ page }) => {
const email = `ab${Date.now()}@test.com`;
const password ='T35tinG!';
const url=process.env.URL!;
console.log(url)
await registerUser(email,password);
const login = new loginPage(page);
await login.NavigateToURL(url);
await login.Login(email,password);
await expect(page.locator('[data-test="nav-menu"]')).toContainText('TestJ TestJ');
await expect(page.locator('[data-test="page-title"]')).toContainText('My account');
});

// test('test', async ({ page }) => {
//   await page.goto('https://practicesoftwaretesting.com/auth/register');
//   await page.locator('[data-test="first-name"]').click();
//   await page.locator('[data-test="first-name"]').fill('test');
//   await page.locator('[data-test="last-name"]').fill('test');
//   await page.locator('[data-test="dob"]').fill('2000-01-01');
//   await page.locator('[data-test="street"]').fill('123 Main');
//   await page.locator('[data-test="postal_code"]').fill('12345');
//   await page.locator('[data-test="city"]').fill('Maine');
//   await page.locator('[data-test="state"]').fill('Maine');
//   await page.locator('[data-test="country"]').selectOption('US');
//   await page.locator('[data-test="phone"]').fill('1111112323');
//   await page.locator('[data-test="email"]').fill('abx@ab.com');
//   await page.locator('[data-test="password"]').fill('T35tinG!');
//   await page.locator('[data-test="register-submit"]').click();
// });

// test('Login', async ({ page }) => {
//   await page.goto('https://practicesoftwaretesting.com/');
//   await page.locator('[data-test="nav-sign-in"]').click();
//   await page.locator('[data-test="email"]').fill('customer@practicesoftwaretesting.com');
//   await page.locator('[data-test="password"]').fill('welcome01');
//   await page.getByRole('button',{name:'Login'}).click();
//   await expect(page.locator('[data-test="nav-menu"]')).toContainText('Jane Doe');
//   await expect(page.locator('[data-test="page-title"]')).toContainText('My account');
// });