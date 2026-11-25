export default class AdminUsersPage {
  get heading() {
    return cy.contains("h5", "System Users");
  }

  get addButton() {
    return cy.contains("button", "Add");
  }

  get usernameFilter() {
    return cy.contains(".oxd-input-group", "Username").find("input");
  }

  get searchButton() {
    return cy.contains("button", "Search");
  }

  get recordsFoundMessage() {
    return cy.contains("Record Found");
  }

  get noRecordsMessage() {
    return cy.contains("No Records Found");
  }

  get resultRows() {
    return cy.get(".oxd-table-card");
  }

  clickAdd() {
    this.addButton.click();
  }

  getRowByUsername(username) {
    return cy.contains(".oxd-table-card", username);
  }

  searchByUsername(username) {
    cy.intercept("GET", "**/api/v2/admin/users?*username=*").as("searchUsers");
    this.usernameFilter.type(username);
    this.searchButton.click();
    return cy.wait("@searchUsers");
  }
  openEditFor(username) {
    this.getRowByUsername(username).find("i.bi-pencil-fill").click();
  }
}
