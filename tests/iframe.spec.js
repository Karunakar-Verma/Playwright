const {test,expect} = require('@playwright/test')

test("Testing iframe", async ({page})=>{
    await page.goto("https://demoqa.com/frames")

    const frame = await page.frameLocator("#frame2")

    await frame.getByText("This is a sample page")

    await expect(page).toBeTruthy();
})