describe("Log In screen", () => {

 beforeEach(() => {  //beforeEach function is used for common
    cy.visit("https://dev--ems-employee-diligentic.netlify.app/login");
  });

// 1.Normal flow- enter valid username and password

  it.skip("Should log in successfully with valid credentials", () => {
    cy.visit("https://dev--ems-employee-diligentic.netlify.app/login")
    cy.get("input[name='email']").type("emp@yopmail.com")
    cy.get("input[name='password']").type("Admin@123")
    cy.get("button[type='submit']").click()
  });

//2. Empty email address and password and then click on login button.

  it.skip("Should show error for empty email address and password", () => {
    cy.get("button[type='submit']").click()
    cy.get("body > main:nth-child(2) > div:nth-child(2) > form:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)").should('contain.text','please enter email address');
    cy.get("body > main > div > form > div > div:nth-child(2) > div.text-error.mt-\[4px\].mb-\[16px\].min-h-\[21px\].text-sm.leading-normal.font-normal").should('contain.text','Password is required');
  });

  //3. Enter valid email and invalid password

  it.skip("correct email and invalid password",()=>
    {
     cy.get("input[name='email']").type("emp@yopmail.com")
     cy.get("input[name='password']").type("Admin")
     cy.get("button[type='submit']").click()
     cy.get("body > section > ol > li > div:nth-child(3)").should("be.visible").should("contains.text","Invalid credentials")
});

//4. Enter invalid email and valid password
it.skip("correct invalid email and valid password",()=>
    {
     cy.get("input[name='email']").type("bha@yopmail.com")
     cy.get("input[name='password']").type("Admin@123")
     cy.get("button[type='submit']").click()
     cy.get("body > section > ol > li > div:nth-child(3)").should("be.visible").should("contains.text","Invalid credentials")
});


it("correct invalid email with wrong format and valid password",()=>
    {
     cy.get("input[name='email']").type("#$#$@yopmail.com")
     cy.get("input[name='password']").clear()
     cy.get("button[type='submit']").click()
     cy.contains("Please enter a valid email address");
     cy.contains("Password is required");
});
    });




