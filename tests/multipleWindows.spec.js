import {test, expect} from "@playwright/test"
test("handle multiple windows", async function({page, context}) {
    await page.goto("https://freelance-learn-automation.vercel.app/login");
    const newPagePromise=context.waitForEvent('page');
    await page.locator("//a[contains(@href, 'facebook')]").nth(1).click();
    const page2=await newPagePromise;
    
    await page2.waitForLoadState();
    await page2.locator("//input[@name='email']").nth(1).fill("12345hjij");
    //await page2.waitForTimeout(6000);
    await page2.close()
    await page.locator("//input[@id='email1']").fill("4256bfjfj")
    //await page.waitForTimeout(6000);
    
})