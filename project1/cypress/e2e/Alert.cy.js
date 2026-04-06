describe("JS alert window",()=>
{
    it.skip("Alert with ok",()=>
    {
       cy.visit("https://the-internet.herokuapp.com/javascript_alerts")
       cy.get("#content > div > ul > li:nth-child(1) > button").click()

// it is used becoz cypress closed the alert by clicking on on , but if user want to validate the
// error then cy.on method used by expect assertion



       cy.on("window:alert",(t)=>   // window:alert is event stored in t variable
       {
               expect(t).to.contains("I am a JS Alert")// just to validate the alert window conatin this text
            })
            //alert window automatically closed by cypress
           // if we need to validate the text after closing then verify like below
            cy.get("#result").should("have.text","You successfully clicked an alert")
    })
    it("Confirmation Alert with ok and cancel",()=>
    {
       cy.visit("https://the-internet.herokuapp.com/javascript_alerts")
       cy.get("button[onclick='jsConfirm()']").click()


       //window:confirm is used for confirmation alert message.
       cy.on("window:confirm",(y)=>  //verify message in alert window
      {
         expect(y).to.contains("I am a JS Confirm")
      })
       cy.get("#result").should("have.text","you clicked: OK")

      cy.on("window:confirm",()=>false)// it is used to close by clicking on cancel button
        cy.get("button[onclick='jsConfirm()']").click()
      cy.get("#result").should("have.text","you clicked: Cancel") // assertion to verify
    })
})