import { expect, Expect,Locator,test } from "@playwright/test";

test("Login Test", async ({page})=>{
    await page.goto("https://www.saucedemo.com");

    const username = page.locator(`#user-name`);
    const password = page.locator(`#password`);
    const signinButton = page.locator(`#login-button`);

    await username.fill("standard_user")
    await password.fill("secret_sauce")
    await signinButton.click();
    
    await expect(page).toHaveURL(/inventory/)

})