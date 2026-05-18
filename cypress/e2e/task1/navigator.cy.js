describe('Navigation Tests', () => {

  beforeEach(() => {

    cy.visit('https://www.saucedemo.com')

    cy.get('[data-test="username"]')
      .should('be.visible')
      .type('standard_user')

    cy.get('[data-test="password"]')
      .should('be.visible')
      .type('secret_sauce')

    cy.get('[data-test="login-button"]')
      .should('be.visible')
      .click()
    
    cy.url().should('include', 'inventory')
  })

  // Navigation Test 1
  it('Open menu and verify page', () => {

    cy.get('#react-burger-menu-btn')
      .click()

    cy.get('#about_sidebar_link')
      .click()

    cy.url()
      .should('include', 'saucelabs')
  })

  // Navigation Test 2
  it('Visit two pages sequentially', () => {

    cy.get('.inventory_item_name')
      .first()
      .click()

    cy.get('.inventory_details_name')
      .should('be.visible')

    cy.go('back')

    cy.get('.title')
      .should('have.text', 'Products')
  })

})