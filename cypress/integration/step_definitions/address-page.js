import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';
import HomePage from '../../pages/HomePage';
import CartPage from '../../pages/CartPage';
import AddressPage from '../../pages/AddressPage';
import ProductPage from '../../pages/ProductPage';

Given('User has added products to their cart', () => {
    // Add a product to cart by navigating to product page and adding it
    HomePage.clickViewDetailsButton();
    ProductPage.clickAddToCart();
    // Verify we're redirected to cart
    cy.url().should('include', '/cart');
});

Given('User has proceeded to checkout', () => {
    CartPage.clickProceedToCheckout();
    cy.url().should('include', '/checkout/address');
});

Then('User can see a form to enter their shipping address', () => {
    AddressPage.verifyAddressForm();
});

Then('User can input their full name, street address, city, state, zip code, and country', () => {
    AddressPage.verifyAddressFormFields();
});



When('User tries to proceed without filling required fields', () => {
    // Leave form fields empty and try to continue
    AddressPage.clickContinueButton();
});

Then('User sees validation error messages for missing information', () => {
    AddressPage.verifyValidationErrors();
});

Then('User cannot proceed to the next step until all required fields are completed', () => {
    // Should still be on address page
    cy.url().should('include', '/checkout/address');
});

When('User wants to review their cart before proceeding', () => {
    // This step describes user intent, no action needed
});

When('User clicks the "Back to Cart" button', () => {
    AddressPage.clickBackButton();
});

Then('User is returned to their shopping cart', () => {
    cy.url().should('include', '/cart');
});

Then('User can make changes to their order before returning to checkout', () => {
    CartPage.verifyCartItems();
});

When('User has completed their address information', () => {
    cy.fixture('addresses').then((addresses) => {
        const address = addresses.validAddresses[0];
        AddressPage.fillShippingAddress({
            firstName: address.firstName,
            email: address.email,
            phone: address.phone,
            street: address.street,
            city: address.city,
            state: address.state,
            zipCode: address.zipCode,
            country: address.country
        });
    });
});

When('User clicks "Continue to Payment"', () => {
    AddressPage.clickContinueButton();
});

Then('User is taken to the payment page', () => {
    cy.url().should('include', '/checkout/payment');
});

Then('User\'s address information is preserved for the order', () => {
    // Address information should be preserved in the checkout flow
    // This is typically handled by the application state
    cy.get('[data-testid="address-form"]').should('contain.value', 'John');
});
