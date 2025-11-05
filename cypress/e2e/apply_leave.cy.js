/// <reference types="cypress" />
describe("OrangeHRM - Login and Apply Leave", () => {
  beforeEach(() => {
    cy.fixture("users").as("users");
  });

  it("logs in and applies leave successfully", function () {
    cy.login(this.users.admin.username, this.users.admin.password);

    // Navigate to Apply Leave
    cy.contains("Leave").click();
    cy.contains("Apply").click();

    // Wait for Apply form
    cy.get("h5").should("contain.text", "Apply Leave"); // adjust selector if needed

    // Select Leave Type
    cy.get(".oxd-select-text-input").first().click();
    cy.get(".oxd-select-dropdown").contains(this.users.leave.type).click();

    // Fill date fields (site uses input with placeholder yyyy-mm-dd sometimes)
    cy.get('input[placeholder="yyyy-mm-dd"]')
      .eq(0)
      .clear()
      .type(this.users.leave.from);
    cy.get('input[placeholder="yyyy-mm-dd"]')
      .eq(1)
      .clear()
      .type(this.users.leave.to);

    // Enter comment
    cy.get('textarea[placeholder="Type comment here"]').type(
      this.users.leave.comment
    );

    // Click Apply - safer to locate button with role/text
    cy.get('button[type="submit"]').contains("Apply").click();

    // Assert success - adjust based on app UI (toast, alert, or listing)
    cy.contains("Successfully").should("exist"); // fallback assertion; update to exact message if known

    // Optional: go to My Leave and verify record
    cy.contains("My Leave").click();
    cy.get("div.oxd-table").should("contain", this.users.leave.from);
  });
});
