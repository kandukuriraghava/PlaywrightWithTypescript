import {test,expect} from '@playwright/test'

//page.getBytext()
test("Using getByText(), getByLabel(), getByPlaceHolder", async ({context,page}) =>{

    //page.getByTitle() - tags which have title attribute
    //page.getByTestId() - tags which have data-testid attribute
    
    test.setTimeout(45000);
    //Get By Alt Text
    //alt = App Download Logo
    await page.goto("https://www.zomato.com");
    await page.getByAltText("App Download Logo").nth(4).click();
    
    await page.getByAltText("App Download Logo").nth(5).click();

    await page.waitForTimeout(2_000)
    const allPages = await context.pages();
    const pageToKeep = allPages[0];
    for (const currentPage of allPages){
        if(pageToKeep===currentPage) continue;
        await page.waitForTimeout(1_000)
        await currentPage.close();
    }
    
    // Get By Test Id -  data-testid="signup-button"
    await page.goto("https://open.spotify.com");
    await page.getByTestId("signup-button").first().click();

    
    
    //Get By Place Holder
    //Placeholder = Search Amazon.in
    await page.goto("https://www.amazon.in/")
    const amazonSearchBox = page.getByPlaceholder("Search Amazon.in");
    await amazonSearchBox.fill("Mobiles");
    

    //<label>Wikipedia</label>
    await page.goto("https://wikipedia.org");
    const searchBox = page.getByLabel("Search Wikipedia")
    await searchBox.fill("Playwright");
    await page.waitForTimeout(1000);

    //text part of  >Search Wikipedia<
    // exact = false by default
    await page.goto("https://www.google.com");
    const gmail = page.getByText("Gmail");
    await gmail.click();
    await page.waitForTimeout(1000);

    // exact = true
    await page.goto("https://playwright.dev");
    const API = page.getByText("API",{exact:true});
    await API.click();
    await page.waitForTimeout(1000);

    await page.close();
})