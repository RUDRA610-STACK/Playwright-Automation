const { expect } = require("allure-playwright")
const testdata=JSON.parse(JSON.stringify(require("../tests/testdataPage.json")))
exports.ElementsPage=
class ElementsPage{
    constructor(page){
        this.page=page
        this.textbox="//*[text()='Text Box']"
        this.txtFullname="#userName"
        this.txtEmail="#userEmail"
        this.txtCurrentAddress="#currentAddress"
        this.txtPermanentAddress="#permanentAddress"
        this.txtBtnSubmit="#submit"
        this.validateName=page.locator("#name")
        this.validateEmail=page.locator("#email")
        this.validateCurrentAddress=page.locator("//p[@id='currentAddress']")
        this.validatepermanentAddress=page.locator("//p[@id='permanentAddress']")
    }
    async validatePageURL(){
        await expect(this.page).toHaveURL("https://demoqa.com/elements")
    }
    async clickTextbox(){
        await this.page.locator(this.textbox).click()
    }
    async submitDetailsInTextbox(name, email, currentAddress, permanentAddress){
        await this.page.locator(this.txtFullname).fill(name)
        await this.page.locator(this.txtEmail).fill(email)
        await this.page.locator(this.txtCurrentAddress).fill(currentAddress)
        await this.page.locator(this.txtPermanentAddress).fill(permanentAddress)
        await this.page.locator(this.txtBtnSubmit).click()
    }
    
    async validateDetailsEnteredInTextbox(){
        const name=testdata.name
        const email=testdata.email
        const currentAddress=testdata.currentAddress
        const permanentAddress=testdata.permanentAddress
        await expect(this.validateName).toContainText(name)
        await expect(this.validateEmail).toContainText(email)
        await expect(this.validateCurrentAddress).toContainText(currentAddress)
        await expect(this.validatepermanentAddress).toContainText(permanentAddress)

    }
}