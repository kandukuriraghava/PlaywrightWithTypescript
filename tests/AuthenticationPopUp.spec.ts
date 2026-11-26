import {test,expect} from '@playwright/test'

test('Authentication Pop Up', async ({context,page}) => {
    await page.goto('https://admin:admin@the-internet.herokuapp.com/basic_auth')
    const element = page.locator('.example')
    await expect(element).toContainText('Congratulations!')
})

test('Authentication Pop Up2', async ({page}) => {
    const username:string = 'admin';
    const password:string = 'admin';
    const basicAuth = 'basic '+btoa(username+':'+password);
    await page.context().setExtraHTTPHeaders({ Authorization: basicAuth})
    await page.goto('https://the-internet.herokuapp.com/basic_auth')
    const element = page.locator('.example')
    await expect(element).toContainText('Congratulations!')
})
test('Authentication Pop Up3', async ({page}) => {
    await page.goto('https://the-internet.herokuapp.com/basic_auth')
    const element = page.locator('.example')
    await expect(element).toContainText('Congratulations!')
})