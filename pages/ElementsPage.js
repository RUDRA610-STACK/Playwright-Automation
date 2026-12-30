const { expect } = require("@playwright/test")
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
        this.checkbox="//span[text()='Check Box']"
        this.selectCheckbox="//*[@role='checkbox']"
        this.selectedCheckBox="//span[@class='text-success']"
        this.checkHome="//span[@aria-label='Select Home']"
        this.checkDesktop="//span[@aria-label='Select Desktop']"
        this.checkDocuments="//span[@aria-label='Select Documents']"
        this.checkOffice="//span[@aria-label='Select Office']"
        this.homeExtension="//span[@aria-label='Select Home']/preceding-sibling::span[@class='rc-tree-switcher rc-tree-switcher_close']"
        this.desktopExtension="//span[@aria-label='Select Desktop']/preceding-sibling::span[@class='rc-tree-switcher rc-tree-switcher_close']"
        this.documentsExtension="//span[@aria-label='Select Documents']/preceding-sibling::span[@class='rc-tree-switcher rc-tree-switcher_close']"
        this.radioBtn="//*[text()='Radio Button']/parent::a"
        this.radioBtnYes="#yesRadio"
        this.radioBtnImpressive="#impressiveRadio"
        this.radioBtntextYes="//label[@for='yesRadio']"
        this.radioBtntextImpressive="//label[@for='impressiveRadio']"
        this.radioBtnExpectedText="//span[@class='text-success']"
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
    
    async validateDetailsEnteredInTextbox(name, email, currentAddress, permanentAddress){
        // const name=testdata.name
        // const email=testdata.email
        // const currentAddress=testdata.currentAddress
        // const permanentAddress=testdata.permanentAddress
        await expect(this.validateName).toContainText(name)
        await expect(this.validateEmail).toContainText(email)
        await expect(this.validateCurrentAddress).toContainText(currentAddress)
        await expect(this.validatepermanentAddress).toContainText(permanentAddress)
    }
    async clickCheckbox(){
        await this.page.locator(this.checkbox).click()
        await this.page.locator(this.homeExtension).click()
        await this.page.locator(this.documentsExtension).click()
        await this.page.locator(this.desktopExtension).click()
        await this.page.locator(this.checkDesktop).click()
        await this.page.locator(this.checkDocuments).click()
    }
    async validatCheckboxSelection(){
        const allCheckbox=await this.page.locator(this.selectedCheckBox).allTextContents()
        const isChecked = await this.page.locator("//*[@area-checked='true']").all();
        const notChecked = await this.page.locator("//*[@area-checked='false']").all();
        for(const check of isChecked){
            const labelText = await check.locator("//span[@class='rc-tree-title']").textContent();
            const expectedText = labelText.trim().toLowerCase();
            await expect(allCheckbox).toContain(expectedText)
        }
        for(const checks of notChecked){
            const labelText = await checks.locator("//span[@class='rc-tree-title']").textContent();
            const expectedText = labelText.trim().toLowerCase();
            await expect(allCheckbox).not.toContain(expectedText)
        }
    }
    async clickRadiobtn(){
        await this.page.locator(this.radioBtn).click()
    }
    async validate_Radio_btn_Selection(){
        const radioBtnYes_text=await this.page.locator(this.radioBtntextYes).textContent()
        await this.page.locator(this.radioBtnYes).click()
        const After_radioBtnYes_clicked=await this.page.locator(this.radioBtnExpectedText).textContent()
        await expect(radioBtnYes_text).toEqual(After_radioBtnYes_clicked)
        const radioBtnText_Impressive=await this.page.locator(this.radioBtntextImpressive).textContent()
        await this.page.locator(this.radioBtnImpressive).click()
        const After_radioBtnImpressive_clicked=await this.page.locator(this.radioBtnExpectedText).textContent()
        await expect(radioBtnText_Impressive).toEqual(After_radioBtnImpressive_clicked)
    }
}