export default class DashboardPage {
  get heading() {
    return cy.contains("h6", "Dashboard");
  }
}