import BasePage from './BasePage';

class ProfilePage extends BasePage {
    // Profile Page Selectors
    selectors = {
        // Basic page elements
        PROFILE_PAGE: '[data-testid="profile-page"]',
        PROFILE_HEADER: '.profile-header',

        // Buttons
        BACK_TO_HOME_BUTTON: '[data-testid="back-to-home"]',
        EDIT_PROFILE_BUTTON: '[data-testid="edit-profile"]',
        SAVE_PROFILE_BUTTON: '[data-testid="save-profile"]',
        CANCEL_EDIT_BUTTON: '[data-testid="cancel-edit"]',
        START_SHOPPING_BUTTON: '[data-testid="start-shopping"]',

        // Personal information elements
        PROFILE_CARD: '.profile-card',
        PROFILE_NAME: '[data-testid="profile-name"]',
        PROFILE_EMAIL: '[data-testid="profile-email"]',
        PROFILE_NAME_INPUT: '[data-testid="profile-name-input"]',
        PROFILE_EMAIL_INPUT: '[data-testid="profile-email-input"]',

        // Order history elements
        ORDERS_CARD: '.orders-card',
        NO_ORDERS: '[data-testid="no-orders"]',
        ORDER_DATE: '.order-date',
        ORDER_TOTAL: '.order-total .value',
        ORDER_ITEMS: '.order-items'
    }

    elements = {
        profilePage: () => cy.get(this.selectors.PROFILE_PAGE),
        profileHeader: () => cy.get(this.selectors.PROFILE_HEADER),
        profileCard: () => cy.get(this.selectors.PROFILE_CARD),
        profileName: () => cy.get(this.selectors.PROFILE_NAME),
        profileEmail: () => cy.get(this.selectors.PROFILE_EMAIL),
        profileNameInput: () => cy.get(this.selectors.PROFILE_NAME_INPUT),
        profileEmailInput: () => cy.get(this.selectors.PROFILE_EMAIL_INPUT),
        ordersCard: () => cy.get(this.selectors.ORDERS_CARD),
        orderDate: () => cy.get(this.selectors.ORDER_DATE),
        orderTotal: () => cy.get(this.selectors.ORDER_TOTAL),
        editProfileButton: () => cy.get(this.selectors.EDIT_PROFILE_BUTTON),
        saveProfileButton: () => cy.get(this.selectors.SAVE_PROFILE_BUTTON),
        backToHomeButton: () => cy.get(this.selectors.BACK_TO_HOME_BUTTON),
        cancelEditButton: () => cy.get(this.selectors.CANCEL_EDIT_BUTTON),
        startShoppingButton: () => cy.get(this.selectors.START_SHOPPING_BUTTON),
        noOrders: () => cy.get(this.selectors.NO_ORDERS),
        orderItems: () => cy.get(this.selectors.ORDER_ITEMS)
    }

    // Override visit method for profile page
    visit() {
        super.visit('/profile');
    }

    verifyPersonalInformation() {
        this.elements.profileCard().should('be.visible');
        this.elements.profileName().should('be.visible');
        this.elements.profileEmail().should('be.visible');
    }

    verifyAccountDetails() {
        this.elements.profileHeader().should('be.visible');
        this.elements.profileCard().should('be.visible');
    }

    verifyOrderHistory() {
        this.elements.ordersCard().should('be.visible');
    }

    verifyEditableFields() {
        this.elements.profileNameInput().should('be.visible');
        this.elements.profileEmailInput().should('be.visible');
    }

    verifyOrderList() {
        this.elements.ordersCard().should('be.visible');
    }

    verifyOrderDetails() {
        this.elements.orderDate().should('be.visible');
        this.elements.orderTotal().should('be.visible');
    }

    clickEditProfile() {
        this.elements.editProfileButton().click();
    }

    saveProfileChanges() {
        this.elements.saveProfileButton().click();
    }

    clickBackToHome() {
        this.elements.backToHomeButton().click();
    }

    clickCancelEdit() {
        this.elements.cancelEditButton().click();
    }

    clickStartShopping() {
        this.elements.startShoppingButton().click();
    }

    // Profile-specific form methods
    updateProfileName(newName) {
        this.elements.profileNameInput().clear().type(newName);
    }

    updateProfileEmail(newEmail) {
        this.elements.profileEmailInput().clear().type(newEmail);
    }

    // Profile-specific verification methods
    verifyProfileUpdateConfirmation() {
        super.verifySuccessMessage();
    }

    verifyNoOrdersMessage() {
        this.elements.noOrders().should('be.visible');
    }

    // Override base methods for profile-specific behavior
    verifyMainContent() {
        this.elements.profilePage().should('be.visible');
    }
}

export default new ProfilePage();
