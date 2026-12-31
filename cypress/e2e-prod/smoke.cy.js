describe('built site', () => {
  beforeEach(() => {
    // Give the API a rest so it doesn't block us.
    cy.wait(30000)
  })

  it('opens a page from its address and survives a refresh', () => {
    cy.visit('/#/about')
    cy.contains('h1', 'About the show').should('be.visible')
    cy.reload()
    cy.contains('h1', 'About the show').should('be.visible')
  })

  it('opens a character from its address', () => {
    cy.visit('/#/characters/2')
    cy.contains('h1', 'Morty Smith').should('be.visible')
  })
})