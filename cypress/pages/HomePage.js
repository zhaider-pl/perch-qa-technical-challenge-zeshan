import BasePage from './BasePage';

class HomePage extends BasePage {
    // Home Page Selectors
    selectors = {
        // Main content
        MAIN_CONTENT: '[data-testid="home-page"]',
        
        // Header elements
        PRODUCT_CATALOG_TITLE: 'h1, .product-catalog-title',
        PROFILE_BUTTON: '[data-testid="nav-to-profile"]',
        CART_BUTTON: '[data-testid="nav-to-cart"]',

        // Search and sort
        SEARCH_INPUT: 'input[placeholder*="Search products..."], [data-testid="product-search"]',
        SORT_BY_PRICE_BUTTON: 'button:contains("Sort by Price"), [data-testid="sort-price"]',

        // Product elements
        PRODUCT_CARDS: '.product-card',
        PRODUCT_IMAGES: '.product-card img',
        PRODUCT_NAMES: '.product-name',
        PRODUCT_PRICES: '.product-price',
        PRODUCT_DESCRIPTIONS: '.product-description',
        VIEW_DETAILS_BUTTONS: 'button:contains("View Details")',
        NO_RESULTS_MESSAGE: '[data-testid="no-results"]',
        PRODUCT_GRID: '.products-grid',
    }

    elements = {
        mainContent: () => cy.get(this.selectors.MAIN_CONTENT),
        productsGrid: () => cy.get(this.selectors.PRODUCT_GRID),
        productCatalogTitle: () => cy.get(this.selectors.PRODUCT_CATALOG_TITLE),
        productCards: () => cy.get(this.selectors.PRODUCT_CARDS),
        productImages: () => cy.get(this.selectors.PRODUCT_IMAGES),
        productNames: () => cy.get(this.selectors.PRODUCT_NAMES),
        productPrices: () => cy.get(this.selectors.PRODUCT_PRICES),
        productDescriptions: () => cy.get(this.selectors.PRODUCT_DESCRIPTIONS),
        searchField: () => cy.get(this.selectors.SEARCH_INPUT),
        sortButton: () => cy.get(this.selectors.SORT_BY_PRICE_BUTTON),
        noResultsMessage: () => cy.get(this.selectors.NO_RESULTS_MESSAGE),
        viewDetailsButtons: () => cy.get(this.selectors.VIEW_DETAILS_BUTTONS),
        profileButton: () => cy.get(this.selectors.PROFILE_BUTTON),
        cartButton: () => cy.get(this.selectors.CART_BUTTON)
    }

    // Override visit method for homepage
    visit() {
        super.visit('/');
    }

    // Homepage-specific verification methods
    verifyProductsGrid() {
        this.elements.productsGrid().should('be.visible');
    }

    verifyProductCatalogTitle() {
        this.elements.productCatalogTitle().should('be.visible').and('contain.text', 'Product Catalog');
    }

    verifyProductCards() {
        this.elements.productCards().should('have.length.greaterThan', 0);
    }

    verifyProductInformation() {
        this.elements.productImages().should('be.visible');
        this.elements.productNames().should('be.visible');
        this.elements.productPrices().should('be.visible');
        this.elements.productDescriptions().should('be.visible');
    }

    // Homepage-specific interaction methods
    searchForProduct(searchTerm) {
        this.elements.searchField().clear().type(searchTerm);
    }

    verifySearchResults(searchTerm) {
        if (searchTerm) {
            this.elements.productNames().each(($name) => {
                cy.wrap($name).should('contain.text', searchTerm);
            });
        }
    }

    clearSearch() {
        this.elements.searchField().clear();
    }

    clickSortButton() {
        this.elements.sortButton().click();
    }

    verifySortOrder(order) {
        if (order === 'asc') {
            this.elements.productPrices().then(($prices) => {
                const prices = Array.from($prices).map(el => parseFloat(el.textContent.replace('$', '')));
                const sortedPrices = [...prices].sort((a, b) => a - b);
                expect(prices).to.deep.equal(sortedPrices);
            });
        } else if (order === 'desc') {
            this.elements.productPrices().then(($prices) => {
                const prices = Array.from($prices).map(el => parseFloat(el.textContent.replace('$', '')));
                const sortedPrices = [...prices].sort((a, b) => b - a);
                expect(prices).to.deep.equal(sortedPrices);
            });
        }
    }

    verifyNoResultsMessage() {
        this.elements.noResultsMessage().should('be.visible');
    }

    // Navigation methods
    clickProfileButton() {
        this.elements.profileButton().click();
    }

    clickCartButton() {
        this.elements.cartButton().click();
    }

    clickViewDetailsButton(index = 0) {
        this.elements.viewDetailsButtons().eq(index).click();
    }
}

export default new HomePage();