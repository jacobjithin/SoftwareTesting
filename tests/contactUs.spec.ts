import { test, expect } from '@playwright/test';
import { loginPage } from '../Page Object/loginpage';
import fs from 'fs';

test('Contact US', async ({ page, request,context }) => {
const email = `ab${Date.now()}@test.com`;
const password ='T35tinG!';
const apiUrl=process.env.API_URL!;
const uiUrl=process.env.URL!;
const loginFile='.auth/login.json';
const postData =
{
  first_name: "Jit",
  last_name: "Jac",
  dob: "2000-01-01",
  phone: "1111112323",
  email: email,
  password: password,
  address: {
    street: "123 Main",
    city: "Maine",
    state: "Maine",
    country: "US",
    postal_code: "12345"
  }
}
const postResponse =await request.post(apiUrl+'/users/register',{data:postData})
expect(postResponse.status()).toBe(201);
const postResponseBody = await  postResponse.json();
console.log(postResponseBody);
console.log(postResponseBody.id);
const login = new loginPage(page);
await login.NavigateToURL(uiUrl);
await login.Login(email,password);

await expect(page.locator('[data-test="nav-menu"]')).toContainText('Jit Jac');
await expect(page.locator('[data-test="page-title"]')).toContainText('My account');
await context.storageState({path:loginFile});
const loginData = JSON.parse(fs.readFileSync(loginFile,"utf-8"))
const token = loginData.origins[0].localStorage[0].value;
console.log(token)
const msgMessage='Hey there.I need help in placing an order Hey there.I need help in placing an order';
const msgSubject='customer-service';
//const name = postData.first_name+ ' '+ postData.last_name;
const msgData=
{
    name:'Jit Jac',
    message: msgMessage,
    subject:msgSubject
}

const authorizationHeader=
{authorization:`Bearer${token}`}
const msgResponse= await request.post(apiUrl+'/messages',{data:msgData,headers:authorizationHeader})
expect(msgResponse.status()).toBe(200);
console.log(await msgResponse.json())

//await page.getByRole('link',{name:' Jit Jac '}).click();
console.log(await page.locator('a#menu.nav-link.dropdown-toggle').textContent());
await page.locator('a#menu.nav-link.dropdown-toggle').click();

//await page.getByRole('link',{name:msgData.name}).click();
//await page.getByText(/msgData.name/).click();
await page.getByRole('link',{name:'My Messages'}).click();
const headers = await page.locator('table thead th').allInnerTexts();
const msgIndex = headers.indexOf('Message');
const row = await page.locator('tr',{hasText:msgSubject});
await row.getByRole('link',{name:'Details'}).click();
const msgValue= await page.locator('div.card').first().innerText();
console.log(msgValue);
//expect(msgValue).toBe(msgMessage)

const getResponse = await request.get('https://api.practicesoftwaretesting.com/messages?page=1',{headers:authorizationHeader});
expect(getResponse.status()).toBe(200);
const getResponseBody= await getResponse.json();
const message= getResponseBody.data[0].message;
console.log(message);
});
