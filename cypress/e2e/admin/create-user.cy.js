import SideMenu from "../../pages/SideMenu";
import AdminUsersPage from "../../pages/AdminUsersPage";
import AddUserPage from "../../pages/AddUserPage";
import { buildUserData } from "../../support/helpers/userDataBuilder";
import EditUserPage from "../../pages/EditUserPage";

describe("Create user", () => {
  const sideMenu = new SideMenu();
  const adminUsersPage = new AdminUsersPage();
  const addUserPage = new AddUserPage();
  const editUserPage = new EditUserPage();

  beforeEach(() => {
    cy.loginAsAdmin();
    cy.visit("/web/index.php/dashboard/index");
    sideMenu.openAdmin();
    adminUsersPage.clickAdd();
  });

  it("creates a user, finds it and verifies its saved details", () => {
    const userData = buildUserData();

    addUserPage.heading.should("be.visible");
    addUserPage.fillForm(userData);
    addUserPage.selectedEmployeeName.as("employeeName");
    addUserPage.save().its("response.statusCode").should("eq", 200);

    addUserPage.successToast.should("contain.text", "Success");
    cy.url().should("include", "/admin/viewSystemUsers");
    cy.get("@employeeName").should("not.be.empty");

    adminUsersPage
      .searchByUsername(userData.username)
      .its("response.statusCode")
      .should("eq", 200);
    adminUsersPage.recordsFoundMessage.should(
      "contain.text",
      "(1) Record Found",
    );
    adminUsersPage
      .getRowByUsername(userData.username)
      .should("contain.text", userData.role)
      .and("contain.text", userData.status);

    adminUsersPage.openEditFor(userData.username);

    cy.url().should("include", "/admin/saveSystemUser/");
    editUserPage.heading.should("be.visible");
    cy.get("@employeeName").then((employeeName) => {
      editUserPage.assertDetails({ ...userData, employeeName });
    });
  });
});
