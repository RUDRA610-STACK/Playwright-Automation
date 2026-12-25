import {test, expect} from "@playwright/test"
class LoginPage
{
    constructor(page)
    {
        this.page=page
        this.username="//input[@name='username']"
        this.password="//input[@name='password']"
        this.login_btn="//input[@type='submit']"
    }
    async loginToApplication(username, password){
        await this.page.fill(this.username, username)
        await this.page.fill(this.password, password)
        await this.page.click(this.login_btn)
    }
}
module.exports=LoginPage