import {test, expect} from "@playwright/test"
test("verify auto-suggestion handling", async function({page}) {
    await page.goto("https://www.google.com")
    await page.locator("//*[@name='q']").fill("Playwright")
    await page.waitForSelector("//li[@role='presentation']")
    const elements=await page.$$("//li[@role='presentation']")
    for(let i=0; i<elements.length; i++){
        const element=await elements[i].textContent()
        if(await element.includes("automation")){
            await elements[i].click()
            break;
        }
    }
})