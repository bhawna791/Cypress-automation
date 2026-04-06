describe("Hook operations",()=>
{
before(()=>
{
  cy.log("****Login******")
})

after(()=>
{
  cy.log("Logout")
})

  beforeEach(()=>{
    cy.log("**** Launch App ******")
  })

   afterEach(()=>{
    cy.log("****  Not Launch App ******")
  })
    it("Hook",()=>
    {
      cy.log("****** Searching ******")
    })

    it("right click",()=>
    {
        cy.log("*****Advanced searching ******")   
    })

    it("Left click",()=>{
 {
      cy.log("**** Product ******")
    }
    })
   

});