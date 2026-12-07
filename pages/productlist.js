export class ProductList
{
constructor(page)
    {
        this.page = page
        this.product = page.locator("//a[text()='Samsung galaxy s6']")
        this.addtocart1 = page.locator('//a[@onclick="addToCart(1)"]')
        this.phones = page.locator("//a[text()='Phones']")
        this.monitor = page.locator("//a[text()='Monitors']")
        this.monitorproduct = page.locator('//a[text()="Apple monitor 24"]')
        this.secondselection = page.locator("//a[text()='Nokia lumia 1520']")
         this.addtocart2 = page.locator('//a[@onclick="addToCart(2)"]')
         this.cartlink = page.locator('#cartur')
         this.placeorderbtn = page.locator('//button[@data-toggle="modal"]')
         this.name = page.locator('#name')
         this.country = page.locator('#country')
         this.city = page.locator('#city')
         this.creditcard = page.locator('#card')
         this.month = page.locator('#month')
         this.year = page.locator('#year')
         this.purchase = page.locator('//button[@onclick="purchaseOrder()"]')
         this.purchasecomplete = page.locator("//h2[text()='Thank you for your purchase!']")
         this.ok = page.locator('//button[@tabindex="1"]')
         this.addtocartbytext = page.locator("//a[text()='Add to cart']")
}
async productSelect()
{
    await this.product.click()
}
async clickaddtocart()
{
    await this.addtocart1.click()
}
async clickphones()
{
    await this.phones.click()
}
async clicksecondselection()
{
await this.secondselection.click()
}
async clickaddtocart2()
{
    await this.addtocart2.click()
}
async clickcartlink()
{
    await this.cartlink.click()
}
async clickplaceorderbtn()
{
    await this.placeorderbtn.click()
}

async entername(name)
{
    await this.name.fill(name)
}
async entercountry(country)
{
    await this.country.fill(country)
}
async entercity(city)
{
    await this.city.fill(city)
}
async entercreditcard(card)
{
    await this.creditcard.fill(card)
}
async entermonth(month)
{
    await this.month.fill(month)
}
async enteryear(year)
{
    await this.year.fill(year)
}

async clickpurchasebtn()
{
    await this.purchase.click()
}
async getpurchasecomplete()
{
    await this.purchasecomplete 
}
async okbtnclick()
{
    await this.ok.click()
}
async clickmonitor()
{
    await this.monitor.click()
}
async clickmonitorprdt()
{
    await this.monitorproduct.click()
}
async clickaddtocartbytext()
{
    await this.addtocartbytext.click()
}

}