
export class SignUpPage

{
    constructor(page)
    {
        this.page = page
    

//locators
this.signuplink = page.locator("#signin2")
this.usernamefield = page.locator('#sign-username')
this.passwordfield = page.locator('#sign-password')
this.signupbutton = page.locator('//button[@onclick="register()"]')
    }

//open application
async openapp()
{
    await this.page.goto('https://www.demoblaze.com/')
}

//open the signup pop up
async openSignUpPopUp()
{
    await this.signuplink.click()
}
//Enter SignUp details
async enterSignupdetails(username,password)
{
    await this.usernamefield.fill(username)
    await this.passwordfield.fill(password) 
}
//click SignUp button
async clickSignUpbutton()
{
    await this.signupbutton.click()
}
}







