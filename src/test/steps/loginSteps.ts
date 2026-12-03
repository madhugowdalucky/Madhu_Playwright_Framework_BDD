import { Given, When ,Then, setDefaultTimeout} from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { fixture } from "../../hooks/PageFixture";

setDefaultTimeout(60*1000*4)

Given('User navigates to application', async () => {
   const baseUrl = process.env.BASEURL;

   if (!baseUrl) {
     throw new Error('BASEURL environment variable is not defined.');
   }

   await fixture.page.goto(baseUrl);
   fixture.Logger?.info("Navigated to the application");
})

Given('User clicks on the login link', async() => {
   await fixture.page.locator("//span[text()=' Login ']").click();
})
Given('User enter the username as {string}', async (username) => {
  await fixture.page.locator("//input[@placeholder='Username']").fill(username);
})
Given('User enter the password as {string}', async (password) => {
  await fixture.page.locator("//input[@placeholder='Password']").fill(password);
})

When('User click on the login button', async () => {
  await fixture.page.locator("//button[span[text()='Login']]").click();
  await fixture.page.waitForLoadState();
  fixture.Logger?.info("Waiting for 2 seconds")
  await fixture.page.waitForTimeout(2000);
})

Then('Login should be success',async  () => {
   const text = await fixture.page.locator("//span[text()=' Madking']").textContent();
  console.log("Username " +text);
  fixture.Logger?.info("Username:" +text);
 
})

When('Login should be fail', async () => {
   const failuremsg =  fixture.page.locator("//mat-error[@class='mat-mdc-form-field-error mat-mdc-form-field-bottom-align']")
   await expect(failuremsg).toBeVisible();
   
   
})



