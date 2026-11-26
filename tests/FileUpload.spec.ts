import {test,expect, type Page} from '@playwright/test'

const uploadFileListener = (page:Page,inputFiles:string) => {
    page.on('filechooser',async (fileUplaod) => {
        await page.waitForTimeout(5_000);
        await fileUplaod.setFiles(inputFiles);
        await page.waitForTimeout(5_000);
    })
}

test('File Upload Test',async ({page}) => {
    await page.goto('https://letcode.in/file')
    page.on('filechooser',async (file) => {
        await file.setFiles('files/Rudvik1.jpg');
    })
    await page.getByText('Choose a file…').click();
    await page.waitForTimeout(5_000);

})

test('File Upload Test2',async ({page}) => {
    await page.goto('https://letcode.in/file')
    page.getByText('Choose a file…').click();
    const fileUpload = await page.waitForEvent('filechooser')
    fileUpload.setFiles('files/Rudvik2.jpg')
    await page.waitForTimeout(5_000);

})