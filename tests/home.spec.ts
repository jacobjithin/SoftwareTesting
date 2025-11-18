import {test, expect} from "@playwright/test"
import { link } from "fs";

test.describe("Home Page No Auth",()=>{
test.beforeEach(async ({page})=>{
    await page.goto('https://practicesoftwaretesting.com/');

})
test("Check Sign In",async({page})=>{
    //Validate Sign in Text
    await expect(page.getByRole('link',{name:'Sign in'})).toHaveText('Sign in');
})
test("Validate Page Title",async({page})=>{
    await expect(page).toHaveTitle('Practice Software Testing - Toolshop - v5.0');
})
test("Validate Total Product Count",async({page})=>{
    const prodContainer= await page.locator('.col-md-9');
    await expect(prodContainer.getByRole('link')).toHaveCount(9);
})

test("Validate Thor Hammer",async({page})=>{
    await expect(page.getByAltText("Thor Hammer")).toBeVisible();
})
})


test.describe('Home Page customer 01 auth',()=>{
    test.use({storageState:".auth/customer01.json"})
    test.beforeEach(async ({page})=>{
    await page.goto('https://practicesoftwaretesting.com/');
    })
    test("Check Sign In",async({page})=>{
    //Validate Sign in Text
    await expect(page.getByRole('link',{name:'Sign in'})).not.toBeVisible();
})
})


