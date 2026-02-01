const {test,expect} = require('@playwright/test')


test("Verify application title", async function({page}){
    await page.goto("https://google.com")

    const url = await page.url()
    console.log("Here is the url:"+url);

    const title = await page.title()
    console.log("Here is the url:"+title);

    await expect(page).toHaveTitle("google")
})