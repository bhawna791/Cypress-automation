describe('Dashboard Profile Section Test', () => {

  // Runs before all tests in this block
  before(() => {
    // Visit login page
    cy.visit('https://dev--ems-employee-diligentic.netlify.app/dashboard')

    // Enter credentials and login
    cy.get('input[type="email"]').type('rohit@yopmail.com')
    cy.get('input[type="password"]').type('Admin@123')
    cy.get('button[type="submit"]').click()

    // Verify successful login
    cy.url().should('include', '/dashboard')
  })

  // Test: Profile section visibility
  it('Should display the profile section on the right side', () => {
    cy.get('[data-testid="profile-section"]').should('be.visible')
  })

  // Test: Verify profile name/email displayed
  it('Should display correct user name and email', () => {
    cy.get('[data-testid="profile-name"]').should('contain.text', 'Rohit')
    cy.get('[data-testid="profile-email"]').should('contain.text', 'rohit@yopmail.com')
  })

  // Test: Clicking profile expands options
  it('Should open profile dropdown when clicked', () => {
    cy.get('[data-testid="profile-section"]').click()
    cy.get('[data-testid="profile-dropdown"]').should('be.visible')
  })

  // Test: Logout functionality
  it('Should logout successfully from profile', () => {
    cy.get('[data-testid="profile-section"]').click()
    cy.get('[data-testid="logout-button"]').click()
    cy.url().should('include', '/login')
  })

})