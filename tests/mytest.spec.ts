import {test,expect} from '@playwright/test';

// test('This is my first test', async ({ page })=>{
//     await page.goto("https://www.google.com")

//     const searchBox = await page.locator("textarea[name='q']")
//     console.log({
//         count: await searchBox.count(),
//         visible: await searchBox.isVisible(),
//         editable: await searchBox.isEditable(),
//         enabled: await searchBox.isEnabled()
//     })
//     await page.locator("textarea[name='q']").fill("Playwright")
//     await page.keyboard.press(`Enter`)
//     const results = await page.locator("h3").count();
//     expect(results).toBeGreaterThan(0);
// });
