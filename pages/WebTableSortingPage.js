const {expect}= require ("@playwright/test")
exports.WebTableSortingPage=
class WebTableSortingPage{
    constructor(page){
       this.page=page
       this.firstNameHeader=page.getByRole('columnheader', { name: 'First Name' });
       this.ageHeader = page.getByRole('columnheader', { name: 'Age' })
       this.tableRows = page.locator('tbody').getByRole('row');
    }
    async goToWebTablePage(){
        await this.page.goto("https://assertqa.com/practice/webtables")
    }
    async clickSortingAscendingOrder(){
       await expect(this.firstNameHeader).toBeVisible() 
       await this.firstNameHeader.click() 
    }
    async getColumnValues(colIndex){
       // const colIndex=1;
        const values=[]
        const count= await this.tableRows.count()
        for(let i=0; i<count; i++){
            const cellText=await this.tableRows.nth(i).getByRole('cell').nth(colIndex).textContent()
            const cleanText=cellText.trim()
            values.push(cleanText)
        }
        return values
    }
    async validateAscendingOrder(colIndex){
        const actualAsc=await this.getColumnValues(colIndex)
        const expectedAsc=[...actualAsc].sort((a,b) => a.localeCompare(b))
        await expect(actualAsc).toEqual(expectedAsc)
    }
    async validateDescendingOrder(colIndex){
        const actualDesc=await this.getColumnValues(colIndex)
        const expectedDesc=[...actualDesc].sort((a,b) => b.localeCompare(a))
        await expect(actualDesc).toEqual(expectedDesc) 
    }
    async clickSortingAscendingOrderAge(){
       await expect(this.ageHeader).toBeVisible() 
       await this.ageHeader.click() 
    }
    async validateNumericColumnAscending(colIndex){
        const rawValues=await this.getColumnValues(colIndex)
        const actualAscc = rawValues.map(Number);
        const expectedAscc=[...actualAscc].sort((a,b) => a-b)
        await expect(actualAscc).toEqual(expectedAscc)
    }
    async validateNumericColumnDescending(colIndex){
        const rawValues =await this.getColumnValues(colIndex)
        const actualDescc = rawValues.map(Number);
        const expectedDescc=[...actualDescc].sort((a,b) => b-a)
        await expect(actualDescc).toEqual(expectedDescc)
    }
}

