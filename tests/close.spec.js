import{test,expect}from '@playwright/test'
import { ClosePage } from '../pages/close'
test('verify close button',async ({page})=>{


const closePage = new ClosePage(page);
await closePage.openapp();
await closePage.openSignUpPopUp();
await closePage.clickCloseButton();


})