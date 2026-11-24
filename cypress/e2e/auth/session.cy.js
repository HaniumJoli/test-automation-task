import DashboardPage from "../../pages/DashboardPage";

describe("Admin session", () => {
  const dashboardPage = new DashboardPage();

  it("opens the dashboard directly after loginAsAdmin", () => {
    cy.loginAsAdmin();
    cy.visit("/web/index.php/dashboard/index");

    dashboardPage.heading.should("be.visible");
  });
});