import { request, expect } from "@playwright/test";



export async function registerUser(email: string , password: string)
{
const apiUrl=process.env.API_URL;
const createReqContext = await request.newContext();
const postData =
{
  first_name: "TestJ",
  last_name: "TestJ",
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
const postResponse =await createReqContext.post(apiUrl+'/users/register',{data:postData})
expect(postResponse.status()).toBe(201);

}

