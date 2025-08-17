Feature: Cart Page User Experience

  Background:
    Given User is on the homepage
    And User has added products to their cart

  Scenario: User reviews their shopping cart
    Then User can see all the items they've selected
    And User can review product details and quantities
    And User can see the total cost of their purchase
    And User has options to continue shopping or checkout

  Scenario: User adjusts product quantities
    When User wants to change how many of an item they're buying
    And User selects a different quantity from the dropdown
    Then the quantity is updated in User's cart
    And the total cost is recalculated automatically
    And User can see the new subtotal

  Scenario: User removes unwanted items
    When User decides they don't want a particular item
    And User clicks the remove button for that product
    Then the item is removed from User's cart
    And User can continue shopping or checkout

  Scenario: User continues shopping
    When User wants to add more items to their cart
    And User clicks the "Continue Shopping" button
    Then User is taken back to browse more products
    And User's current cart items are preserved

  Scenario: User proceeds to checkout
    When User clicks "Proceed to Checkout"
    And User has completed the checkout process

  Scenario: User experiences empty cart
    Given User has an empty cart
    When User visits the cart page
    Then User sees a helpful message about their empty cart
    And User has the option to start shopping