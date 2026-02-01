const {test,expect} = require('@playwright/test')


test("Dropdown test", async function({page}){
    await page.goto("https://freelance-learn-automation.vercel.app/signup")

    await page.locator("#state").selectOption({label:"Goa"})
    await page.waitForTimeout(5000)
    await page.locator("#state").selectOption({value:"Jharkhand"})
    await page.waitForTimeout(5000);


    //running a loop to find all elements of a dropdown

    let ele = await page.$("#state")
    let allEle = await page.$$("option")

    for(let i = 0; i<allEle.length; i++){
        let elements = allEle[i];
        let store = await elements.textContent();
        console.log("Here values from dropdown:", store);
    }

})

