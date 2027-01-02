const {test, expect}=require("@playwright/test")
const testdata=JSON.parse(JSON.stringify(require("../tests/testdataPage.json")))
exports.DemoElementsWebtablesPage=
class DemoElementsWebtablesPage{
    constructor(page){
        this.page=page
        this.webtableLink="//a[@href='/webtables']"
        this.addBtn="#addNewRecordButton"
        this.typeSearch="#searchBox"
        this.clickSearchBtn="#basic-addon2"
        this.firstNameHeader="//th[text()='First Name']"
        this.lastNameHeader="//th[text()='Last Name']"
        this.AgeHeader="//th[text()='Age']"
        this.EmailHeader="//th[text()='Email']"
        this.salaryHeader="//th[text()='Salary']"
        this.departmentHeader="//th[text()='Department']"
        this.actionHeader="//th[text()='Action']"
        this.firstbtn="//button[text()='First']"
        this.prevBtn="//button[text()='Previous']"
        this.nextBtn="//button[text()='Next']"
        this.lastBtn="//button[text()='Last']"
        this.addFirstName="#firstName"
        this.addLastName="#lastName"
        this.addEmail="#userEmail"
        this.addAge="#age"
        this.addSalary="#salary"
        this.addDepartment="#department"
        this.submitBtn="#submit"
    }
    async clickWebtablesLink(){
        await this.page.locator(this.webtableLink).click()
    }
    async validateTableHeader(){
        await expect(await this.page.locator(this.firstNameHeader)).toHaveText(testdata.firstNameHeader)
        await expect(await this.page.locator(this.lastNameHeader)).toHaveText(testdata.lastNameHeader)
        await expect(await this.page.locator(this.AgeHeader)).toHaveText(testdata.AgeHeader)
        await expect(await this.page.locator(this.EmailHeader)).toHaveText(testdata.EmailHeader)
        await expect(await this.page.locator(this.salaryHeader)).toHaveText(testdata.salaryHeader)
        await expect(await this.page.locator(this.departmentHeader)).toHaveText(testdata.departmentHeader)
        await expect(await this.page.locator(this.actionHeader)).toHaveText(testdata.actionHeader)
    }
    async addRecord(){
        await this.page.locator(this.addBtn).click()
        await this.page.locator(this.addFirstName).fill(testdata.firstName)
        await this.page.locator(this.addLastName).fill(testdata.lastName)
        await this.page.locator(this.addAge).fill(testdata.Age)
        await this.page.locator(this.addEmail).fill(testdata.Email)
        await this.page.locator(this.addSalary).fill(testdata.salary)
        await this.page.locator(this.addDepartment).fill(testdata.department)
        await this.page.locator(this.submitBtn).click()
    }
    async validateRecordAddedInTables(){
        const newlyAddedRow=this.page.getByRole("row").filter({hasText:testdata.firstName})
        await expect(newlyAddedRow).toBeVisible()
        const cells = newlyAddedRow.getByRole('cell');
        await expect(cells).toContainText([testdata.firstName, testdata.lastName, testdata.Age, testdata.Email, testdata.salary, testdata.department], "")
    }
    async validateUpdateTable(){
        await this.page.locator("#edit-record-1").click()
        await this.page.locator(this.addAge).clear()
        await this.page.locator(this.addAge).fill(testdata.Age)
        await this.page.locator(this.submitBtn).click()
        const newlyUpdatededRow=this.page.getByRole("row").filter({hasText:testdata.Age})
        await expect(newlyUpdatededRow).toBeVisible()
        const cells = newlyUpdatededRow.getByRole('cell').nth(2);
        await expect(cells).toHaveText(testdata.Age)
    
    }
    async validateDeleteRecordInTable(){
        const toBeDeletedRow=this.page.getByRole("row").filter({hasText:testdata.Age})
        await this.page.locator("#delete-record-1").click()
        await this.page.locator(this.typeSearch).fill(testdata.Age)
        await expect(toBeDeletedRow).not.toBeVisible()
    }
    async validateSearchTable(){
        await this.page.locator(this.typeSearch).fill(testdata.Age)
        const toBeSearchedRow=this.page.getByRole("row").filter({hasText:testdata.Age})
        await expect(toBeSearchedRow).toBeVisible()
    }
}