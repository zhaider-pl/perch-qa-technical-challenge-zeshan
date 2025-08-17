import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';
import HomePage from '../../pages/HomePage';
import ProductPage from '../../pages/ProductPage';

Given('User navigates to a product page', () => {
    // Navigate to the first available product
    HomePage.clickViewDetailsButton();
});

Then('User can see comprehensive product information', () => {
    ProductPage.verifyProductInformation();
});

Then('User can understand the product\'s value and features', () => {
    ProductPage.verifyProductInformation();
    ProductPage.verifyAddToCartButton();
});

Then('User can easily navigate back to browse more products', () => {
    ProductPage.verifyBackNavigation();
});

When('User wants to purchase multiple items', () => {
    // This step describes user intent, no action needed
});

When('User chooses a quantity from the dropdown', () => {
    cy.fixture('testData').then((testData) => {
        ProductPage.selectQuantity(testData.quantities.medium);
    });
});

Then('the selected quantity is clearly displayed', () => {
    cy.fixture('testData').then((testData) => {
        ProductPage.verifySelectedQuantity(testData.quantities.medium);
    });
});

Then('User can change their selection before adding to cart', () => {
    cy.fixture('testData').then((testData) => {
        ProductPage.selectQuantity(testData.quantities.small);
        ProductPage.verifySelectedQuantity(testData.quantities.small);
    });
});

When('User has decided on the product and quantity', () => {
    // This step describes user intent, no action needed
    cy.fixture('testData').then((testData) => {
        ProductPage.selectQuantity(testData.quantities.small);
    });
});

When('User clicks the "Add to Cart" button', () => {
    ProductPage.clickAddToCart();
});

Then('the product is successfully added to User\'s cart', () => {
    // Verify the product was added to localStorage
    cy.fixture('testData').then((testData) => {
        cy.window().then((win) => {
            const cart = JSON.parse(win.localStorage.getItem('cart') || '[]');
            expect(cart).to.have.length.greaterThan(0);
            expect(cart[0]).to.have.property('quantity', testData.quantities.small);
        });
    });
});

Then('User is redirected to view their cart contents', () => {
    ProductPage.verifyCartRedirection();
});

When('User wants to adjust their purchase quantity', () => {
    // This step describes user intent, no action needed
});

When('User selects different quantities from the dropdown', () => {
    cy.fixture('testData').then((testData) => {
        ProductPage.selectQuantity(testData.quantities.large);
    });
});

Then('each selection is properly reflected', () => {
    cy.fixture('testData').then((testData) => {
        ProductPage.verifySelectedQuantity(testData.quantities.large);
    });
});

Then('User can make multiple changes before finalizing', () => {
    cy.fixture('testData').then((testData) => {
        ProductPage.selectQuantity(testData.quantities.default);
        ProductPage.verifySelectedQuantity(testData.quantities.default);
        ProductPage.selectQuantity(testData.quantities.extraLarge);
        ProductPage.verifySelectedQuantity(testData.quantities.extraLarge);
    });
});
