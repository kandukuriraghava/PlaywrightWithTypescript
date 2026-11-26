import { test, expect } from "@playwright/test"
import { LoginPage } from "../pages/LoginPage"
import loginData from "../test-data/login_data_new.json"
import loginData_old from "../test-data/login_data.json"
import { readCSV } from "../utils/csvReader"
import { LogIndata, readExcel } from "../utils/excelReader"

const loginDataFromCSV = readCSV('./test-data/loginData.csv')
const loginDataFromXLSX:LogIndata[] = readExcel('./test-data/Logindata_Excel.xlsx','Sheet1')

test.describe("Login Tests",  async () =>{
    for(const currentLogInDataSet of loginDataFromXLSX){
        test(`LoginTest for ${currentLogInDataSet.username}`, async ({page}) =>{

            test.skip(currentLogInDataSet.run !== 'true', 'current user run is not true')
            const loginPage:LoginPage = new LoginPage(page)                
            await test.step("Perform Login",async ()=>{
                await loginPage.navigateToURL('https://www.saucedemo.com/');
                await loginPage.login(currentLogInDataSet.username,currentLogInDataSet.password)
            })
            await test.step("Verify Login",async ()=>{
                if(currentLogInDataSet.expected === 'success'){
                    await expect(page).toHaveURL(/inventory/)
                }
                else if(currentLogInDataSet.expected === 'fail'){
                    await expect(loginPage.errorMessage).toBeVisible();
                }
            })

        });

    }
})

loginDataFromCSV.forEach((user:any,index:number) =>{
    test(`log in test using csv  ${user.username}: index ${index}`, async ({page}) =>{
        if(!(user.run=='true')) return;
        const loginPage: LoginPage = new LoginPage(page)
        await loginPage.navigateToURL('https://www.saucedemo.com/')
        await loginPage.login(user.username, user.password);
        if (user.expected === `success`) {
            await expect(page).toHaveURL(/inventory/)
        }
        else if (user.expected == `fail`) {
            await expect(loginPage.errorMessage).toBeVisible();
        }
    })
})

loginData.forEach((user, index) => {
    if (!user.run) return;
    test(`Verify Login Data Driven Testing: ${user.username}  : ${index}`, async ({ page }) => {
        const loginPage: LoginPage = new LoginPage(page)
        await loginPage.navigateToURL('https://www.saucedemo.com/')
        await loginPage.login(user.username, user.password);
        if (user.expected === `success`) {
            await expect(page).toHaveURL(/inventory/)
        }
        else if (user.expected == `fail`) {
            await expect(loginPage.errorMessage).toBeVisible();
        }
    })
})

test("verify Login", async ({ page }) => {
    for (let i = 0; i < loginData.length; i++) {
        const currentLoginData = loginData[i];
        if (currentLoginData.run) {
            const loginPage = new LoginPage(page);
            await loginPage.navigateToURL('https://www.saucedemo.com/')
            await loginPage.login(currentLoginData.username, currentLoginData.password);
            if (currentLoginData.expected.includes(`success`)) {
                await expect(page).toHaveURL(/inventory/)
            }
            else if (currentLoginData.expected.includes(`fail`)) {
                await expect(loginPage.errorMessage).toBeVisible();
            }
        }
    }
})


test("Verify Login Test", async ({ page }) => {

    const loginPage: LoginPage = new LoginPage(page)
    await loginPage.navigateToURL('https://www.saucedemo.com/')
    // await loginPage.login('standard_user','secret_sauce')
    await loginPage.login(
        loginData_old.validUser.username,
        loginData_old.validUser.password);

    await expect(page).toHaveURL(/inventory/)
})
test("Verify Invalid Login Test", async ({ page }) => {
    const loginPage: LoginPage = new LoginPage(page)
    await loginPage.navigateToURL('https://www.saucedemo.com/')
    // await loginPage.login('standard_user','secret_sauce')
    await loginPage.login(
        loginData_old.inValidUser.username,
        loginData_old.inValidUser.password);

    await expect(loginPage.errorMessage).toBeVisible();
})