describe("TestRadio button",()=>
{
    it("radio buttons",()=>
    {
        cy.visit("https://www.learnaqa.info/?utm_source=chatgpt.com")
        cy.get("button[class='btn focus-visible btn-primary btn-lg w-full sm:w-auto']").click()
        cy.get('[name="full_name"]').should("be.visible")
        // cy.get('[name="full_name"]').type("Rubina").should("have.value","Rubina")
        cy.get('[name="full_name"]').type("Rubina").should("have.value","Rubina")
        cy.get('[name="email"]').type("rubina@yopmail.com").should("have.value","rubina@yopmail.com")
        cy.get('[name="password"]').type("Admin123").should("have.value","Admin123")
        cy.get("button[type='submit']").click({ force: true })
      
       

})
})