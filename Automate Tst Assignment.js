describe('Sauce Demo - End-to-End Purchase Flow', () => {
  
  it('should complete a purchase from login to logout', () => {
    // 1. Login [cite: 337]
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user'); // 
    cy.get('[data-test="password"]').type('secret_sauce'); // [cite: 322]
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html'); // 

    // 2. Select Products [cite: 342]
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click(); // Add 2 products [cite: 345]
    cy.get('.shopping_cart_badge').should('contain', '2'); // 

    // 3. Review Cart [cite: 347]
    cy.get('.shopping_cart_link').click();
    cy.get('.cart_item').should('have.length', 2); // 

    // 4. Checkout [cite: 351]
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="firstName"]').type('John');
    cy.get('[data-test="lastName"]').type('Doe');
    cy.get('[data-test="postalCode"]').type('12345');
    cy.get('[data-test="continue"]').click(); // [cite: 353]

    // 5. Verify Pricing [cite: 357]
    cy.get('.summary_subtotal_label').should('be.visible'); // 
    cy.get('.summary_total_label').should('be.visible');

    // 6. Complete Order [cite: 361]
    cy.get('[data-test="finish"]').click();
    cy.get('.complete-header').should('contain', 'Thank you for your order!'); // 

    // 7. Logout [cite: 366]
    cy.get('#react-burger-menu-btn').click();
    cy.get('#logout_sidebar_link').click();
    cy.url().should('eq', 'https://www.saucedemo.com/'); // 
  });
});