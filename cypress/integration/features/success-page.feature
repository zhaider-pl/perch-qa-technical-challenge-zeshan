Feature: Success Page User Experience

  Background:
    Given User is on the homepage
    And User has added products to their cart
    And User has completed the checkout process

  Scenario: User sees order confirmation
    Then User can see a clear confirmation that their order was successful
    And User can see their order number prominently displayed

  Scenario: User continues shopping
    When User wants to browse more products
    And User clicks the "Continue Shopping" button
    Then User is taken back to the homepage
    And User can add more items to their cart
    And User's completed order remains in their order history

  Scenario: User views order history
    When User wants to see all their orders
    And User clicks the "View Your Orders" button
    Then User is taken to their profile page
    And User can see their complete order history
