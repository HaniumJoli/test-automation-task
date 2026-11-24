import LoginPage from "../../pages/LoginPage";
import DashboardPage from "../../pages/DashboardPage";

describe("Admin login", () => {
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();

  beforeEach(() => {
    loginPage.visit();
  });

  it("logs in with valid admin credentials", () => {
    cy.env(["adminUsername", "adminPassword"]).then(
      ({ adminUsername, adminPassword }) => {
        loginPage.loginAs(adminUsername, adminPassword);
      },
    );

    cy.url().should("include", "/dashboard");
    dashboardPage.heading.should("be.visible");
  });
});