describe('Book App Tests', () => {

  beforeEach(() => {
    cy.visit('localhost:3000');
  });

  it('successfully login', () => {
    cy.auth('test@test.com', 'test');
    cy.contains('Добро пожаловать test@test.com').should('be.visible');
  });

  it('entering an invalid password', () => {
    cy.auth('test@test.com', 'room');
    cy.get('.mb-3.pl-4.text-danger.font-weight-bold.collapse.show').should('be.visible');
  });

  it('entering an invalid email', () => {
    cy.auth('test@test1.com', 'test');
    cy.get('.mb-3.pl-4.text-danger.font-weight-bold.collapse.show').should('be.visible');
  });

  it('Should add book to favorite', () => {
    cy.auth('test@test.com', 'test');
    cy.addBook('Ведьмак', 'Книга о ведьмаке', 'Анджей Сапковский');
    cy.contains("add to favorite").last().click();
    cy.contains('Submit').click();
  });

  it('Delete book from favorites', () => {
    cy.auth('test@test.com', 'test');
    cy.contains("Favorites").click();
    cy.contains('Delete from favorite').first().click();
    cy.contains("Please add some book to favorit on home page!").should('be.visible');
  });

  it('Checking the display of empty favorite books', () => {
    cy.auth('test@test.com', 'test');
    cy.contains("Favorites").click();
    cy.contains("Please add some book to favorit on home page!").should('be.visible');
  });

  it('Adding a book to favorites in the main menu', () => {
    cy.auth('test@test.com', 'test');
    cy.addBook('Ведьмак', 'Книга о ведьмаке', 'Анджей Сапковский');
    cy.contains('Submit').click();
    cy.contains("Add to favorite").click();
    cy.contains("Favorites").click();
    cy.contains("Ведьмак").should('be.visible');
  })
})