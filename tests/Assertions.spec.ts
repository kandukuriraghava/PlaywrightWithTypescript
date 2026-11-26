import {test,expect} from '@playwright/test'
test('Assertions', async ({page}) =>{

    await page.goto("https://www.google.com/")

    //Retrying Assertion
    await expect(page).toHaveTitle('Google')
    console.log(`Retrying Assertion completed`)

    //Non retrying assertions
    const pageTitle = await page.title();
    expect(pageTitle).toBe("Google");
    console.log(`Non Retrying Assertion completed`)

    //Negative Assertion - both retrying and non retrying as well
    await expect(page).not.toHaveTitle("Hello Google");
    console.log(`Non Retrying Assertion completed`)

    //Soft Assertions - both retrying and non retrying as well
    expect.soft(pageTitle).toBe("Hello Google");
    console.log(`Non Retrying Assertion completed`) //this will execute even assertion failed

    //Hard Assertions
    expect(pageTitle).toBe("Hello Google");
    console.log(`Non Retrying Assertion completed`) //this will not execute if assertion failed
})