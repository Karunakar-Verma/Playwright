const {test,expect} = require('@playwright/test')

test("Test file upload", async function({page}){

    await page.goto("https://uploadnow.io/en")
    
    
    const fileInput = page.locator('input[type="file"]');

await fileInput.setInputFiles(
  'C:/Users/Karunakar Verma/OneDrive/Desktop/DA_resume/Karunakar_Verma_Resume.pdf'
);

    await expect(page.getByText('Ready to send')).toBeVisible();
    

    
})