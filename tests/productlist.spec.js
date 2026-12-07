import{test,expect}from '@playwright/test'
import { Log1 } from '../pages/loginvalid'
import { ProductList } from '../pages/productlist'
test('select a product', async ({page})=>{
    const lognpage = new Log1(page)
    const productlst = new ProductList(page)
    //open application
await page.goto('https://www.demoblaze.com/')
//login click
await lognpage.clickLogin()

//enter valid credentials
await lognpage.enterusername('Me12345@')
await lognpage.enterpassword('Me12345')

//click loginbutton
await lognpage.clickLoginButton()
await productlst.productSelect()
await productlst.clickaddtocart()
const okdialog = await page.waitForEvent('dialog')
expect(okdialog.accept())
})

test('select a product from phones and make purchase', async ({page})=>{
    const lognpage = new Log1(page)
    const productlst = new ProductList(page)
    //open application
await page.goto('https://www.demoblaze.com/')
//login click
await lognpage.clickLogin()

//enter valid credentials
await lognpage.enterusername('Me12345@')
await lognpage.enterpassword('Me12345')

//click loginbutton
await lognpage.clickLoginButton()
await productlst.clickphones()
await productlst.clicksecondselection()
await productlst.clickaddtocart2()
const okdialog = await page.waitForEvent('dialog')
okdialog.accept()
await productlst.clickcartlink()
await productlst.clickplaceorderbtn()
await productlst.entername('Sowmya')
await productlst.entercountry('uk')
await productlst.entercity('Birmingham')
await productlst.entercreditcard('1234566')
await productlst.entermonth('11')
await productlst.enteryear('2026')
await productlst.clickpurchasebtn()
expect (await page.locator("//h2[text()='Thank you for your purchase!']").textContent()).toBe('Thank you for your purchase!')
await productlst.okbtnclick()
})


test('select a product from Monitors and make purchase', async ({page})=>{
    const lognpage = new Log1(page)
    const productlst = new ProductList(page)
    //open application
await page.goto('https://www.demoblaze.com/')
//login click
await lognpage.clickLogin()

//enter valid credentials
await lognpage.enterusername('Me12345@')
await lognpage.enterpassword('Me12345')

//click loginbutton
await lognpage.clickLoginButton()
await productlst.clickmonitor()
await productlst.clickmonitorprdt()

await productlst.clickaddtocartbytext()
const okdialog = await page.waitForEvent('dialog')
okdialog.accept()
await productlst.clickcartlink()
await productlst.clickplaceorderbtn()
await productlst.entername('Sowmya')
await productlst.entercountry('uk')
await productlst.entercity('Birmingham')
await productlst.entercreditcard('1234566')
await productlst.entermonth('11')
await productlst.enteryear('2026')
await productlst.clickpurchasebtn()
expect (await page.locator("//h2[text()='Thank you for your purchase!']").textContent()).toBe('Thank you for your purchase!')
await productlst.okbtnclick()
})