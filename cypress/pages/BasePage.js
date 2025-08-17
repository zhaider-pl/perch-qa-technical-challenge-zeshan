class BasePage {
    // Common selectors that can be overridden by child classes
    selectors = {
        // Common page elements
        MAIN_CONTENT: '[data-testid="main-content"]',
        PAGE_TITLE: 'h1, .page-title',
        LOADING: '.loading',
        ERROR_MESSAGE: '[data-testid="error-message"]',
        SUCCESS_MESSAGE: '[data-testid="success-message"]',
        
        // Common navigation elements
        BACK_BUTTON: '[data-testid="back-button"]',
        CONTINUE_BUTTON: '[data-testid="continue-button"]',
        CANCEL_BUTTON: '[data-testid="cancel-button"]',
        SAVE_BUTTON: '[data-testid="save-button"]',
        
        // Common form elements
        FORM: '[data-testid="form"]',
        INPUT_FIELD: 'input, select, textarea',
        VALIDATION_ERROR: '[data-testid="validation-error"]'
    }

    elements = {
        // Common element getters
        mainContent: () => cy.get(this.selectors.MAIN_CONTENT),
        pageTitle: () => cy.get(this.selectors.PAGE_TITLE),
        loading: () => cy.get(this.selectors.LOADING),
        errorMessage: () => cy.get(this.selectors.ERROR_MESSAGE),
        successMessage: () => cy.get(this.selectors.SUCCESS_MESSAGE),
        
        // Common navigation elements
        backButton: () => cy.get(this.selectors.BACK_BUTTON),
        continueButton: () => cy.get(this.selectors.CONTINUE_BUTTON),
        cancelButton: () => cy.get(this.selectors.CANCEL_BUTTON),
        saveButton: () => cy.get(this.selectors.SAVE_BUTTON),
        
        // Common form elements
        form: () => cy.get(this.selectors.FORM),
        inputField: () => cy.get(this.selectors.INPUT_FIELD),
        validationError: () => cy.get(this.selectors.VALIDATION_ERROR)
    }

    // Common navigation methods
    visit(path = '/') {
        cy.visit(path);
    }

    goBack() {
        this.elements.backButton().click();
    }

    continue() {
        this.elements.continueButton().click();
    }

    cancel() {
        this.elements.cancelButton().click();
    }

    save() {
        this.elements.saveButton().click();
    }

    // Common verification methods
    verifyMainContent() {
        this.elements.mainContent().should('be.visible');
    }

    verifyPageTitle(expectedTitle) {
        this.elements.pageTitle().should('be.visible').and('contain.text', expectedTitle);
    }

    verifyLoadingState() {
        this.elements.loading().should('be.visible');
    }

    verifyNoLoadingState() {
        this.elements.loading().should('not.exist');
    }

    verifyErrorMessage() {
        this.elements.errorMessage().should('be.visible');
    }

    verifySuccessMessage() {
        this.elements.successMessage().should('be.visible');
    }

    verifyValidationErrors() {
        this.elements.validationError().should('be.visible');
    }

    // Common form interaction methods
    fillForm(formData) {
        Object.keys(formData).forEach(field => {
            const selector = `[data-testid="${field}-input"]`;
            cy.get(selector).clear().type(formData[field]);
        });
    }

    clearForm() {
        this.elements.inputField().clear();
    }

    submitForm() {
        this.elements.form().submit();
    }

    // Common assertion methods
    shouldBeVisible(selector) {
        cy.get(selector).should('be.visible');
    }

    shouldNotBeVisible(selector) {
        cy.get(selector).should('not.exist');
    }

    shouldContainText(selector, text) {
        cy.get(selector).should('contain.text', text);
    }

    shouldHaveValue(selector, value) {
        cy.get(selector).should('have.value', value);
    }

    shouldHaveLength(selector, length) {
        cy.get(selector).should('have.length', length);
    }

    // Common utility methods
    waitForElement(selector, timeout = 10000) {
        cy.get(selector, { timeout }).should('be.visible');
    }

    waitForElementToDisappear(selector, timeout = 10000) {
        cy.get(selector, { timeout }).should('not.exist');
    }

    scrollToElement(selector) {
        cy.get(selector).scrollIntoView();
    }

    // Common URL verification methods
    verifyUrl(path) {
        cy.url().should('include', path);
    }

    verifyExactUrl(path) {
        cy.url().should('eq', Cypress.config().baseUrl + path);
    }

    // Common localStorage methods
    setLocalStorageItem(key, value) {
        cy.window().then((win) => {
            win.localStorage.setItem(key, JSON.stringify(value));
        });
    }

    getLocalStorageItem(key) {
        return cy.window().then((win) => {
            return JSON.parse(win.localStorage.getItem(key) || 'null');
        });
    }

    clearLocalStorageItem(key) {
        cy.window().then((win) => {
            win.localStorage.removeItem(key);
        });
    }

    // Common fixture loading methods
    loadFixture(fixtureName) {
        return cy.fixture(fixtureName);
    }

    // Common element interaction methods
    clickElement(selector) {
        cy.get(selector).click();
    }

    typeInElement(selector, text) {
        cy.get(selector).clear().type(text);
    }

    selectOption(selector, option) {
        cy.get(selector).select(option);
    }

    checkElement(selector) {
        cy.get(selector).check();
    }

    uncheckElement(selector) {
        cy.get(selector).uncheck();
    }

    // Common element verification methods
    verifyElementExists(selector) {
        cy.get(selector).should('exist');
    }

    verifyElementDoesNotExist(selector) {
        cy.get(selector).should('not.exist');
    }

    verifyElementIsEnabled(selector) {
        cy.get(selector).should('be.enabled');
    }

    verifyElementIsDisabled(selector) {
        cy.get(selector).should('be.disabled');
    }

    verifyElementIsChecked(selector) {
        cy.get(selector).should('be.checked');
    }

    verifyElementIsNotChecked(selector) {
        cy.get(selector).should('not.be.checked');
    }
}

export default BasePage;
