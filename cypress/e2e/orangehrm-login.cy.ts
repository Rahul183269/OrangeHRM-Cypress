
import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';

describe('OrangeHRM E2E Tests', () => {

  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();

  beforeEach(() => {
    loginPage.visit();
  });

  // Test 1: Valid login
  it('should login with valid credentials', () => {
    cy.fixture('users').then((users) => {
      loginPage.login(
        users.validUser.username,
        users.validUser.password
      );

      dashboardPage.verifyDashboard();
    });
  });

  // Test 2: Invalid login
  it('should reject invalid credentials', () => {
    cy.fixture('users').then((users) => {
      loginPage.login(
        users.invalidUser.username,
        users.invalidUser.password
      );

      cy.contains('Invalid credentials').should('be.visible');
    });
  });

  // Test 3: Empty credentials
  it('should show validation for empty credentials', () => {
    loginPage.clickLogin();

    cy.get('[name="username"]')
      .should('have.class', 'oxd-input--error');

    cy.get('[name="password"]')
      .should('have.class', 'oxd-input--error');
  });

  // Test 4: Monitor users API
  it('should intercept the users API request', () => {
    loginPage.login('Admin', 'admin123');

    cy.intercept('GET', '**/users**').as('getUsers');

    dashboardPage.openAdmin();

    cy.wait('@getUsers').then((interception) => {
      expect(interception.response?.statusCode).to.equal(200);
    });
  });

  // Test 5: Mock users API failure
  it('should mock a users API server error', () => {
    loginPage.login('Admin', 'admin123');

    cy.intercept('GET', '**/users**', {
      statusCode: 500,
      body: {
        message: 'Internal Server Error'
      }
    }).as('usersError');

    dashboardPage.openAdmin();

    cy.wait('@usersError').then((interception) => {
      expect(interception.response?.statusCode).to.equal(500);
      expect(interception.response?.body.message)
        .to.equal('Internal Server Error');
    });
  });

});
