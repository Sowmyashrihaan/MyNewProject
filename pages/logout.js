export class Logout
{
    constructor(page)
    {
        this.page = page
        this.logout = page.locator('#logout2')
    }
    async clicklogout()
    {
        await this.logout.click()
    }
}