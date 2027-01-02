import {test, page} from "@playwright/test"
import { DemoHomePage } from "../pages/demoHomePage"
import { DemoElementsWebtablesPage } from "../pages/DemoElementsWebtablesPage"
test("Validate CRUD operation in webTables", async function({page}) {
    const homepage=new DemoHomePage(page)
    await homepage.gotoHomepage()
    await homepage.clickElements()
    const webtablesPage=new DemoElementsWebtablesPage(page)
    await webtablesPage.clickWebtablesLink()
    await webtablesPage.validateTableHeader()
    await webtablesPage.addRecord()
    await webtablesPage.validateRecordAddedInTables()
    
    // await webtablesPage.validateDeleteRecordInTable()
    // await webtablesPage.validateUpdateTable()
    await webtablesPage.validateSearchTable()
    
})