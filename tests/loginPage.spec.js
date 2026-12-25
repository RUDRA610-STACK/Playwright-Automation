import {test, expect} from "@playwright/test"
const LoginPage=require("../pages/loginpage")
const testdata=JSON.parse(JSON.stringify(require("../tests/testdataPage.json")))
test("verify login feauture using Page Object Model", async function({page}) {
  await page.goto("https://parabank.parasoft.com/parabank/index.htm")
  const loginpage=new LoginPage(page)
  await loginpage.loginToApplication(testdata.username, testdata.password)  
})
