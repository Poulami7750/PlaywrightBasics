const { test, expect } = require('@playwright/test');
const exp = require('constants');
 
test('@Web Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "anshika@gmail.com";
   const productName = 'zara coat 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").type("Iamking@000");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   //console.log(titles); 

   const count = await products.count();
   for(let i=0; i<count; ++i)
   {
      if(products.nth(i).locator("b").textContent() === productName);
      {
         await products.nth(i).locator("text= Add To Cart").click();
         break;
      }
   }
   await page.locator("[routerlink*='cart']").click();
   await page.locator("div li").first().waitFor();
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect (bool).toBeTruthy();

   await page.locator("[type*='button']").last().click();
   await page.locator("[placeholder='Select Country']").pressSequentially("ind");
   const dropDown = page.locator(".ta-results");
   await dropDown.waitFor();
   const optionsCount = await dropDown.locator("button").count();
   for(let i=0;i<optionsCount;++i)
   {
     const text = await dropDown.locator("button").nth(i).textContent();
      if(text===" India")
      {
         dropDown.locator("button").nth(i).click();
         break;
      }
   }
   expect(page.locator("[style*='color: lightgray; font-weight: 600;']").first()).toHaveText(email);
   await page.locator("a").last().click();

   await expect (page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator("label.ng-star-inserted").textContent();
   console.log(orderId);
   // | 66fc2f90ae2afd4c0b8ba9f3 | 
   await page.locator("[routerlink*='/dashboard/myorders']").first().click();
   await page.locator("tbody").waitFor();
   const rows = page.locator("tbody tr");
   
   for (let i = 0; i < await rows.count(); ++i)
   {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if(orderId.includes(rowOrderId))
      {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();

   //await page.pause();
});
