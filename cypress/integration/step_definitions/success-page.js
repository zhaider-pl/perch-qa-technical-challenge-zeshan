import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';
import SuccessPage from '../../pages/SuccessPage';

Given('User has completed the checkout process', () => {
    // Use the comprehensive custom command for end-to-end checkout
    cy.loadTestData('addresses').then((addresses) => {
        cy.loadTestData('payment').then((paymentData) => {
            const address = addresses.validAddresses[0];
            const card = paymentData.validCards[0];

            cy.completeCheckout(address, {
                cardholderName: card.cardholderName,
                cardNumber: card.number,
                expiryDate: `${card.expiryMonth}/${card.expiryYear.slice(-2)}`,
                cvv: card.cvv
            });
        });
    });
});

Given('User\'s payment was successful', () => {
    // Verify that the payment was successful by checking the success page
    cy.url().should('include', '/checkout/success');
    cy.get('[data-testid="payment-success"]').should('be.visible');
    cy.get('[data-testid="order-confirmation"]').should('be.visible');
});

Given('User has reached the order confirmation page', () => {
    cy.verifyPageUrl('/checkout/success');
});

Then('User can see a clear confirmation message', () => {
    SuccessPage.verifyConfirmationMessage();
});

Then('User can see a clear confirmation that their order was successful', () => {
    SuccessPage.verifyConfirmationMessage();
});

Then('User can see their order number prominently displayed', () => {
    SuccessPage.verifyOrderNumber();
});

Then('User can see their order details', () => {
    SuccessPage.verifyOrderDetails();
});

Then('User can see the total amount they paid', () => {
    SuccessPage.verifyTotalAmount();
});

Then('User receives confirmation of their purchase', () => {
    SuccessPage.verifyPurchaseConfirmation();
});

When('User wants to continue shopping', () => {
    // This step describes user intent, no action needed
});

When('User wants to browse more products', () => {
    // This step describes user intent, no action needed
});

When('User clicks the "Continue Shopping" button', () => {
    SuccessPage.clickContinueShopping();
});

Then('User is returned to the homepage', () => {
    cy.verifyPageUrl('/');
});

Then('User is taken back to the homepage', () => {
    cy.verifyPageUrl('/');
});

Then('User can browse and add more products to their cart', () => {
    SuccessPage.verifyMainContent();
});

Then('User can add more items to their cart', () => {
    SuccessPage.verifyMainContent();
});

Then('User\'s completed order remains in their order history', () => {
    SuccessPage.verifyOrderHistory();
});

When('User wants to view their order history', () => {
    // This step describes user intent, no action needed
});

When('User wants to see all their orders', () => {
    // This step describes user intent, no action needed
});

When('User clicks the "View Your Orders" button', () => {
    SuccessPage.clickViewOrdersButton();
});

Then('User is taken to their profile page', () => {
    cy.verifyPageUrl('/profile');
});

Then('User can see their complete order history', () => {
    SuccessPage.verifyOrderHistory();
});

Then('User can access their order information', () => {
    SuccessPage.verifyOrderDetails();
});
