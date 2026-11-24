export default class SideMenu {
  openAdmin() {
    cy.contains(".oxd-main-menu-item", "Admin").click();
  }
}