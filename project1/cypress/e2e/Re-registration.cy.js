describe('Registration functionality',()=>
{
    it('Register new user',()=>
    {
      cy.visit("https://parabank.parasoft.com/parabank/index.htm")
      cy.get("#loginPanel > p:nth-child(3) > a").click()
      cy.get('[name="customer.firstName"]').type('  RCV  ')
      cy.get(':nth-child(2) > [width="20%"]').type('Academy')
      cy.get('[name="customer.address.street"]').type('USA')
      cy.get('[name="customer.address.city"]').type('berlin')
      cy.get('[name="customer.address.state"]').type('VIC')
      cy.get('[name="customer.address.zipCode"]').type('1000')
      cy.get('[name="customer.phoneNumber"]').type('000000')
      cy.get('[name="customer.ssn"]').type('111111')
      cy.get('[name="customer.username"]').type('Raja')
      cy.get('[name="customer.password"]').type('1234567')
      cy.get('[name="repeatedPassword"]').type('1234567')
      cy.get('[colspan="2"] > .button').click()
      cy.get("span[id='customer.username.errors']").should('have.text', 'This username already exists.')
    //  cy.get(':nth-child(10) > [width="50%"]').contains('username already exists')
    })
})
