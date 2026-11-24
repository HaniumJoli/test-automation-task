describe("Login page", () => {
  it("displays the login form", () => {
    cy.visit("/");

    cy.url().should("include", "/auth/login");
    cy.get('input[name="username"]').should("be.visible");
    cy.get('input[name="password"]').should("be.visible");
    cy.get('button[type="submit"]')
      .should("be.visible")
      .and("contain.text", "Login");
  });
});