/// <reference types="cypress" />

 describe("Créer un compte puis se connecter avec le nouvel utilisateur", () => {
    const username = "aqwxcvbn";
    const password = "aqwxcvbn";

    beforeEach(() => {
      cy.visit("https://www.demoblaze.com/");
    });

    it("Créer compte", () => {
      cy.get("#signin2").click();
      cy.get("#sign-username").type(username, { force: true });
      cy.get("#sign-password").type(password, { force: true });
      cy.get(".btn-primary").contains("Sign up").click();

      // Vérifier l'alerte
      cy.on("window:alert", (alertText) => {
        expect(alertText).to.equal("Sign up successful.");
      });
    });
 })
aaaaaa
