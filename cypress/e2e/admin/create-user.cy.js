import SideMenu from "../../pages/SideMenu";
import AdminUsersPage from "../../pages/AdminUsersPage";
import AddUserPage from "../../pages/AddUserPage";
import { buildUserData } from "../../support/helpers/userDataBuilder";

describe("Create user", () => {
  const sideMenu = new SideMenu();
  const adminUsersPage = new AdminUsersPage();
  const addUserPage = new AddUserPage();

  beforeEach(() => {
    cy.loginAsAdmin();
    cy.visit("/web/index.php/dashboard/index");
    sideMenu.openAdmin();
    adminUsersPage.clickAdd();
  });

  it("creates a new enabled ESS user from the admin module", () => {
    const userData = buildUserData();

    addUserPage.heading.should("be.visible");
    addUserPage.fillForm(userData);
    addUserPage.selectedEmployeeName.as("employeeName");
    addUserPage.save().its("response.statusCode").should("eq", 200);

    addUserPage.successToast.should("contain.text", "Success");
    cy.url().should("include", "/admin/viewSystemUsers");
    cy.get("@employeeName").should("not.be.empty");
  });
});