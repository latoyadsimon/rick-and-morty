describe('search', () => {
  beforeEach(() => {
    // Give the API a rest so it doesn't block us.
    cy.wait(30000)
    cy.visit('/')
  })

  it('finds characters by name from any page', () => {
    cy.get('#character-search').type('morty')
    cy.contains('button', 'Search').click()
    cy.location('pathname').should('eq', '/characters')
    cy.contains('.character-card', 'Morty Smith').should('be.visible')
    cy.contains('.character-card', 'Rick Sanchez').should('not.exist')
  })

  it('shows a message when nobody matches, then recovers', () => {
    cy.get('#character-search').type('zzzzzz')
    cy.contains('button', 'Search').click()
    cy.contains('Could not load characters').should('be.visible')
    cy.get('#character-search').clear()
    cy.contains('button', 'Search').click()
    cy.contains('.character-card', 'Rick Sanchez').should('be.visible')
  })
})