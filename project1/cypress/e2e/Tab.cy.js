describe("Handle tab",()=>
{
    it("Handle tab",()=>
    {
        cy.visit("https://the-internet.herokuapp.com/windows")//parent tab
        cy.get(".example>a").invoke("removeAttr","target").click()//invoke method is used as a parameter to remove attribute
        cy.url().should("include","https://the-internet.herokuapp.com/windows/new")
        cy.wait(5000)
         //operations
        cy.go("back");// child tab
    })
   
    
})