import { Page,Locator, expect } from "@playwright/test";

export class LoginPage{
    readonly page:Page;
    readonly userName:Locator;
    readonly password:Locator;
    readonly signInButton:Locator;
    readonly errorMessage:Locator;
    constructor(page:Page){
        this.page = page;
        this.userName = page.locator(`#user-name`);
        this.password = page.locator(`#password`);
        this.signInButton = page.locator(`#login-button`);
        this.errorMessage = page.locator(`[data-test='error']`)
    }
    async login(user:string,pass:string){
       await this.userName.fill(user) 
       await this.password.fill(pass)
       await this.signInButton.click()
    }
    async navigateToURL(url:string){
        await this.page.goto(url)
    }
}