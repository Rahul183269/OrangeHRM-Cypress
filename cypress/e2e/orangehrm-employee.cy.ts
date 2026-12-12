
import LoginPage from '../pages/LoginPage';
import PIMPage from '../pages/PIMPage';

describe('OrangeHRM Employee Management', () => {

  const loginPage = new LoginPage();
  const pimPage = new PIMPage();

  beforeEach(() => {
    loginPage.visit();
    loginPage.login('Admin', 'admin123');
    pimPage.openPIM();
  });

  it('should create, search and verify an employee', () => {
    cy.fixture('employees').then((data) => {
      const firstName = `${data.validEmployee.firstName}${Date.now()}`;
      const lastName = data.validEmployee.lastName;

      // Create employee
      pimPage.openAddEmployee();
      pimPage.createEmployee(firstName, lastName);

      cy.contains('Successfully Saved').should('be.visible');
      cy.intercept('GET', '**/employees**').as('getEmployees');

      // Search employee
      pimPage.openEmployeeList();
      pimPage.searchEmployee(firstName);

      cy.wait('@getEmployees').then((interception) => {
  expect(interception.response?.statusCode).to.equal(200);
});

      // Verify employee
      pimPage.verifyEmployeeExists(firstName, lastName);
    });
  });

});
