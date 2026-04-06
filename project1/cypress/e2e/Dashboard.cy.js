describe('Profile credential verification', () => {

  it('should verify profile email matches login email', () => {
    // Step 1: Login
    cy.visit("https://dev--ems-employee-diligentic.netlify.app/login")
    cy.get("input[name='email']").type("rohit@yopmail.com")
    cy.get("input[name='password']").type("Admin@123")
    cy.get("button[type='submit']").click()

    // Step 2: Verify dashboard is visible
    cy.url().should('include', '/dashboard');  
})

it("explicit assertion",()=>
{
   cy.visit("https://dev--ems-employee-diligentic.netlify.app/login")
    cy.get("input[name='email']").type("rohit@yopmail.com")
    cy.get("input[name='password']").type("Admin@123")
    cy.get("button[type='submit']").click()
    })


  let expName="XYZ" //function
  cy.get(".truncate text-sm leading-none font-medium").then( (x)=>   //x is variable
    {
          let actName = x.text()
         expect(actName).to.equal(expName)
  })


});


    