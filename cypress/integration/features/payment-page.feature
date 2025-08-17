Feature: Payment Page User Experience

  Background:
    Given User is on the homepage
    And User has added products to their cart
    And User goes to the address page and completes their address information
    And User has proceeded to payment

  Scenario: User enters credit card information
    Then User can input their card number, expiration date, and CVV
    And User can enter the cardholder name as it appears on the card

  Scenario: User validates payment information
    When User tries to proceed with incomplete payment details
    Then User cannot complete the purchase until all payment fields are valid

  Scenario: User navigates back to address page
    When User wants to modify their shipping or billing address
    And User clicks the "Back to Address" button
    Then User is returned to the address page
    And User can make changes before returning to payment

  Scenario: User completes payment successfully
    When User has entered all valid payment information
    And User clicks "Complete Purchase"
    And User is taken to the order confirmation page
