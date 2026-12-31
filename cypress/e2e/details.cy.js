describe('character details', () => {
  beforeEach(() => {
    // Give the API a rest so it doesn't block us.
    cy.wait(30000)
  })

  it('shows the character named by the id in the URL', () => {
    cy.visit('/characters/2')
    cy.contains('h1', 'Morty Smith').should('be.visible')
    cy.contains('li', 'Species: Human').should('be.visible')
  })

  it('shows an error for a character that does not exist', () => {
    cy.visit('/characters/999999')
    cy.contains('Character not found').should('be.visible')
  })

  it('opens from a card and goes back', () => {
    cy.visit('/characters')
    cy.wait(30000)
    cy.get('.character-card').first().contains('a', 'Details').click()
    cy.location('pathname').should('eq', '/characters/1')
    // Give the API a rest so it doesn't block us.
    cy.wait(30000)
    cy.contains('button', 'Back').click()
    cy.location('pathname').should('eq', '/characters')
  })

  it('goes home when there is no earlier page', () => {
    cy.visit('/characters/2')
    cy.contains('button', 'Back').click()
    cy.location('pathname').should('eq', '/')
  })
})