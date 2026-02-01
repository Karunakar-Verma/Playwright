const {test,expect} = require('@playwright/test')

test("Handle alerts", async function({page}){

    await page.goto("https://testpages.herokuapp.com/pages/basics/alerts-javascript/")

    page.on('dialog', async (d)=>{
        expect(d.type()).toContain("alert")
        expect(d.message()).toContain("I am an alert box")
        await d.accept()
    })

    await page.locator('button:has-text("Show alert box")').click()

    

})