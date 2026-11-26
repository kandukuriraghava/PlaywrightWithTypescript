import { expect, Expect,Locator,test } from "@playwright/test";

test("Login Test", async ({page})=>{
    await page.goto("https://www.saucedemo.com");

    const username:Locator = page.locator(`#user-name`);
    const password:Locator = page.locator(`#password`);
    const signinButton:Locator = page.locator(`#login-button`);

    await username.fill("standard_user")
    await password.fill("secret_sauce")
    await signinButton.click();
    
    await expect(page).toHaveURL(/inventory/)

})