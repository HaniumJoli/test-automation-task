import SideMenu from "../../pages/SideMenu";
import AdminUsersPage from "../../pages/AdminUsersPage";

describe("Search user", () => {
  const sideMenu = new SideMenu();
  const adminUsersPage = new AdminUsersPage();
  const unknownUsername = "no_such_user_zzz999";

  beforeEach(() => {
    cy.loginAsAdmin();
    cy.visit("/web/index.php/dashboard/index");
    sideMenu.openAdmin();
  });

  it("shows no records for an unknown username", () => {
    adminUsersPage
      .searchByUsername(unknownUsername)
      .its("response.statusCode")
      .should("eq", 200);

    adminUsersPage.noRecordsMessage.should("be.visible");
    adminUsersPage.resultRows.should("not.exist");
  });
});
