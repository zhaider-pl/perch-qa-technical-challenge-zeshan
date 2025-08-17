import BasePage from './BasePage';

class PaymentPage extends BasePage {
    // Payment Page Selectors
    selectors = {
        // Payment form
        PAYMENT_FORM: '[data-testid="payment-form"]',
        CARDHOLDER_NAME_INPUT: '[data-testid="cardholder-input"]',
        CARD_NUMBER_INPUT: '[data-testid="card-number-input"]',
        EXPIRY_DATE_INPUT: '[data-testid="expiry-input"]',
        CVV_INPUT: '[data-testid="cvv-input"]',
        ORDER_DETAILS: '[data-testid="order-details"]',
        // Actions
        PAY_BUTTON: '[data-testid="complete-payment"]',
        BACK_BUTTON: '[data-testid="back-to-address"]'
    }

    elements = {
        paymentForm: () => cy.get(this.selectors.PAYMENT_FORM),
        cardholderNameInput: () => cy.get(this.selectors.CARDHOLDER_NAME_INPUT),
        cardNumberInput: () => cy.get(this.selectors.CARD_NUMBER_INPUT),
        expiryDateInput: () => cy.get(this.selectors.EXPIRY_DATE_INPUT),
        cvvInput: () => cy.get(this.selectors.CVV_INPUT),
        orderDetails: () => cy.get(this.selectors.ORDER_DETAILS),
        payButton: () => cy.get(this.selectors.PAY_BUTTON),
        backButton: () => cy.get(this.selectors.BACK_BUTTON)
    }

    // Override visit method for payment page
    visit() {
        super.visit('/checkout/payment');
    }

    // Payment-specific verification methods
    verifyCreditCardFields() {
        this.elements.cardholderNameInput().should('be.visible');
        this.elements.cardNumberInput().should('be.visible');
        this.elements.expiryDateInput().should('be.visible');
        this.elements.cvvInput().should('be.visible');
    }

    verifyCardholderNameField() {
        this.elements.cardholderNameInput().should('be.visible');
    }

    verifyOrderDetails() {
        // Implementation for order details verification
        this.elements.orderDetails().should('be.visible');
    }

    // Payment-specific interaction methods
    fillPaymentDetails(paymentData) {
        this.elements.cardholderNameInput().type(paymentData.cardholderName);
        this.elements.cardNumberInput().type(paymentData.cardNumber);
        this.elements.expiryDateInput().type(paymentData.expiryDate);
        this.elements.cvvInput().type(paymentData.cvv);
    }

    clickPayButton() {
        this.elements.payButton().click();
    }

    clickBackButton() {
        this.elements.backButton().click();
    }

    // Payment-specific verification methods
    verifyPaymentForm() {
        this.elements.paymentForm().should('be.visible');
    }

    // Override base methods for payment-specific behavior
    verifyMainContent() {
        this.elements.paymentForm().should('be.visible');
    }
}

export default new PaymentPage();
