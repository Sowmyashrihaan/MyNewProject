import { test , expect}from '@playwright/test'

import {SignUpPage}from '../pages/SignUpPage1'

test('verify user can sign up succesfully', async ({page})=>{

    const signuppage = new SignUpPage(page)
    const username = 'Me1234520@'
    const password = 'Me12345'
    await page.goto('https://www.demoblaze.com/')
        //click Sign Up
        await signuppage.openSignUpPopUp()
//enter details 
await signuppage.enterSignupdetails(username+Date.now().toString(), password)

//wait for signup alert
  const dialogPromise = page.waitForEvent('dialog');

  //click signup button
  await signuppage.clickSignUpbutton()

  //verify success message
  const dialog = await dialogPromise;
  const message = dialog.message();

  await dialog.accept();

  expect(message).toBe('Sign up successful.');
    
})