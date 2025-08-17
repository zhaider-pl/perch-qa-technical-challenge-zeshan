import BasePage from './BasePage';

class ProductPage extends BasePage {
    // Product Page Selectors
    selectors = {
        // Main content
        MAIN_CONTENT: '[data-testid="product-detail-page"]',

        // Basic product elements
        PRODUCT_NAME: '.product-name',
        PRODUCT_PRICE: '.product-price',
        PRODUCT_DESCRIPTION: '.product-description',
        PRODUCT_IMAGE: '.product-detail-image',
        ADD_TO_CART_BUTTON: '.add-to-cart-button',

        // Quantity selector
        QUANTITY_SELECTOR: '[data-testid="quantity-selector"]',
        QUANTITY_LABEL: 'label[for="quantity"]',

        // Navigation elements
        BACK_BUTTON: '[data-testid="back-to-products"]'
    }

    elements = {
        mainContent: () => cy.get(this.selectors.MAIN_CONTENT),
        backButton: () => cy.get(this.selectors.BACK_BUTTON),
        productImage: () => cy.get(this.selectors.PRODUCT_IMAGE),
        productName: () => cy.get(this.selectors.PRODUCT_NAME),
        productPrice: () => cy.get(this.selectors.PRODUCT_PRICE),
        productDescription: () => cy.get(this.selectors.PRODUCT_DESCRIPTION),
        quantitySelector: () => cy.get(this.selectors.QUANTITY_SELECTOR),
        quantityLabel: () => cy.get(this.selectors.QUANTITY_LABEL),
        addToCartButton: () => cy.get(this.selectors.ADD_TO_CART_BUTTON)
    }

    // Override visit method for product page
    visit(productId) {
        super.visit(`/product/${productId}`);
    }

    // Product-specific verification methods
    verifyProductInformation() {
        this.elements.productImage().should('be.visible');
        this.elements.productName().should('be.visible');
        this.elements.productPrice().should('be.visible');
        this.elements.productDescription().should('be.visible');
    }

    verifyAddToCartButton() {
        this.elements.addToCartButton().should('be.visible').and('contain.text', 'Add to Cart');
    }

    verifyBackNavigation() {
        this.elements.backButton().should('be.visible');
    }

    verifyQuantitySelector() {
        this.elements.quantitySelector().should('be.visible');
        this.elements.quantityLabel().should('be.visible');
    }

    // Product-specific interaction methods
    clickAddToCart() {
        this.elements.addToCartButton().click();
    }

    clickBackButton() {
        this.elements.backButton().click();
    }

    selectQuantity(quantity) {
        this.elements.quantitySelector().select(quantity.toString());
    }

    verifySelectedQuantity(quantity) {
        this.elements.quantitySelector().should('have.value', quantity.toString());
    }

    // Product-specific verification methods
    verifyCartRedirection() {
        super.verifyUrl('/cart');
    }

    // Override base methods for product-specific behavior
    verifyMainContent() {
        this.elements.mainContent().should('be.visible');
    }
}

export default new ProductPage();
