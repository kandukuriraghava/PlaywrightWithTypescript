import {test,expect} from '@playwright/test'
import fs from 'fs'

test('verify file downlaod', async ({page}) =>{
    await page.goto('https://letcode.in/file')

    page.on('download', async (fileDownlaod) =>{
        let fileName = fileDownlaod.suggestedFilename();
        await fileDownlaod.saveAs('files/'+fileName)
        expect(fs.existsSync('files/'+fileName)).toBeTruthy();
    })
    await page.locator('#xls').click()
    await page.waitForTimeout(5000)
})

test('verify file downlaod2', async ({page}) =>{
    await page.goto('https://letcode.in/file')  
    page.locator("#xls").click();  
    const downloadEvent = await page.waitForEvent("download");
    const filePath = `files/${downloadEvent.suggestedFilename()}`;
    await downloadEvent.saveAs(filePath);
    expect(fs.existsSync(filePath)).toBe(true);
})