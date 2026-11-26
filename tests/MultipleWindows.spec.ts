import {expect,test} from '@playwright/test'

test ('multiple windows ', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/windows');

    const popupPromise = page.waitForEvent('popup');
    await page.getByText('Click Here').click();
    await popupPromise;
    // const newPage = await popupPromise;
    // await newPage.waitForLoadState();

    const totalPages = page.context().pages();
    const newPage =  totalPages[1];
    console.log(`Total Pages: ${totalPages.length}`)
    const newPageTotle = await newPage.title();
    console.log(`New Page Title: ${newPageTotle}`)
})