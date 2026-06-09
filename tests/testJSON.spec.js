import {test} from '@playwright/test';
//import jsonData from '../tests/testData2.json';
import jsonData from '../testData3.json';


//Simple way to read data from csv file and use it in test cases.

// test('Read JSON Data 1', async({page})=>{
// await page.goto('https://www.saucedemo.com/');
// await page.locator('[data-test="username"]').fill(jsonData[0].username);  
// await page.locator('[data-test="password"]').fill(jsonData[0].password);
// await page.waitForTimeout(3000);
// await page.close();
// })

//Another way to read data from json file and use it in test cases by using For loop.We are also using record.username to give unique name to each test case.

for(const record of jsonData)
{

test(`Read JSON Data: ${record.username}`, async({page})=>{
await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test="username"]').fill(record.username);  
await page.locator('[data-test="password"]').fill(record.password);
await page.waitForTimeout(3000);
await page.close();
})
}

//using For each loop to read data from csv file and use it in test cases. 

// data.forEach(record=>{

// test(`Read JSON Data: ${record.username}`, async({page})=>{
// await page.goto('https://www.saucedemo.com/');
// await page.locator('[data-test="username"]').fill(record.username);  
// await page.locator('[data-test="password"]').fill(record.password);
// await page.waitForTimeout(3000);
// await page.close();
// })

// })

