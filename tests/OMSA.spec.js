const {test , expect} = require('@playwright/test');
 
test('Browser Context PlayWright Test', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
   
    await page.goto("https://secure.advisorweb.snist.dev.oldmutual.co.za/dashboard/sales-dashboard");
    await page.locator("#username").fill("Rahnjea");
    await page.locator("#password").fill("Password@01");
    await page.locator(".btn").click();
    await page.locator(".x-icon-menu").click();
    await page.locator(".cus-cursor1").first().click();
   
    const [newPage] = await Promise.all(
        [context.waitForEvent('page'),
        page.locator("[style*='border-bottom']").first().click()]
        );
 
    await page.close();
    await newPage.locator("#create-service-request").click();
 
    await newPage.locator("#form-select-0").selectOption("IDENTITY CARD");
    await newPage.locator("#form-text-1").fill("8706226945081");
    await newPage.locator("#search-btn").click();
 
    await newPage.locator("#continue-with-profile").click();
 
    await newPage.locator("[for*='radioAccept']").click();
    await newPage.locator(".check-status").click();
    await newPage.waitForLoadState('networkidle');
    await newPage.locator(".next-btn").click();
    const SR= await newPage.locator(".serial-no").innerText();
    console.log(SR)
    await newPage.locator("[value='paper_signature']").click();
    
 
    await newPage.pause();
 
});    