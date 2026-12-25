import {test, expect} from "@playwright/test"
test("Verify file upload", async function({page}) {
    await page.goto("https://the-internet.herokuapp.com/upload")
    await page.locator("#file-upload").setInputFiles("./screenshot/fullpageError.png")
    await page.locator("#file-submit").click()
    expect(await page.locator("//h3")).toHaveText("File Uploaded!")
})