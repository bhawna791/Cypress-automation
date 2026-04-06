describe("Assertions",()=>
{
 it("Implicit Assertion",()=>
{
    cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    cy.url().should("include","opensource-demo")//to check URL
    cy.url().should("eq","https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    cy.url().should("contain","orangehrmlive")

    //title()command, include is keyword pass a a paramter
    cy.title().should("include","Orange")//to check title
    .and("eq","OrangeHRM")
    .and("contain","HRM")

    cy.get("img[alt='company-branding']").should("be.visible")//exist is also used

    // cy.xpath("//a").should("have.length","6")

    cy.get("input[placeholder='Username']").type('Admin')
    cy.get("input[placeholder='Username']").should('have.value','Admin')
    cy.get("input[placeholder='Password']").type('admin123')
    cy.get("input[placeholder='Password']").should('have.value','admin123')
    cy.get("button[type='submit']").click()
})
})