import {test,expect} from '@playwright/test'

test("Select Box", async ({page}) => {

    await page.goto("https://amazon.com/")
    const selectBox = page.getByTitle('Search in')
    //Index, value, label
    await selectBox.selectOption({index:5})
    await page.waitForTimeout(2_000)
    console.log(await selectBox.inputValue());
    await selectBox.selectOption({label:"Luggage"})
    await page.waitForTimeout(2_000) 
    console.log(await selectBox.inputValue());   
    await selectBox.selectOption("Baby")
     await page.waitForTimeout(2_000)    
     console.log(await selectBox.inputValue());

     //Hover Accounts & List
     await page.locator('#nav-link-accountList').hover();
      await page.waitForTimeout(5_000) 
     //right click
     await page.locator('#nav-cart').click({button:'right'})
     await page.waitForTimeout(5_000)   

     const footer = page.locator('#navFooter');
     await footer.scrollIntoViewIfNeeded();
     await page.waitForTimeout(2_000) 
     //double click
     const orders = page.locator('#nav-orders')
     await  orders.scrollIntoViewIfNeeded();
     await orders.dblclick();
     await page.waitForTimeout(5_000) 
     
})