Feature: Address Page User Experience

  Background:
    Given User is on the homepage
    And User has added products to their cart
    And User has proceeded to checkout

  Scenario: User fills out shipping address information
    Then User can see a form to enter their shipping address
    And User can input their full name, street address, city, state, zip code, and country

  Scenario: User validates required address fields
    When User tries to proceed without filling required fields
    Then User sees validation error messages for missing information
    And User cannot proceed to the next step until all required fields are completed

  Scenario: User navigates back to cart
    When User wants to review their cart before proceeding
    And User clicks the "Back to Cart" button
    Then User is returned to their shopping cart
    And User can make changes to their order before returning to checkout

  Scenario: User proceeds to payment
    When User has completed their address information
    And User clicks "Continue to Payment"
    Then User is taken to the payment page
