import {test,expect, type  Page} from '@playwright/test'

//Alert Messages
// 3 types
// 1. Alert pop up  - Alert message and ok button
// 2. Confirm Pop up - Alert messsage, ok and cancel button
// 3. Prompt pop up  - Alert message user input, okay and cancel button

//By default Playwright automatically
//1. Alert pop up  - closed 
//2. Confirm Pop up - cancel button
//3. Prompt pop up - cancel button

//Handling - Two Approaches

// 1. page.on("dialog")  - event listener
// 2. page.waitForEvent("dialog") - promise based function
// async function answerPrompt(page:Page,promptMessage:string){
//     page.on('dialog', async (popup) => {
//         console.log(`Console Pop Up message: ${popup.message()}`)
//         console.log(`Console Pop Type: ${popup.type()}`)
//         await page.waitForTimeout(3_000);
//         if(popup.type()==='prompt'){
//             popup.accept(promptMessage);
//         }
//         else{
//             popup.accept();
//         }
         
//         await page.waitForTimeout(3_000);
//     })
// }

const answerPrompt = async (page:Page,promptMessage:string) =>{
    page.on('dialog',async (popup) => {
        console.log(`Console Pop Up message: ${popup.message()}`)
        const popupType = popup.type();
        console.log(`Console Pop Type: ${popupType}`)
        await page.waitForTimeout(3_000); 
        if(popupType === 'prompt'){
            await popup.accept(promptMessage)
        }
        else{
            await popup.accept();            
        }
        await page.waitForTimeout(3_000); 
    })
}
test("Javascript Popups", async ({page}) =>{
    test.setTimeout(45000);
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    // page.on('dialog',  async (popup) =>{
    //     console.log(`Console Pop Up message: ${popup.message()}`)
    //     console.log(`Console Pop Type: ${popup.type()}`)
    //     await page.waitForTimeout(3_000);
    //     if(popup.type()==='prompt'){
    //         popup.accept('Hello');
    //     }
    //     else{
    //         popup.accept();
    //     }
         
    //     await page.waitForTimeout(3_000);
    // })
    answerPrompt(page,"Hello")
    await page.getByText('Click for JS Alert').click();
    await page.waitForTimeout(5_000);

    await page.getByText('Click for JS Confirm').click();
    await page.waitForTimeout(5_000);

    await page.getByText('Click for JS Prompt').click();
    await page.waitForTimeout(5_000);
})

test("Javascript Popups2 using wait for event", async ({page}) =>{
    test.setTimeout(45000);
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    
    page.getByText('Click for JS Alert').click();
    const dialogBox1 = await page.waitForEvent('dialog');
    console.log(`Dialogue ${dialogBox1.type()}  ${dialogBox1.message()}`)
    dialogBox1.accept();
    await page.waitForTimeout(5_000);

    page.getByText('Click for JS Confirm').click();
    const dialogBox2 = await page.waitForEvent('dialog');
    console.log(`Dialogue ${dialogBox2.type()}  ${dialogBox2.message()}`)
    dialogBox2.accept();

    await page.waitForTimeout(5_000);

    page.getByText('Click for JS Prompt').click();
    const dialogBox3 = await page.waitForEvent('dialog');
    console.log(`Dialogue ${dialogBox3.type()}  ${dialogBox3.message()}`)
    dialogBox3.accept('Hello');

    await page.waitForTimeout(5_000);
})



