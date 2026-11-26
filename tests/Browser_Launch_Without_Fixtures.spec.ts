import {test,expect,chromium,firefox,webkit} from '@playwright/test'

test("Browser launch", async ()=>{
        
        
    
        const chromeBrowser = await chromium.launch();
        const chromeContext = await chromeBrowser.newContext();
        const chromePage = await chromeContext.newPage();
        await chromePage.goto('https://www.google.com')
        await expect(chromePage).toHaveTitle("Google");
        const gmail = chromePage.getByText('Gmail')   
        await gmail.click();     
        await chromePage.waitForTimeout(5000)
        await chromePage.close();
        await chromeContext.close();
        await chromeBrowser.close();

        
        const persistantContent = chromium.launchPersistentContext("");
        const perPage = (await persistantContent).pages()[0];

        const webkitBrowser = await webkit.launch();
        const webkitContext = await webkitBrowser.newContext();
        const webkitPage = await webkitContext.newPage();
        await webkitPage.goto('https://www.google.com')
        await expect(webkitPage).toHaveTitle("Google");
        const gmail1 = webkitPage.getByText('Gmail')   
        await gmail1.click();     
        await webkitPage.waitForTimeout(5000)
        await webkitPage.close();
        await webkitContext.close();
        await webkitBrowser.close();

        
})

