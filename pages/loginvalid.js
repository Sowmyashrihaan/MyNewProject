export class Log1
{
constructor(page)
    {
        this.page = page

        this.loginlink = page.locator('#login2')
        this.usernamefield = page.locator('#loginusername')
        this.passwordfield = page.locator('#loginpassword')
        this.loginbutton = page.locator('//button[@onclick="logIn()"]')
    }
async openapp()
{
    await this.page.goto('https://www.demoblaze.com/')
}
    async clickLogin()
    {
        await this.loginlink.click()
    }
    async enterusername(username)
    {
        await this.usernamefield.fill(username)
    }
    async enterpassword(password)
    {
        await this.passwordfield.fill(password)
    }
async clickLoginButton()
{
    await this.loginbutton.click()
}
}