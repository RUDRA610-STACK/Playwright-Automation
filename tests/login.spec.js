import {test, expect} from "@playwright/test"
const testdata=JSON.parse(JSON.stringify(require("../tests/testdata.json")))

test.describe("Data driven test", function()
{
    for(const data of testdata){
        test.describe(`Login with uswer ${data.id}`, function(){
            test("Verify error when login with invalid data", async function({page}) {
                await page.goto("https://parabank.parasoft.com/parabank/index.htm")
                await page.locator("//input[@name='username']").fill(data.username, {delay:200})
                await page.locator("//input[@name='password']").fill(data.password, {delay:200})
                await page.locator("//input[@type='submit']").click()
                await page.screenshot({path: './screenshot/fullpageError.png', fullPage: true})
                const errorMsg=await page.locator("//*[@class='error']").textContent()
                await expect(errorMsg.includes("not be verified")).toBeTruthy();       
            })
        })
    }
}
)
