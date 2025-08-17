Feature: Product Page User Experience

  Background:
    Given User is on the homepage
    And User navigates to a product page

  Scenario: User explores product details
    Then User can see comprehensive product information
    And User can understand the product's value and features
    And User can easily navigate back to browse more products

  Scenario: User selects product quantity
    When User wants to purchase multiple items
    And User chooses a quantity from the dropdown
    Then the selected quantity is clearly displayed
    And User can change their selection before adding to cart

  Scenario: User adds product to shopping cart
    When User has decided on the product and quantity
    And User clicks the "Add to Cart" button
    Then the product is successfully added to User's cart
    And User is redirected to view their cart contents

  Scenario: User modifies quantity selection
    When User wants to adjust their purchase quantity
    And User selects different quantities from the dropdown
    Then each selection is properly reflected
    And User can make multiple changes before finalizing
