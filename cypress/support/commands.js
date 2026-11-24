import LoginPage from "../pages/LoginPage";

Cypress.Commands.add("loginAsAdmin", () => {
  cy.env(["adminUsername", "adminPassword"]).then(
    ({ adminUsername, adminPassword }) => {
      cy.session(
        adminUsername,
        () => {
          const loginPage = new LoginPage();
          loginPage.visit();
          loginPage.loginAs(adminUsername, adminPassword);
          cy.url().should("include", "/dashboard");
        },
        {
          validate() {
            cy.getCookie("orangehrm").should("exist");
          },
        },
      );
    },
  );
});
