Feature: Homepage User Experience

  Background:
    Given User is on the homepage

  Scenario: New user explores the product catalog
    Then User can see a clear product catalog title
    And User can browse through available products
    And User can see product images, names, prices, and descriptions

  Scenario: User searches for specific products
    When User wants to find a particular product
    And User types a product name in the search field
    Then the product list filters to show matching results
    And User can see only products that match their search
    And User can clear the search to see all products again

  Scenario: User sorts products by price
    When User wants to organize products by price
    And User clicks the sort by price button
    Then the products are arranged from lowest to highest price
    When User clicks the sort button again
    Then the products are arranged from highest to lowest price

  Scenario: User experiences empty search results
    When User searches for a product that doesn't exist
    Then User sees a helpful message indicating no results found
    And User can modify their search to find available products