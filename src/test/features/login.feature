Feature: User Authentication tests

   Background:
     Given User navigates to application
     And User clicks on the login link 

  Scenario: login should be success
    Given User enter the username as "Madking"
    Given User enter the password as "Madking@123"
    When User click on the login button
    Then Login should be success

  Scenario: login should not be success 
    Given User enter the username as "Madhu"
    Given User enter the password as "Madhu2123"
    When User click on the login button
    But  Login should be fail 
      
    