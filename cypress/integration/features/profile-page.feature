Feature: Profile Page User Experience

  Background:
    Given User is on the homepage

  Scenario: User views profile information
    When User navigates to their profile page
    Then User can see their personal information displayed
    And User can view their account details and preferences
    And User can see their order history and saved addresses

  Scenario: User edits personal information
    When User wants to update their personal details
    And User navigates to their profile page
    And User clicks the "Edit Profile" button
    Then User can modify their name and email
    And User can save the changes to update their profile

  Scenario: User views order history
    Given User has added products to their cart
    And User has completed the checkout process
    When User navigates to their profile page
    Then User can see a list of their previous orders
    And User can view details of each order including status
