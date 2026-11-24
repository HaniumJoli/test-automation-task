export default class AdminUsersPage {
  get heading() {
    return cy.contains("h5", "System Users");
  }

  get addButton() {
    return cy.contains("button", "Add");
  }

  clickAdd() {
    this.addButton.click();
  }
}