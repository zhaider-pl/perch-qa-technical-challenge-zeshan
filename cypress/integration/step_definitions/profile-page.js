import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps';
import HomePage from '../../pages/HomePage';
import ProfilePage from '../../pages/ProfilePage';

Given('User is on the homepage', () => {
    HomePage.visit();
});

Given('User is logged into their account', () => {
    // Simulate being logged in by setting user data in localStorage
    cy.fixture('users').then((users) => {
        const user = users.validUsers[0];
        cy.window().then((win) => {
            win.localStorage.setItem('user', JSON.stringify(user));
        });
    });
});

When('User navigates to their profile page', () => {
    ProfilePage.visit();
});

Then('User can see their personal information displayed', () => {
    ProfilePage.verifyPersonalInformation();
});

Then('User can view their account details and preferences', () => {
    ProfilePage.verifyAccountDetails();
});

Then('User can see their order history and saved addresses', () => {
    ProfilePage.verifyOrderHistory();
});

When('User wants to update their personal details', () => {
    // This step describes user intent, no action needed
});

When('User clicks the "Edit Profile" button', () => {
    ProfilePage.clickEditProfile();
});

Then('User can modify their name and email', () => {
    ProfilePage.verifyEditableFields();
});

Then('User can save the changes to update their profile', () => {
    ProfilePage.saveProfileChanges();
});

Then('User can see a list of their previous orders', () => {
    ProfilePage.verifyOrderList();
});

Then('User can view details of each order including status', () => {
    ProfilePage.verifyOrderDetails();
});

Then('User is redirected to the homepage', () => {
    cy.url().should('eq', Cypress.config().baseUrl + '/');
});

Then('User can no longer access their profile information', () => {
    // Try to access profile page - should redirect to login or show error
    ProfilePage.visit();
    // Should not be able to see profile information
    ProfilePage.elements.profilePage().should('not.exist');
});
