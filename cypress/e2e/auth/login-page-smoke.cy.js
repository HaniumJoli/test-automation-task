import LoginPage from "../../pages/LoginPage";

describe("Login page", () => {
  const loginPage = new LoginPage();

  it("displays the login form", () => {
    loginPage.visit();

    cy.url().should("include", "/auth/login");
    loginPage.usernameInput.should("be.visible");
    loginPage.passwordInput.should("be.visible");
    loginPage.loginButton.should("be.visible").and("contain.text", "Login");
  });
});