export default class AddUserPage {
    get heading() {
        return cy.contains("h6", "Add User");
    }

    get employeeInput() {
        return cy.get('input[placeholder="Type for hints..."]');
    }

    get usernameInput() {
        return cy.contains(".oxd-input-group", "Username").find("input");
    }

    get passwordInput() {
        return cy.get('input[type="password"]').eq(0);
    }

    get confirmPasswordInput() {
        return cy.get('input[type="password"]').eq(1);
    }

    get successToast() {
        return cy.get(".oxd-toast");
    }
    get selectedEmployeeName() {
        return this.employeeInput.invoke("val").should("not.be.empty");
    }

    selectOption(fieldLabel, optionText) {
        cy.contains(".oxd-input-group", fieldLabel)
            .find(".oxd-select-text")
            .click();
        cy.contains(".oxd-select-option", optionText).click();
    }

    selectEmployee(searchTerm) {
        cy.intercept("GET", "**/api/v2/pim/employees*").as("employeeLookup");
        this.employeeInput.type(searchTerm);
        cy.wait("@employeeLookup");
        cy.get(".oxd-autocomplete-option").should("have.length.greaterThan", 0);
        cy.get(".oxd-autocomplete-option")
            .first()
            .should("not.contain.text", "Searching")
            .click();
    }

    fillForm({ role, status, username, password, employeeSearchTerm }) {
        this.selectOption("User Role", role);
        this.selectEmployee(employeeSearchTerm);
        this.selectOption("Status", status);
        this.usernameInput.type(username);
        this.passwordInput.type(password, { log: false });
        this.confirmPasswordInput.type(password, { log: false });
    }

    save() {
        cy.intercept("POST", "**/api/v2/admin/users").as("createUser");
        cy.contains("button", "Save").click();
        return cy.wait("@createUser");
    }
}
