import BasePage from './BasePage';

class AddressPage extends BasePage {
    // Address Page Selectors
    selectors = {
        // Address form
        ADDRESS_FORM: '[data-testid="address-form"]',
        FIRST_NAME_INPUT: '[data-testid="firstname-input"]',
        EMAIL_INPUT: '[data-testid="email-input"]',
        PHONE_INPUT: '[data-testid="phone-input"]',
        STREET_INPUT: '[data-testid="street-input"]',
        CITY_INPUT: '[data-testid="city-input"]',
        STATE_INPUT: '[data-testid="state-input"]',
        ZIP_CODE_INPUT: '[data-testid="zipcode-input"]',
        COUNTRY_INPUT: '[data-testid="country-input"]',

        // Validation
        VALIDATION_ERROR: '[data-testid="validation-error"]',

        // Actions
        BACK_BUTTON: '[data-testid="back-to-cart"]',
        CONTINUE_BUTTON: '[data-testid="continue-to-payment"]'
    }

    elements = {
        addressForm: () => cy.get(this.selectors.ADDRESS_FORM),
        firstNameInput: () => cy.get(this.selectors.FIRST_NAME_INPUT),
        emailInput: () => cy.get(this.selectors.EMAIL_INPUT),
        phoneInput: () => cy.get(this.selectors.PHONE_INPUT),
        streetInput: () => cy.get(this.selectors.STREET_INPUT),
        cityInput: () => cy.get(this.selectors.CITY_INPUT),
        stateInput: () => cy.get(this.selectors.STATE_INPUT),
        zipCodeInput: () => cy.get(this.selectors.ZIP_CODE_INPUT),
        countryInput: () => cy.get(this.selectors.COUNTRY_INPUT),
        validationErrors: () => cy.get(this.selectors.VALIDATION_ERROR),
        backButton: () => cy.get(this.selectors.BACK_BUTTON),
        continueButton: () => cy.get(this.selectors.CONTINUE_BUTTON)
    }

    // Override visit method for address page
    visit() {
        super.visit('/checkout/address');
    }

    // Address-specific verification methods
    verifyAddressForm() {
        this.elements.addressForm().should('be.visible');
    }

    verifyAddressFormFields() {
        const fields = [
            'firstNameInput',
            'emailInput',
            'phoneInput',
            'streetInput',
            'cityInput',
            'stateInput',
            'zipCodeInput',
            'countryInput'
        ];
        fields.forEach(field => {
            this.elements[field]().should('be.visible');
        });
    }

    // Address-specific interaction methods
    fillShippingAddress(addressData) {
        const fields = [
            { key: 'firstNameInput', dataKey: 'firstName' },
            { key: 'emailInput', dataKey: 'email' },
            { key: 'phoneInput', dataKey: 'phone' },
            { key: 'streetInput', dataKey: 'street' },
            { key: 'cityInput', dataKey: 'city' },
            { key: 'stateInput', dataKey: 'state' },
            { key: 'zipCodeInput', dataKey: 'zipCode' },
            { key: 'countryInput', dataKey: 'country' }
        ];
        fields.forEach(({ key, dataKey }) => {
            if (addressData[dataKey] !== undefined && addressData[dataKey] !== null) {
                this.elements[key]().type(addressData[dataKey]);
            }
        });
    }

    clickBackButton() {
        this.elements.backButton().click();
    }

    clickContinueButton() {
        this.elements.continueButton().click();
    }

    // Address-specific verification methods
    verifyValidationErrors() {
        super.verifyValidationErrors();
    }

    // Override base methods for address-specific behavior
    verifyMainContent() {
        this.elements.addressForm().should('be.visible');
    }
}

export default new AddressPage();
