describe("confirmation alert", () => {
  it("Confirmation Alert with OK and Cancel", () => {

    cy.visit("https://the-internet.herokuapp.com/javascript_alerts")

    // -------- OK scenario --------
    cy.on("window:confirm", (y) => {
      expect(y).to.contains("I am a JS Confirm")
      return true   // Click OK
    })

    cy.get("button[onclick='jsConfirm()']").click()
    cy.get("#result").should("have.text", "You clicked: Ok")

    // -------- Cancel scenario --------
    cy.on("window:confirm", () => false) // Click Cancel
    cy.get("button[onclick='jsConfirm()']").click()
    cy.get("#result").should("have.text", "You clicked: Cancel")
  })
})