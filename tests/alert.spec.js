import {test, expect} from "@playwright/test"
test("verify alert accept", async function({page}) {
    page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    page.on('dialog', async function(dialogWindow) {
        expect(dialogWindow.type()).toContain("alert")
        expect(dialogWindow.message()).toContain("I am a JS Alert")
        await dialogWindow.accept()
    })
    await page.locator("//button[text()='Click for JS Alert']").click()
})
test("verify alert confirm", async function({page}) {
    page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    page.on('dialog', async function(dialogWindow) {
        expect(dialogWindow.type()).toContain("confirm")
        expect(dialogWindow.message()).toContain("I am a JS Confirm")
        await dialogWindow.dismiss()
    })
    await page.locator("//button[text()='Click for JS Confirm']").click()
})
test("verify alert prompt",{tag: "@ui"}, async function({page}) {
    page.goto("https://the-internet.herokuapp.com/javascript_alerts")
    page.on('dialog', async function(dialogWindow) {
        expect(dialogWindow.type()).toContain("prompt")
        expect(dialogWindow.message()).toContain("I am a JS prompt")
        await dialogWindow.message("abc")
        await dialogWindow.accept()
    })
    await page.locator("//button[text()='Click for JS Prompt']").click()
})