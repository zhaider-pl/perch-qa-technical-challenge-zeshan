// Cart Page Step Definitions
import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';
import CartPage from '../../pages/CartPage';

// Setup and Background Steps
Given('User has added products to their cart', () => {
    cy.addProductToCart();
});

Given('User has an empty cart', () => {
    cy.clearCart();
    CartPage.visit();
});

// Cart Review and Verification Steps
Then('User can see all the items they\'ve selected', () => {
    CartPage.verifyCartItems();
    CartPage.getCartItemCount().should('be.greaterThan', 0);
});

Then('User can review product details and quantities', () => {
    CartPage.verifyCartItemDetails(1);
});

Then('User can see the total cost of their purchase', () => {
    CartPage.verifyCartSummary();
});

Then('User has options to continue shopping or checkout', () => {
    CartPage.verifyCartHeader();
    CartPage.verifyCartSummary();
});

// Quantity Management Steps
When('User wants to change how many of an item they\'re buying', () => {
    // Intent step - no action needed
});

When('User selects a different quantity from the dropdown', () => {
    cy.loadTestData('testData').then((testData) => {
        const { default: defaultQty, medium: mediumQty } = testData.quantities;
        CartPage.updateQuantity(defaultQty, mediumQty);
    });
});

Then('the quantity is updated in User\'s cart', () => {
    cy.loadTestData('testData').then((testData) => {
        const { default: defaultQty, medium: mediumQty } = testData.quantities;
        CartPage.verifyQuantityUpdated(defaultQty, mediumQty);
    });
});

Then('the total cost is recalculated automatically', () => {
    CartPage.verifyCartSummary();
});

Then('User can see the new subtotal', () => {
    cy.loadTestData('testData').then((testData) => {
        CartPage.verifySubtotal(testData.currency.symbol);
    });
});

// Item Removal Steps
When('User decides they don\'t want a particular item', () => {
    // Intent step - no action needed
});

When('User clicks the remove button for that product', () => {
    cy.loadTestData('testData').then((testData) => {
        CartPage.removeItem(testData.quantities.default);
    });
});

Then('the item is removed from User\'s cart', () => {
    cy.loadTestData('testData').then((testData) => {
        CartPage.verifyItemRemoved(testData.quantities.default);
    });
});

Then('the cart total is updated accordingly', () => {
    CartPage.verifyCartSummary();
});

Then('User can continue shopping or checkout', () => {
    CartPage.verifyCartHeader();
});

// Continue Shopping Steps
When('User wants to add more items to their cart', () => {
    // Intent step - no action needed
});

When('User clicks the "Continue Shopping" button', () => {
    CartPage.clickContinueShopping();
});

Then('User is returned to the homepage to browse more products', () => {
    cy.verifyPageUrl('/');
});

Then('User is taken back to browse more products', () => {
    CartPage.verifyReturnedToBrowseProducts();
});

Then('User\'s current cart items are preserved', () => {
    // Verify that cart items are preserved when returning to homepage
    cy.window().then((win) => {
        const cart = JSON.parse(win.localStorage.getItem('cart') || '[]');
        expect(cart).to.have.length.greaterThan(0);
    });
    // Also verify we can still access cart page with items
    cy.visit('/cart');
    cy.get('[data-testid="cart-item"]').should('have.length.greaterThan', 0);
});

// Checkout Navigation Steps
When('User is ready to complete their purchase', () => {
    // Intent step - no action needed
});

When('User clicks the "Proceed to Checkout" button', () => {
    CartPage.clickProceedToCheckout();
});

Then('User is taken to the address page to enter shipping information', () => {
    cy.verifyPageUrl('/checkout/address');
});

// Empty Cart Steps
When('User visits the cart page', () => {
    CartPage.visit();
});

Then('User sees a helpful message about their empty cart', () => {
    CartPage.verifyEmptyCart();
});

Then('User has the option to start shopping', () => {
    CartPage.verifyEmptyCart();
});

Then('User clicks "Proceed to Checkout"', () => {
    CartPage.clickProceedToCheckout();
})