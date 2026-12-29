exports.DemoHomePage=
class DemoHomePage{
    constructor(page){
        this.page=page;
        this.elements="//*[text()='Elements']";
    }
    async gotoHomepage(){
        await this.page.goto("https://demoqa.com/")
    }
    async clickElements(){
        await this.page.locator(this.elements).click()
        //await this.page.click(this.elements)
    }
}