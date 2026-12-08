describe('Rick and Morty Navigation', () => {

  it('displays the Home page', () => {
    cy.visit('/');
    cy.contains('Hey').should('be.visible');
  });

  it('navigates to the About page', () => {
    cy.visit('/');
    cy.contains('About').click();
    cy.url().should('include', '/about');
    cy.contains('About Rick and Morty').should('be.visible');
  });

  it('navigates to the Characters page', () => {
    cy.visit('/');
    cy.contains('Characters').click();
    cy.url().should('include', '/characters');
    cy.contains('Rick and Morty Characters').should('be.visible');
  });

  it('displays character cards', () => {
    cy.visit('/characters');
    cy.get('.card', { timeout: 15000 }).should('have.length', 20);
    cy.contains('Rick Sanchez').should('be.visible');
    cy.get('.card-img-top').first().should('be.visible');
  });

  it('navigates between character pages', () => {
    cy.intercept({
      method: 'GET',
      pathname: '/api/character',
      query: { page: '1' }
    }).as('pageOne');

    cy.intercept({
      method: 'GET',
      pathname: '/api/character',
      query: { page: '2' }
    }).as('pageTwo');

    cy.visit('/characters');
    cy.wait('@pageOne');

    cy.contains('Page 1 of').should('be.visible');
    cy.contains('button', 'Previous').should('be.disabled');

    cy.contains('.card-title', 'Rick Sanchez', { timeout: 15000 })
      .should('be.visible');

    cy.contains('button', 'Next').click();
    cy.wait('@pageTwo');

    cy.contains('Page 2 of').should('be.visible');

    cy.contains('.card-title', 'Aqua Morty', { timeout: 15000 })
      .should('be.visible');

    cy.intercept({
      method: 'GET',
      pathname: '/api/character',
      query: { page: '1' }
    }).as('returnToPageOne');

    cy.contains('button', 'Previous').click();

    cy.wait('@returnToPageOne', { timeout: 60000 })
      .its('response.statusCode')
      .should('eq', 200);

    cy.contains('Page 1 of').should('be.visible');

    cy.contains('.card-title', 'Rick Sanchez', { timeout: 15000 })
      .should('be.visible');

    cy.contains('button', 'Previous').should('be.disabled');
});

  it('displays the 404 Not Found page', () => {
    cy.visit('/randompage');
    cy.contains('404 - Page Not Found').should('be.visible');
  });
  it('navigates to character details using View Details', () => {
    cy.visit('/characters');

    cy.get('.card', { timeout: 15000 })
        .first()
        .contains('button', 'View Details')
        .click();

    cy.url().should('include', '/characters/1');

    cy.contains('Character Details').should('be.visible');
  
});
it('displays individual character information', () => {
    cy.visit('/characters/1');

    cy.contains('Rick Sanchez', { timeout: 15000 })
        .should('be.visible');

    cy.contains('Status: Alive').should('be.visible');
    cy.contains('Species: Human').should('be.visible');
    cy.contains('Gender: Male').should('be.visible');
    cy.contains('Origin: Earth (C-137)').should('be.visible');

    cy.get('.card-img-top').should('be.visible');
});
it('displays different characters based on the URL id', () => {
    cy.visit('/characters/1');

    cy.contains('Rick Sanchez', { timeout: 15000 })
        .should('be.visible');

    cy.visit('/characters/2');

    cy.contains('Morty Smith', { timeout: 15000 })
        .should('be.visible');
});
it('configures episode links to open in a new tab', () => {
    cy.visit('/characters/1');

    cy.contains('a', /^Episode 1$/, { timeout: 15000 })
        .should('be.visible')
        .and('have.attr', 'href',
            'https://rickandmortyapi.com/api/episode/1');

    cy.contains('a', /^Episode 1$/)
        .should('have.attr', 'target', '_blank');
});

});
