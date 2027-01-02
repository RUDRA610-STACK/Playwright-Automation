import {test, expect} from "@playwright/test"
import { WebTableSortingPage } from "../pages/WebTableSortingPage"
test("verify sorting by column name", async function({page}) {
    const table=new WebTableSortingPage(page)
    const firstNameColIndex = 1;
    await table.goToWebTablePage()
    await table.clickSortingAscendingOrder()
    //await table.getColumnValues(firstNameColIndex)
    await table.validateAscendingOrder(firstNameColIndex)
    await table.clickSortingAscendingOrder()
    await table.validateDescendingOrder(firstNameColIndex)
})
test("verify sorting by numeric column", async function({page}) {
    const table=new WebTableSortingPage(page)
    const ageColIndex = 4;
    await table.goToWebTablePage()
    await table.clickSortingAscendingOrderAge()
    //await table.getColumnValues(ageColIndex)
    await table.validateNumericColumnAscending(ageColIndex)
    await table.clickSortingAscendingOrderAge()
    await table.validateNumericColumnDescending(ageColIndex)
})