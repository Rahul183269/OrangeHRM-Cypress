import './commands';
/// <reference types="cypress" />

Cypress.Commands.add('login', (username: string, password: string) => {
  cy.get('[name="username"]').type(username);

  cy.get('[name="password"]').type(password);

  cy.get('button[type="submit"]').click();
});

declare global {
  namespace Cypress {
    interface Chainable {
      login(username: string, password: string): Chainable<void>;
    }
  }
}
