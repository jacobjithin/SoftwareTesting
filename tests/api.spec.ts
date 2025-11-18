import {test,expect} from'@playwright/test'

// test('Get Brands', async({request})=>{

// const apiUrl="https://api.practicesoftwaretesting.com"   ;
// const getResponse = await request.get(apiUrl +'/brands');
// expect (getResponse.status()).toBe(200);
// const getBody = await getResponse.json();
// console.log(getBody);
// })

// test('Get Products', async({request})=>{

// const apiUrl="https://api.practicesoftwaretesting.com"   ;
// const getResponse = await request.get(apiUrl +'/products');
// expect (getResponse.status()).toBe(200);
// const getBody = await getResponse.json();
// //expect(getBody.length).toBe(9);
// expect(getBody.total).toBe(53);
// })

// test('Post Products', async({request})=>{

// const apiUrl="https://api.practicesoftwaretesting.com"   ;
// const postResponse = await request.post(apiUrl +'/users/login',{
//     data:
//     {email:'customer@practicesoftwaretesting.com',
//      password:'welcome01'}
//     });
// expect (postResponse.status()).toBe(200);
// const body = await postResponse.json();
// expect (body.access_token).toBeTruthy();

// console.log(body);

// })


test('Get Thor', async({request})=>{

const apiUrl= process.env.API_URL;//"https://api.practicesoftwaretesting.com"   ;
const postResponse = await request.get(apiUrl +'/products/search?q=thor%20')
expect (postResponse.status()).toBe(200);
const body = await postResponse.json();
//expect (body.access_token).toBeTruthy();
const prodId = body.data[0].id;

const getResponse= await request.get(apiUrl +'/products/'+prodId);
expect (getResponse.status()).toBe(200);
const prodBody= await getResponse.json();
console.log(prodBody);
expect(prodBody.name).toBe('Thor Hammer');
expect(prodBody.product_image.by_name).toBe('ANIRUDH');
expect(prodBody.product_image.title).toBe('Hammer');
})
