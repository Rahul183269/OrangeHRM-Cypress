
class LoginPage {
  usernameInput = '[name="username"]';
  passwordInput = '[name="password"]';
  loginButton = 'button[type="submit"]';

  visit() {
    cy.visit('/auth/login');
  }

  enterUsername(username: string) {
    cy.get(this.usernameInput).type(username);
  }

  enterPassword(password: string) {
    cy.get(this.passwordInput).type(password);
  }

  clickLogin() {
    cy.get(this.loginButton).click();
  }

  login(username: string, password: string) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }
}

export default LoginPage;
