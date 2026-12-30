import {test, page} from "@playwright/test"
import { DemoHomePage } from "../pages/demoHomePage"
import { ElementsPage } from "../pages/ElementsPage"
const testdata=JSON.parse(JSON.stringify(require("../tests/testdataPage.json")))
test("validate textbox interaction", async function({page}) {
    const homePage=new DemoHomePage(page)
    await homePage.gotoHomepage()
    await homePage.clickElements()
    const elements=new ElementsPage(page)
    await elements.clickRadiobtn()
    await elements.validate_Radio_btn_Selection()
})