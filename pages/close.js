export class ClosePage
{
    constructor(page)
    {

        this.page = page
        this.signuplink = page.locator("#signin2")
        
        this.closeButton = page.locator(
            "//div[@id='signInModal']//div[contains(@class,'modal-footer')]//button[contains(@class,'btn-secondary')]"
          );

        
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
async clickCloseButton()
{
    await this.closeButton.click()

}
}

