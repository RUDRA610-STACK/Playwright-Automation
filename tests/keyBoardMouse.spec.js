import {test,expect} from "@playwright/test"
test("Verify keyboard Event", async function({page}) {
    await page.goto("https://google.com")
    await page.locator("//*[@name='q']").focus()
    await page.keyboard.type("Oracle sql")
    await page.keyboard.press("Enter")
})
test("Verify Mouse Event", async function({page}) {
    await page.goto("https://www.myntra.com/")
    await page.waitForTimeout(3000)
    await page.locator("//a[text()='Men']").first().hover()
    await page.locator("//a[text()='Jeans']").first().click()
    await page.waitForTimeout(3000)
})