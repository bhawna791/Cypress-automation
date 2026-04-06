// describe('Registration functionality',()=>
// {
//     it('Register new user',()=>
//     {
//       cy.visit("https://parabank.parasoft.com/parabank/index.htm")
//       cy.get("#loginPanel > form > div:nth-child(2) > input").type("Mike")
//       cy.get("#loginPanel > form > div:nth-child(4) > input").type("12345678")
//       cy.get("#loginPanel > form > div:nth-child(5) > input").click()
// })
// })
// dropdown without select tag
describe("Dropdown without select",()=>
{
    it.skip("dropdown without select tag",()=>
    {
        cy.visit("https://www.dummyticket.com/dummy-ticket-for-visa-application/")
        cy.get("#select2-billing_country-container").click()
        cy.get(".select2-search__field").type("italy").type("{enter}")
        cy.get("#select2-billing_country-container").should("have.text","italy")
    })
    //auto suggestion
    it.skip("dropdown without select tag",()=>
    {
        cy.visit("https://www.wikipedia.org/")
        cy.get("#searchInput").click()//click on input box
        cy.get("#searchInput").type("delhi")// type in input box what user want
        cy.get(".suggestion-title").contains("Delhi Sultanate").click()// to select single option
    })

     //iteration each and option then used juery function
     it("dropdown without select tag",()=>
    {
       cy.visit("https://www.google.com")
       cy.get("#APjFqb").type("cypress automation")
       cy.wait(3000)
       cy.get("div.wM6W7d>span").each(($el,index,$list)=>{
       if($el.text()== "cypress automation")
        {
         cy.wrap($el).click()
        }
     })})
})

