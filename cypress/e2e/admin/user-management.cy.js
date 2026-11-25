import LoginPage from "../../pages/LoginPage";
import DashboardPage from "../../pages/DashboardPage";
import SideMenu from "../../pages/SideMenu";
import AdminUsersPage from "../../pages/AdminUsersPage";
import AddUserPage from "../../pages/AddUserPage";
import EditUserPage from "../../pages/EditUserPage";
import { buildUserData } from "../../support/helpers/userDataBuilder";

describe("OrangeHRM user management", () => {
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();
  const sideMenu = new SideMenu();
  const adminUsersPage = new AdminUsersPage();
  const addUserPage = new AddUserPage();
  const editUserPage = new EditUserPage();

  it("creates a user, finds it and verifies its saved details", () => {
    const userData = buildUserData();

    cy.log("Steps 1 and 2: open the site and log in as admin");
    loginPage.visit();
    cy.env(["adminUsername", "adminPassword"]).then(
      ({ adminUsername, adminPassword }) => {
        loginPage.loginAs(adminUsername, adminPassword);
      },
    );
    cy.url().should("include", "/dashboard");
    dashboardPage.heading.should("be.visible");

    cy.log("Step 3: open the Admin module");
    sideMenu.openAdmin();
    cy.url().should("include", "/admin/viewSystemUsers");
    adminUsersPage.heading.should("be.visible");

    cy.log("Step 4: add a new user");
    adminUsersPage.clickAdd();
    addUserPage.heading.should("be.visible");
    addUserPage.fillForm(userData);
    addUserPage.selectedEmployeeName.as("employeeName");
    addUserPage.save().its("response.statusCode").should("eq", 200);
    addUserPage.successToast.should("contain.text", "Success");
    cy.url().should("include", "/admin/viewSystemUsers");

    cy.log("Step 5: search the created user");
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

    cy.log("Step 6: open the user and verify the saved details");
    adminUsersPage.openEditFor(userData.username);
    cy.url().should("include", "/admin/saveSystemUser/");
    editUserPage.heading.should("be.visible");
    cy.get("@employeeName").then((employeeName) => {
      editUserPage.assertDetails({ ...userData, employeeName });
    });
  });
});
