import SideMenu from "../../pages/SideMenu";
import AdminUsersPage from "../../pages/AdminUsersPage";

describe("Admin navigation", () => {
  const sideMenu = new SideMenu();
  const adminUsersPage = new AdminUsersPage();

  beforeEach(() => {
    cy.loginAsAdmin();
    cy.visit("/web/index.php/dashboard/index");
  });

  it("opens the system users list from the side menu", () => {
    sideMenu.openAdmin();

    cy.url().should("include", "/admin/viewSystemUsers");
    adminUsersPage.heading.should("be.visible");
    adminUsersPage.addButton.should("be.visible");
  });
});