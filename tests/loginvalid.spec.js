import{test,expect}from '@playwright/test'

import { Log1 } from '../pages/loginvalid'
test('Verify with valid creddentials', async ({page})=>{
const lognpage = new Log1(page)
//open application
await page.goto('https://www.demoblaze.com/')
//login click
await lognpage.clickLogin()

//enter valid credentials
await lognpage.enterusername('Me12345@')
await lognpage.enterpassword('Me12345')

//click loginbutton
await lognpage.clickLoginButton()

expect (await(page.locator('#nameofuser')).textContent('Welcome Me12345@'))
})
test('verify login with invalid username and valid password', async ({page})=>{
const lognpage = new Log1(page)
await lognpage.openapp()
await lognpage.clickLogin()
await lognpage.enterusername('Me12345')
await lognpage.enterpassword('Me12345')

const dialogpromise = page.waitForEvent('dialog')
await lognpage.clickLoginButton()
const dialog = await dialogpromise;
expect(dialog.message()).toBe('User does not exist.')
})
test('verify login with valid username and invalid password', async ({page})=>{
const lognpage = new Log1(page)
await lognpage.openapp()
await lognpage.clickLogin()
await lognpage.enterusername('Me12345@')
await lognpage.enterpassword('Me1234')

const dialogpromise = page.waitForEvent('dialog')
await lognpage.clickLoginButton()
const dialog = await dialogpromise;
expect(dialog.message()).toBe('Wrong password.')
})

test('verify login with invalid username and invalid password', async ({page})=>{
const lognpage = new Log1(page)
await lognpage.openapp()
await lognpage.clickLogin()
await lognpage.enterusername('Me12345')
await lognpage.enterpassword('Me124')

const dialogpromise = page.waitForEvent('dialog')
await lognpage.clickLoginButton()
const dialog = await dialogpromise;
expect(dialog.message()).toBe('User does not exist.')
})