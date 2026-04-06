describe("Prompt alert",()=>
{
    it("Prompt Alert",()=>{
        cy.visit("https://the-internet.herokuapp.com/javascript_alerts")
        

        //cy.window is a method, .then((win))-- When the window is open store it in the variable
        cy.window().then((win)=>{
            //cy.stub() is a method where we pass that variable win
            cy.stub(win, "prompt").returns("welcome")
        })
        cy.get("button[onclick='jsPrompt()']").click()
    })
})