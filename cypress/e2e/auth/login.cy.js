import LoginPage from "../../pages/LoginPage";
import DashboardPage from "../../pages/DashboardPage";

describe("Admin login", () => {
    const loginPage = new LoginPage();
    const dashboardPage = new DashboardPage();
    const invalidPassword = "wrong-password-1";

    beforeEach(() => {
        loginPage.visit();
    });

    it("logs in with valid admin credentials", () => {
        cy.env(["adminUsername", "adminPassword"]).then(
            ({ adminUsername, adminPassword }) => {
                loginPage.loginAs(adminUsername, adminPassword);
            },
        );

        cy.url().should("include", "/dashboard");
        dashboardPage.heading.should("be.visible");
    });
    it("rejects an invalid password", () => {
        cy.env(["adminUsername"]).then(({ adminUsername }) => {
            loginPage.loginAs(adminUsername, invalidPassword);
        });

        loginPage.errorAlert
            .should("be.visible")
            .and("contain.text", "Invalid credentials");
        cy.url().should("include", "/auth/login");
    });
});
