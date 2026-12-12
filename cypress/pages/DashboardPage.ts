
class DashboardPage {
  dashboardHeader = '.oxd-topbar-header-breadcrumb';
  adminMenu = '.oxd-main-menu-item';

  verifyDashboard() {
    cy.url().should('include', '/dashboard');
  }

  openAdmin() {
    cy.contains(this.adminMenu, 'Admin').click();
  }

  verifyAdminPage() {
    cy.url().should('include', '/admin/viewSystemUsers');
  }
}

export default DashboardPage;
