// ***********************************************
// Cypress Custom Commands
// This file contains all custom commands organized by functionality
// For more information: https://on.cypress.io/custom-commands
// ***********************************************

// ===============================================
// DATA MANAGEMENT COMMANDS
// ===============================================

/**
 * Load test data from fixtures
 * @param {string} fixtureName - Name of the fixture file
 * @returns {Cypress.Chainable} Cypress chainable object
 */
Cypress.Commands.add('loadTestData', (fixtureName) => {
    return cy.fixture(fixtureName);
});

// ===============================================
// CART MANAGEMENT COMMANDS
// ===============================================

/**
 * Add a product to cart (common setup pattern)
 * @param {number} productIndex - Index of product to add (default: 0)
 */
Cypress.Commands.add('addProductToCart', (productIndex = 0) => {
    cy.visit('/');
    cy.get('.view-details-button').eq(productIndex).click();
    cy.get('[data-testid="add-to-cart"]').click();
    cy.url().should('include', '/cart');
});

/**
 * Clear cart by resetting localStorage
 */
Cypress.Commands.add('clearCart', () => {
    cy.window().then((win) => {
        win.localStorage.setItem('cart', '[]');
    });
});

// ===============================================
// FORM INTERACTION COMMANDS
// ===============================================

/**
 * Fill address form with provided data
 * @param {Object} addressData - Address form data object
 */
Cypress.Commands.add('fillAddressForm', (addressData) => {
    const fields = [
        { selector: 'firstname', value: addressData.firstName },
        { selector: 'email', value: addressData.email },
        { selector: 'phone', value: addressData.phone },
        { selector: 'street', value: addressData.street },
        { selector: 'city', value: addressData.city },
        { selector: 'state', value: addressData.state },
        { selector: 'zipcode', value: addressData.zipCode },
        { selector: 'country', value: addressData.country }
    ];

    fields.forEach(field => {
        cy.get(`[data-testid="${field.selector}-input"]`).type(field.value);
    });
});

/**
 * Fill payment form with provided data
 * @param {Object} paymentData - Payment form data object
 */
Cypress.Commands.add('fillPaymentForm', (paymentData) => {
    const fields = [
        { selector: 'cardholder', value: paymentData.cardholderName },
        { selector: 'card-number', value: paymentData.cardNumber },
        { selector: 'expiry', value: paymentData.expiryDate },
        { selector: 'cvv', value: paymentData.cvv }
    ];

    fields.forEach(field => {
        cy.get(`[data-testid="${field.selector}-input"]`).type(field.value);
    });
});

// ===============================================
// CHECKOUT FLOW COMMANDS
// ===============================================

/**
 * Complete full checkout flow
 * @param {Object} addressData - Address form data
 * @param {Object} paymentData - Payment form data
 */
Cypress.Commands.add('completeCheckout', (addressData, paymentData) => {
    // Add product to cart
    cy.addProductToCart();
    
    // Proceed to checkout
    cy.get('[data-testid="proceed-to-checkout"]').click();
    
    // Fill address form
    cy.fillAddressForm(addressData);
    cy.get('[data-testid="continue-to-payment"]').click();
    
    // Fill payment form
    cy.fillPaymentForm(paymentData);
    cy.get('[data-testid="complete-payment"]').click();
    
    // Verify success
    cy.url().should('include', '/checkout/success');
});

// ===============================================
// SEARCH AND NAVIGATION COMMANDS
// ===============================================

/**
 * Verify page URL contains expected path
 * @param {string} expectedPath - Expected path in URL
 */
Cypress.Commands.add('verifyPageUrl', (expectedPath) => {
    cy.url().should('include', expectedPath);
});

/**
 * Wait for page load and verify title
 * @param {string} expectedTitle - Expected page title
 */
Cypress.Commands.add('verifyPageTitle', (expectedTitle) => {
    cy.title().should('contain', expectedTitle);
});