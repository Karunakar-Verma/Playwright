const {test, expect}=require("@playwright/test")

test("Verify error messgae",async function({page}){
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").fill("Admin")
    await page.getByPlaceholder("Password").fill("admin12")

    await page.locator('button:has-text("Login")').click()

    const errorMsg = await page.locator(':text-is("Invalid credentials")').textContent()

    expect(errorMsg.includes("Invalid credentials")).toBeTruthy()


})