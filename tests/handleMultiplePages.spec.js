const {test,expect} = require('@playwright/test')


test("Handling multiple pages", async ({browser})=>{

    const context = await browser.newContext();

    const page = await context.newPage();

    await page.goto("https://freelance-learn-automation.vercel.app/login")

    const [newPage]= await Promise.all(
    [
        context.waitForEvent('page'),
        page.locator("div[class='container-child'] a:nth-child(4) svg path").click()
    ])

    //   await newPage.waitForLoadState('domcontentloaded');

    await newPage.getByLabel('Email address or phone number').fill("7985140972");
    
});


