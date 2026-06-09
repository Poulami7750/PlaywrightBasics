const {test, expect} = require('@playwright/test');
const {POManager} = require('../pageobjects/POManager');
//const dataset= JSON.parse(JSON.stringify(require("../PlaceOrderTestData.json")));
const {customtest} = require('../test-base');

/*for(const data of dataset)
{
    test(`Client App login for ${data.productName}`, async ({page})=>
    {
        const poManager = new POManager(page);   
        const products = page.locator(".card-body");
        const loginPage = poManager.getLoginPage();
        await loginPage.goTo();
        await loginPage.validLogin(data.username,data.password);
        const dashboardPage = poManager.getDashboardPage();
        //await page.waitForTimeout(5000);
        await dashboardPage.searchProductAddCart(data.productName);
        await dashboardPage.navigateToCart();

        const cartPage = poManager.getCartPage();
        await cartPage.VerifyProductIsDisplayed(data.productName);
        await cartPage.Checkout();

        const ordersReviewPage = poManager.getOrdersReviewPage();
        await ordersReviewPage.searchCountryAndSelect("ind","India");
        const orderId = await ordersReviewPage.SubmitAndGetOrderId();
        console.log(orderId);
        await dashboardPage.navigateToOrders();
        const ordersHistoryPage = poManager.getOrdersHistoryPage();
        await ordersHistoryPage.searchOrderAndSelect(orderId);
        expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();                
    });
}*/
customtest(`Client App login`, async ({page,testDataforOrder})=>
{
    const poManager = new POManager(page);   
    const products = page.locator(".card-body");
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataforOrder.username,testDataforOrder.password);
    const dashboardPage = poManager.getDashboardPage();
    //await page.waitForTimeout(5000);
    await dashboardPage.searchProductAddCart(testDataforOrder.productName);
    await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(testDataforOrder.productName);
    await cartPage.Checkout();        
        

});    

