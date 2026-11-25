export default class EditUserPage {
  get heading() {
    return cy.contains("h6", "Edit User");
  }

  get roleSelect() {
    return cy
      .contains(".oxd-input-group", "User Role")
      .find(".oxd-select-text-input");
  }

  get employeeNameInput() {
    return cy.get('input[placeholder="Type for hints..."]');
  }

  get statusSelect() {
    return cy
      .contains(".oxd-input-group", "Status")
      .find(".oxd-select-text-input");
  }

  get usernameInput() {
    return cy.contains(".oxd-input-group", "Username").find("input");
  }

  assertDetails({ role, employeeName, username, status }) {
    this.roleSelect.should("have.text", role);
    this.employeeNameInput.should("have.value", employeeName);
    this.statusSelect.should("have.text", status);
    this.usernameInput.should("have.value", username);
  }
}
