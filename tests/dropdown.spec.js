import {test, expect} from "@playwright/test"
test("dropdown validation", async function({page}) {
    await page.goto("https://freelance-learn-automation.vercel.app/signup")
    await page.locator("#state").selectOption({label: "Goa"})
    await page.waitForTimeout(3000)
    await page.locator("#state").selectOption({value: "Odisha"})
    await page.waitForTimeout(3000)
    let droplist=await page.locator("#state").textContent()
    console.log("values are: "+droplist)
    await expect(droplist.includes("Goa")).toBeTruthy();
    let list=await page.$("#state")
    let allElements=await list.$$("option")

    let flag =false
    for(let i=0; i<allElements.length; i++){
        let element=await allElements[i]
        let elements=await element.textContent()
        if(elements.includes("Goa")){
            flag=true
        }
    }
    await expect(flag).toBeTruthy()    
})  