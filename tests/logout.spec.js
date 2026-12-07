import{test,expect}from '@playwright/test'
import { Logout } from '../pages/logout'
import { Log1 } from '../pages/loginvalid'
test('verify the application got logout', async ({page})=>{

const lognpage = new Log1(page)
    const logout1 = new Logout(page)
    await page.goto('https://www.demoblaze.com/')
//login click
await lognpage.clickLogin()

//enter valid credentials
await lognpage.enterusername('Me12345@')
await lognpage.enterpassword('Me12345')

//click loginbutton
await lognpage.clickLoginButton()
await logout1.clicklogout()

})