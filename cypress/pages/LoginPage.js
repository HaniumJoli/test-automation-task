export default class LoginPage {
    get usernameInput() {
        return cy.get('input[name="username"]');
    }

    get passwordInput() {
        return cy.get('input[name="password"]');
    }

    get loginButton() {
        return cy.get('button[type="submit"]');
    }
    get errorAlert() {
        return cy.get(".oxd-alert-content-text");
    }

    visit() {
        cy.visit("/");
    }

    enterUsername(username) {
        this.usernameInput.type(username);
    }

    enterPassword(password) {
        this.passwordInput.type(password, { log: false });
    }

    submit() {
        this.loginButton.click();
    }

    loginAs(username, password) {
        this.enterUsername(username);
        this.enterPassword(password);
        this.submit();
    }
}
