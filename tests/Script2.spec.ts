import {test,expect,Locator} from '@playwright/test'

test("Locators", async ({page})=>{
    await page.goto("https://www.zoho.com/mail/")
    await page.getByLabel('Personal Email').check();

    //fill() - to set the value in text box 
    //inputValue() to read the valueset
    const username = page.locator('#usernameid');
    await username.fill('kandukuriraghava');
    console.log(`Username Entered: `+await username.inputValue())

    const password = page.locator("[name='password']");
    await password.fill('Rudvik@1447#');
    console.log(`Password Entered: ${await password.inputValue()}`)

    //getAttribute() to read attribute of html tag
    const firstName = page.locator("#sfirstname");
    await page.locator('#sfirstname').fill('Kandukuri');
    console.log(`Firstname Id attribute is : ${await firstName.getAttribute('id')}`)

    await page.locator('#lastname').fill('Raghava');
    await page.locator('#rmobile').fill('8309308139');
    await page.locator('#tos').check();
    await page.locator('#tos').uncheck();

    //textContent()  - Gives all the text in tag if any child hidden tag it will get that as well
    //innerText() - Gives all the text in tag if any child hidden tag it will excluded
    //innerHTML() - including HTML tags
    console.log(`from textContent(): ${await page.locator(`[class='multi-sales-btn']`).textContent()}`)
    await page.waitForTimeout(5000);
})