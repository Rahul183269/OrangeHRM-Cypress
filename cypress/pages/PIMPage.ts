
class PIMPage {
  // Add Employee form
  firstNameInput = 'input[placeholder="First Name"]';
  lastNameInput = 'input[placeholder="Last Name"]';
  employeeIdInput = '.orangehrm-employee-id input';
  saveButton = 'button[type="submit"]';

  // Employee List form
  employeeNameInput = 'input[placeholder="Type for hints..."]';
  employeeIdSearchInput = '.oxd-grid-item:nth-child(2) input';

  // Navigation
  openPIM() {
    cy.contains('.oxd-main-menu-item', 'PIM').click();
  }

  openAddEmployee() {
    cy.contains(
      '.oxd-topbar-body-nav-tab-item',
      'Add Employee'
    ).click();
  }

  openEmployeeList() {
    cy.contains(
      '.oxd-topbar-body-nav-tab-item',
      'Employee List'
    ).click();
  }

  // Add Employee actions
  enterFirstName(firstName: string) {
    cy.get(this.firstNameInput).type(firstName);
  }

  enterLastName(lastName: string) {
    cy.get(this.lastNameInput).type(lastName);
  }

  getEmployeeId() {
    return cy.get(this.employeeIdInput);
  }

  saveEmployee() {
    cy.get(this.saveButton).click();
  }

  createEmployee(firstName: string, lastName: string) {
    this.enterFirstName(firstName);
    this.enterLastName(lastName);
    this.saveEmployee();
  }

  // Employee List actions
  searchEmployee(name: string) {
    cy.get(this.employeeNameInput)
      .first()
      .type(name);

    cy.contains('button', 'Search').click();
  }

  searchByEmployeeId(employeeId: string) {
    cy.get(this.employeeIdSearchInput).type(employeeId);
    cy.contains('button', 'Search').click();
  }

  verifyEmployeeExists(firstName: string, lastName: string) {
    cy.contains('.oxd-table-row', firstName)
      .should('contain', lastName)
      .and('be.visible');
  }
}

export default PIMPage;
