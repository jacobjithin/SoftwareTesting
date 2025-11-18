// import {test as setup, expect} from '@playwright/test';

// setup("Create auth customer 1",async({page,context})=>{

//     const email='customer@practicesoftwaretesting.com';
//     const password= 'welcome01';
//     const customer01AuthFile='.auth/customer01.json';

//   await page.goto('https://practicesoftwaretesting.com/auth/login');
//   await page.locator('[data-test="email"]').fill(email);
//   await page.locator('[data-test="password"]').fill(password);
//   await page.getByRole('button',{name:'Login'}).click();
//   await expect(page.locator('[data-test="nav-menu"]')).toContainText('Jane Doe');
//   await expect(page.locator('[data-test="page-title"]')).toContainText('My account');
//   await context.storageState({path:customer01AuthFile});
// })