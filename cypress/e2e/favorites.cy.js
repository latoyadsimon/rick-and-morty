const addFavorite = (index) => {
  cy.get('.character-card').eq(index).contains('button', 'Add favorite').click()
}

const openFavorites = () => {
  cy.get('nav').contains('a', 'Favorites').click()
}

describe('favorites', () => {
//   beforeEach(() => {
//     cy.visit('/characters')
//     cy.get('.character-card').should('have.length', 20)
//   })
  beforeEach(() => {
    // Give the API a rest between tests so it doesn't block us.
    cy.wait(30000)
    cy.visit('/characters')
    cy.get('.character-card').should('have.length', 20)
  })

  it('shows all four favorites on the favorites page', () => {
    addFavorite(0)
    addFavorite(1)
    addFavorite(2)
    addFavorite(3)
    openFavorites()
    cy.location('pathname').should('eq', '/favorites')
    cy.get('.character-card').should('have.length', 4)
  })

  it('does not allow a fifth favorite', () => {
    addFavorite(0)
    addFavorite(1)
    addFavorite(2)
    addFavorite(3)
    cy.get('.character-card').eq(4).contains('button', 'Favorites full').should('be.disabled')
  })

  it('frees a spot when a favorite is removed', () => {
    addFavorite(0)
    addFavorite(1)
    addFavorite(2)
    addFavorite(3)
    cy.get('.character-card').eq(0).contains('button', 'Remove favorite').click()
    addFavorite(4)
    cy.get('.character-card').eq(4).contains('button', 'Remove favorite').should('be.visible')
  })

  it('removes a favorite from the favorites page', () => {
    addFavorite(0)
    openFavorites()
    cy.contains('button', 'Remove favorite').click()
    cy.contains('No favorites yet').should('be.visible')
  })

  it('returns to the same page of results after opening a character', () => {
    cy.contains('button', 'Next').click()
    cy.contains('.character-card', 'Rick Sanchez').should('not.exist')
    cy.wait(30000)
    cy.get('.character-card').first().contains('a', 'Details').click()
    cy.location('pathname').should('eq', '/characters/21')
    // This test loads several pages, so the API needs another rest here.
    cy.wait(30000)
    cy.contains('button', 'Back').click()
    cy.get('.character-card').should('have.length', 20)
    cy.contains('.character-card', 'Rick Sanchez').should('not.exist')
  })
})