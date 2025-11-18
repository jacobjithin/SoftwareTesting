import { Page, Locator} from "@playwright/test"

export class loginPage{
    readonly page:Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    
    constructor(page:Page)
    {
        this.page =page;
        this.username= page.locator('[data-test="email"]')
        this.password = page.locator('[data-test="password"]');
        this.loginButton=page.getByRole('button',{name:'Login'});
    }
    
    async NavigateToURL(url:string)
    {
        await this.page.goto(url+'/auth/login')
    }
    async Login(email:string, password:string)
    {
    await this.username.fill(email);
    await this.password.fill(password);
    await this.loginButton.click();
    }

}


