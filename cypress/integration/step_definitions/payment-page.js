import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';
import HomePage from '../../pages/HomePage';
import CartPage from '../../pages/CartPage';
import AddressPage from '../../pages/AddressPage';
import PaymentPage from '../../pages/PaymentPage';
import ProductPage from '../../pages/ProductPage';

Given('User has added products to their cart', () => {
    // Use custom command for common setup
    cy.addProductToCart();
});

Given('User goes to the address page and completes their address information', () => {
    CartPage.clickProceedToCheckout();
    cy.loadTestData('addresses').then((addresses) => {
        const address = addresses.validAddresses[0];
        // Use custom command to fill address form
        cy.fillAddressForm(address);
    });
    AddressPage.clickContinueButton();
});

Given('User has proceeded to payment', () => {
    cy.verifyPageUrl('/checkout/payment');
});

Then('User can input their card number, expiration date, and CVV', () => {
    PaymentPage.verifyCreditCardFields();
});

Then('User can enter the cardholder name as it appears on the card', () => {
    PaymentPage.verifyCardholderNameField();
});

When('User tries to proceed with incomplete payment details', () => {
    // Leave payment fields empty and try to complete purchase
    PaymentPage.clickPayButton();
});

Then('User cannot complete the purchase until all payment fields are valid', () => {
    // Should still be on payment page
    cy.verifyPageUrl('/checkout/payment');
});

When('User wants to modify their shipping or billing address', () => {
    // This step describes user intent, no action needed
});

When('User clicks the "Back to Address" button', () => {
    PaymentPage.clickBackButton();
});

Then('User is returned to the address page', () => {
    cy.verifyPageUrl('/checkout/address');
});

Then('User can make changes before returning to payment', () => {
    AddressPage.verifyAddressForm();
});

When('User has entered all valid payment information', () => {
    cy.loadTestData('payment').then((paymentData) => {
        const card = paymentData.validCards[0];
        // Use custom command to fill payment form
        cy.fillPaymentForm({
            cardholderName: card.cardholderName,
            cardNumber: card.number,
            expiryDate: `${card.expiryMonth}/${card.expiryYear.slice(-2)}`,
            cvv: card.cvv
        });
    });
});

When('User clicks "Complete Purchase"', () => {
    PaymentPage.clickPayButton();
});

Then('User\'s payment is processed securely', () => {
    // Payment processing should happen securely
    // This is typically handled by the payment gateway
    cy.get('[data-testid="payment-processing"]').should('be.visible');
});

Then('User is taken to the order confirmation page', () => {
    cy.verifyPageUrl('/checkout/success');
});
