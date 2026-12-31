describe('navigation', () => {
  it('shows the attention getter on the home page', () => {
    cy.visit('/')
    cy.contains('h1', 'Infinite universes').should('be.visible')
  })

  it('shows the about page', () => {
    cy.wait(30000)
    cy.visit('/about')
    cy.contains('h1', 'About the show').should('be.visible')
  })

  it('shows the not found page for a bad URL', () => {
    cy.visit('/banana')
    cy.contains('This page does not exist').should('be.visible')
  })

  it('moves between pages without a full reload', () => {
    cy.visit('/')
    cy.window().then((win) => {
      win.stillHere = true
    })
    cy.get('nav').contains('a', 'About').click()
    cy.location('pathname').should('eq', '/about')
    cy.window().should('have.property', 'stillHere', true)
  })

    it('shows the episode count from the API', () => {
    cy.wait(30000)
    cy.visit('/about')
    cy.get('#episode-count').should('contain', 'Episodes')
  })


})