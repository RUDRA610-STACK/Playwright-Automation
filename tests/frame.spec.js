import {test, expect} from "@playwright/test"
test("verify frame element", async function({page}) {
    await page.goto("https://docs.oracle.com/javase/8/docs/api/")
    const iframe=await page.frameLocator("//frame[@name='packageListFrame']")
    await iframe.locator("//a[text()='java.applet']").click()
    const iframe2=await page.frameLocator("//frame[@name='packageFrame']")
    await iframe2.locator("//a[text()='java.applet']").click()
    const iframe3=await page.frameLocator("//frame[@name='classFrame']")
    const msg=await iframe3.locator("//h1").textContent()
    await expect(msg.includes("java.applet")).toBeTruthy()
})