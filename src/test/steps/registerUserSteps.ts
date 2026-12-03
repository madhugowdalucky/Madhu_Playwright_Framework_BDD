import { Given, When, Then } from "@cucumber/cucumber";
import RegisterPage from "../../pages/registerPage";
import { fixture } from "../../hooks/PageFixture";
import Assert from "../../helper/wrapper/assert";
import *as data from "../../helper/util/test-data/registerUser.json";

let registerpage:RegisterPage
let assert : Assert
Given('I navigate to the register page', async function () {
    registerpage = new RegisterPage(fixture.page);
    assert = new Assert(fixture.page);
    await registerpage.navigateToRegisterPage();
    
  });

  When('I created a new User', async function () {
     const username =data.userNmame + Date.now().toString();
    await registerpage.registerUser(data.firstName, data.lastName, username, data.password, data.confirmpassword, "f");
    
  });

  Then('I confirm User registration is success', async function () {
    await assert.assertURL("https://bookcart.azurewebsites.net/login");
    
  });