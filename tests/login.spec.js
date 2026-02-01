const { test, expect } = require("@playwright/test")

test("Valid login", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").fill("Admin")

    await page.locator("input[name$='password']").fill("admin123")

    await page.locator("button[type='submit']").click()

    // await page.waitForTimeout(6000)

    await expect(page).toHaveURL(/dashboard/)

    await page.locator('.oxd-userdropdown-img').click()

    await page.getByText("Logout").click();

    

    await expect(page).toHaveURL(/login/)

    
})

