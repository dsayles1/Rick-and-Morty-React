
describe('Rick and Morty Favorites', () => {

    it('navigates to the Favorites page', () => {
        cy.visit('/');
        cy.contains('a', 'Favorites').click();
        cy.url().should('include', '/favorites');
        cy.contains('Favorite Characters').should('be.visible');
    });

    it('displays an empty favorites message', () => {
        cy.visit('/favorites');
        cy.contains('Favorites: 0 / 4').should('be.visible');
        cy.contains('You have no favorite characters yet.')
            .should('be.visible');
    });

    it('adds a character to Favorites', () => {
        cy.visit('/characters');

        cy.get('.card', { timeout: 15000 })
            .first()
            .contains('button', 'Add Favorite')
            .click();

        cy.contains('Favorites: 1 / 4').should('be.visible');

        cy.contains('a', 'Favorites').click();

        cy.get('.card').should('have.length', 1);
        cy.contains('Rick Sanchez').should('be.visible');
    });

    it('removes a character from the Characters page', () => {
        cy.visit('/characters');

        cy.get('.card', { timeout: 15000 })
            .first()
            .contains('button', 'Add Favorite')
            .click();

        cy.get('.card')
            .first()
            .contains('button', 'Remove Favorite')
            .click();

        cy.contains('Favorites: 0 / 4').should('be.visible');
    });

    it('removes a character from the Favorites page', () => {
        cy.visit('/characters');

        cy.get('.card', { timeout: 15000 })
            .first()
            .contains('button', 'Add Favorite')
            .click();

        cy.contains('a', 'Favorites').click();

        cy.contains('button', 'Remove Favorite').click();

        cy.contains('Favorites: 0 / 4').should('be.visible');

        cy.contains('You have no favorite characters yet.')
            .should('be.visible');

        cy.get('.card').should('not.exist');
    });

    it('prevents adding more than four favorites', () => {
        cy.visit('/characters');

        cy.get('.card', { timeout: 15000 })
            .should('have.length', 20);

        for (let i = 0; i < 4; i++) {
            cy.get('.card')
                .eq(i)
                .contains('button', 'Add Favorite')
                .click();
        }

        cy.contains('Favorites: 4 / 4').should('be.visible');

        cy.get('.card')
            .eq(4)
            .contains('button', 'Add Favorite')
            .should('be.disabled');

        cy.contains('a', 'Favorites').click();

        cy.get('.card').should('have.length', 4);
    });

    it('allows another favorite after removing one', () => {
        cy.visit('/characters');

        cy.get('.card', { timeout: 15000 })
            .should('have.length', 20);

        for (let i = 0; i < 4; i++) {
            cy.get('.card')
                .eq(i)
                .contains('button', 'Add Favorite')
                .click();
        }

        cy.get('.card')
            .first()
            .contains('button', 'Remove Favorite')
            .click();

        cy.contains('Favorites: 3 / 4').should('be.visible');

        cy.get('.card')
            .eq(4)
            .contains('button', 'Add Favorite')
            .should('be.enabled')
            .click();

        cy.contains('Favorites: 4 / 4').should('be.visible');

        cy.contains('a', 'Favorites').click();

        cy.get('.card').should('have.length', 4);
    });

});
