import BasePage from './BasePage';

// Cart Page Selectors
const SELECTORS = {
    // Main content
    MAIN_CONTENT: '[data-testid="cart-page"]',
    EMPTY_CART_MESSAGE: '[data-testid="empty-cart"]',
    CART_TITLE: 'h1[aria-label="Shopping Cart"]',
    PRODUCT_GRID: '.products-grid',
    PRODUCT_CARDS: '.product-card',

    // Cart items
    CART_ITEMS: '.cart-items',
    CART_ITEM: '.cart-item',
    ITEM_NAME: '.item-name',
    ITEM_IMAGE: '.item-image',
    ITEM_PRICE: '.item-price',
    ITEM_QUANTITY: '.quantity-select',
    REMOVE_ITEM_BUTTON: '.remove-item',

    // Cart summary
    CART_SUMMARY: '[data-testid="cart-summary"]',
    SUBTOTAL: '[data-testid="subtotal"]',

    // Actions
    CHECKOUT_BUTTON: '[data-testid="proceed-to-checkout"]',
    CONTINUE_SHOPPING_BUTTON: '[data-testid="continue-shopping"]',

    // Loading state
    LOADING: '.loading'
};

class CartPage extends BasePage {
    // Cart Page Elements
    elements = {
        mainContent: () => cy.get(SELECTORS.MAIN_CONTENT),
        cartTitle: () => cy.get(SELECTORS.CART_TITLE),
        continueShoppingButton: () => cy.get(SELECTORS.CONTINUE_SHOPPING_BUTTON),
        productGrid: () => cy.get(SELECTORS.PRODUCT_GRID),
        productCards: () => cy.get(SELECTORS.PRODUCT_CARDS),
        cartItems: () => cy.get(SELECTORS.CART_ITEMS),
        cartItem: (id) => cy.get(SELECTORS.CART_ITEM),
        itemImage: () => cy.get(SELECTORS.ITEM_IMAGE),
        itemName: () => cy.get(SELECTORS.ITEM_NAME),
        itemPrice: (id) => cy.get(SELECTORS.ITEM_PRICE),
        quantitySelector: (id) => cy.get(SELECTORS.ITEM_QUANTITY),
        removeButton: (id) => cy.get(SELECTORS.REMOVE_ITEM_BUTTON),
        cartSummary: () => cy.get(SELECTORS.CART_SUMMARY),
        subtotal: () => cy.get(SELECTORS.SUBTOTAL),
        proceedToCheckoutButton: () => cy.get(SELECTORS.CHECKOUT_BUTTON),
        emptyCartMessage: () => cy.get(SELECTORS.EMPTY_CART_MESSAGE),
        loading: () => cy.get(SELECTORS.LOADING)
    }

    // Override visit method for cart page
    visit() {
        super.visit('/cart');
    }

    // Cart-specific verification methods
    verifyCartItems() {
        this.elements.cartItems().should('be.visible');
    }

    verifyCartHeader() {
        this.elements.cartTitle().should('be.visible');
    }

    verifyCartSummary() {
        this.elements.cartSummary().should('be.visible');
    }

    verifyEmptyCart() {
        this.elements.emptyCartMessage().should('be.visible');
    }

    verifyCartItemDetails(itemId) {
        this.elements.itemImage().should('be.visible');
        this.elements.itemName().should('be.visible');
        this.elements.itemPrice(itemId).should('be.visible');
    }

    verifyQuantityUpdated(itemId, quantity) {
        this.elements.quantitySelector(itemId).should('have.value', quantity.toString());
    }

    verifyItemRemoved(itemId) {
        this.elements.cartItem(itemId).should('not.exist');
    }

    verifySubtotal(currencySymbol) {
        this.elements.subtotal().should('contain.text', currencySymbol);
    }

    // Cart-specific interaction methods
    clickProceedToCheckout() {
        this.elements.proceedToCheckoutButton().click();
    }

    clickContinueShopping() {
        this.elements.continueShoppingButton().click();
    }

    updateQuantity(itemId, quantity) {
        this.elements.quantitySelector(itemId).select(quantity.toString());
    }

    removeItem(itemId) {
        this.elements.removeButton(itemId).click();
    }

    // Cart-specific utility methods
    getCartItemCount() {
        return this.elements.cartItems().find(SELECTORS.CART_ITEM).its('length');
    }

    // Cart-specific verification methods
    verifyCheckoutRedirection() {
        super.verifyUrl('/checkout/address');
    }

    verifyHomepageRedirection() {
        super.verifyExactUrl('/');
    }

    verifyReturnedToBrowseProducts() {
        // Verify user is returned to homepage to browse more products
        super.verifyExactUrl('/');
        this.elements.productGrid().should('be.visible');
        this.elements.productCards().should('have.length.greaterThan', 0);
    }

    // Override base methods for cart-specific behavior
    verifyMainContent() {
        this.elements.mainContent().should('be.visible');
    }
}

export default new CartPage();
