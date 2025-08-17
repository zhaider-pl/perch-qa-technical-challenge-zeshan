import BasePage from './BasePage';

class SuccessPage extends BasePage {
    // Success Page Selectors
    selectors = {
        // Success content
        MAIN_CONTENT: '[data-testid="success-page"]',
        SUCCESS_CONTENT: '.success-content',
        SUCCESS_ICON: '.success-icon',
        ORDER_INFO: '[data-testid="order-info"]',
        ORDER_NUMBER: '[data-testid="order-number"]',
        CONFIRMATION_MESSAGE: '.confirmation-message',
        ORDER_HISTORY: '[data-testid="orders-list"]',

        // Actions
        CONTINUE_SHOPPING_BUTTON: '[data-testid="continue-shopping"]',
        VIEW_ORDERS_BUTTON: '[data-testid="view-orders"]',

        // Additional elements
        DELIVERY_DATE: '[data-testid="delivery-date"]',
        SHIPPING_ADDRESS: '[data-testid="shipping-address"]',
        PAYMENT_METHOD: '[data-testid="payment-method"]',
        TAXES_AND_FEES: '[data-testid="taxes-fees"]'
    }

    elements = {
        successPage: () => cy.get(this.selectors.MAIN_CONTENT),
        successContent: () => cy.get(this.selectors.SUCCESS_CONTENT),
        successIcon: () => cy.get(this.selectors.SUCCESS_ICON),
        orderInfo: () => cy.get(this.selectors.ORDER_INFO),
        orderNumber: () => cy.get(this.selectors.ORDER_NUMBER),
        confirmationMessage: () => cy.get(this.selectors.CONFIRMATION_MESSAGE),
        continueShoppingButton: () => cy.get(this.selectors.CONTINUE_SHOPPING_BUTTON),
        viewOrdersButton: () => cy.get(this.selectors.VIEW_ORDERS_BUTTON),
        deliveryDate: () => cy.get(this.selectors.DELIVERY_DATE),
        shippingAddress: () => cy.get(this.selectors.SHIPPING_ADDRESS),
        paymentMethod: () => cy.get(this.selectors.PAYMENT_METHOD),
        taxesAndFees: () => cy.get(this.selectors.TAXES_AND_FEES),
        orderHistory: () => cy.get(this.selectors.ORDER_HISTORY)
    }

    // Override visit method for success page
    visit() {
        super.visit('/checkout/success');
    }

    verifyOrderConfirmation() {
        this.elements.successContent().should('be.visible');
        this.elements.successIcon().should('be.visible');
        this.elements.confirmationMessage().should('be.visible');
    }

    verifyOrderNumber() {
        this.elements.orderNumber().should('be.visible');
        this.elements.orderNumber().should('contain.text', '#');
    }

    clickContinueShopping() {
        this.elements.continueShoppingButton().click();
    }

    clickViewOrders() {
        this.elements.viewOrdersButton().click();
    }

    verifySuccessPageContent() {
        this.elements.successPage().should('be.visible');
        this.elements.orderInfo().should('be.visible');
    }

    verifyMainContent() {
        this.elements.successPage().should('be.visible');
    }

    verifyConfirmationMessage() {
        this.elements.confirmationMessage().should('be.visible');
    }

    clickViewOrdersButton() {
        this.elements.viewOrdersButton().click();
    }

    verifyOrderHistory() {
        this.elements.orderHistory().should('be.visible');
    }
}

export default new SuccessPage();
