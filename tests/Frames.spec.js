const { test, expect } = require('@playwright/test');

test("Popup validations",async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("http:google.com");
    // await page.goBack();
    // await page.goForward();

   // await page.waitForLoadState('networkidle');
    
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    
    page.on('dialog',dialog => dialog.accept());
    await page.waitForSelector("sl-alert");
    await page.locator("#confirmbtn").click();
    await page.locator("#mousehover").hover();
    const framesPage = page.frameLocator("#courses-iframe");
    await framesPage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck = await framesPage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);

});

test("Screenshot validations",async({page})=>
{
    // const context = await browser.newContext();
    // const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.waitForLoadState('networkidle');
    
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#displayed-text").screenshot({path :'partialss.jpg'});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path: 'screenshot.png'});
    await expect(page.locator("#displayed-text")).toBeHidden();

});

test("Visual validations",async({page})=>
{
    // const context = await browser.newContext();
    // const page = await context.newPage();
    await page.goto("http:google.com");
    expect(await page.screenshot()).toMatchSnapshot('land.png');
});