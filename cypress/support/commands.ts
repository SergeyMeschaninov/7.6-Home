Cypress.Commands.add('auth', (email, password) => {
  cy.contains('Log in').click();
  cy.get('#mail').type(email);
  cy.get('#pass').type(password);
  cy.contains('Submit').click();
});

Cypress.Commands.add('addBook', (title, desc, author) => {
  cy.contains('Add new').click();
  cy.get('#title').type(title);
  cy.get('#description').type(desc);
  cy.get('#authors').type(author);
});