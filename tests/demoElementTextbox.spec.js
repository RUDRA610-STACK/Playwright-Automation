import {test, page} from "@playwright/test"
import { DemoHomePage } from "../pages/demoHomePage"
import { ElementsPage } from "../pages/ElementsPage"
const testdata=JSON.parse(JSON.stringify(require("../tests/testdataPage.json")))
test("validate textbox interaction", async function({page}) {
    const homePage=new DemoHomePage(page)
    await homePage.gotoHomepage()
    await homePage.clickElements()
    const elements=new ElementsPage(page)
    await elements.validatePageURL()
    await elements.clickTextbox()
    await elements.submitDetailsInTextbox(testdata.name, testdata.email, testdata.currentAddress, testdata.permanentAddress)
    await elements.validateDetailsEnteredInTextbox(testdata.name, testdata.email, testdata.currentAddress, testdata.permanentAddress)
})