describe('characters', () => {
  beforeEach(() => {
    // Give the API a rest so it doesn't block us.
    cy.wait(30000)
    cy.visit('/characters')
  })

  it('shows a card with an image and information', () => {
    cy.get('.character-card').should('have.length', 20)
    cy.get('.character-card').first().find('img').should('have.attr', 'src')
    cy.get('.character-card').first().should('contain', 'Rick Sanchez')
  })

  it('loads the next and previous pages of results', () => {
    cy.contains('button', 'Previous').should('be.disabled')
    cy.contains('button', 'Next').click()
    cy.contains('.character-card', 'Rick Sanchez').should('not.exist')
    cy.wait(30000)
    cy.contains('button', 'Previous').click()
    cy.contains('.character-card', 'Rick Sanchez').should('be.visible')
  })
})