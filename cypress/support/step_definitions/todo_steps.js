import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

// Helper function to create a task via UI
// This simulates a user creating a task, which is necessary for data setup in a minimalist E2E context without direct API access.
const createTaskViaUI = (title, description = '', dueDate = '') => {
  cy.visit('/tasks/new');
  cy.contains('label', 'Titre *').next('input, textarea').clear().type(title);
  if (description) {
    cy.contains('label', 'Description').next('textarea').clear().type(description);
  }
  if (dueDate) {
    // Note: Cypress .type() for date inputs often needs exact string format 'YYYY-MM-DD'
    cy.contains('label', 'Échéance').next('input[type="date"]').clear().type(dueDate);
  }
  cy.contains('button', 'Créer').click();
  cy.url().should('eq', Cypress.config().baseUrl + '/');
};

// Given Steps
Given('je suis sur la page d\'accueil', () => {
  cy.visit('/');
});

Given('je suis sur la page de création de tâche', () => {
  cy.visit('/tasks/new');
});

Given('une tâche avec le titre {string} existe', (title) => {
  createTaskViaUI(title);
});

Given('une tâche avec le titre {string}, la description {string} et la date d\'échéance {string} existe', (title, description, dueDate) => {
  createTaskViaUI(title, description, dueDate);
});

Given('une tâche avec le titre {string} et le statut {string} existe', (title, status) => {
  // For 'PENDING', we just create it normally as it's the default status.
  // For other statuses (e.g., 'DONE'), this step would need to create and then modify the task's status.
  // Given the minimalist scope, we'll assume status is PENDING upon creation and updated later.
  // This step will only handle initial creation.
  createTaskViaUI(title);
  if (status.toUpperCase() === 'DONE') {
    // Assuming the task should be marked as DONE for this scenario setup
    cy.visit('/');
    cy.get('table tbody tr')
      .contains('td', title)
      .parent('tr')
      .contains('a', 'Terminer')
      .click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
    cy.get('table tbody tr')
      .contains('td', title)
      .parent('tr')
      .contains('span', 'DONE')
      .should('exist');
  }
});

Given('aucune tâche n\'existe \\(nécessite un état initial vide ou un nettoyage)', () => {
  // In a real application, this would involve a backend API call to clear data.
  // For a minimalist UI-only test, we assume the application starts in a clean state,
  // or that the previous tests have not left any tasks that would interfere with this scenario.
  // We'll verify the 'Aucune tâche disponible' message in the 'When je suis sur la page d\'accueil' step.
  // No specific action needed here for a truly minimalist UI test.
});

// When Steps
When('je remplis le champ {string} avec {string}', (fieldName, value) => {
  // Find label by text, then get its sibling input/textarea
  cy.contains('label', fieldName).next('input, textarea').clear().type(value);
});

When('je vide le champ {string}', (fieldName) => {
  cy.contains('label', fieldName).next('input, textarea').clear();
});

When('je clique sur le bouton {string}', (buttonText) => {
  cy.contains('button', buttonText).click();
});

When('je clique sur le lien {string}', (linkText) => {
  cy.contains('a', linkText).click();
});

When('je clique sur le lien {string} pour la tâche {string}', (linkText, taskTitle) => {
  cy.get('table tbody tr') // Get all task rows
    .contains('td', taskTitle) // Find the table cell with the task title
    .parent('tr') // Get the parent row of that cell
    .contains('a', linkText) // Find the link with the specified text within that row
    .click();
});

When('je navigue vers la page d\'édition d\'une tâche avec un ID inexistant', () => {
  cy.visit('/tasks/9999/edit', { failOnStatusCode: false }); // Allow non-2xx status codes for error pages
});


// Then Steps
Then('je devrais être redirigé vers la page d\'accueil', () => {
  cy.url().should('eq', Cypress.config().baseUrl + '/');
});

Then('je devrais être sur la page d\'édition de tâche', () => {
  cy.url().should('include', '/edit');
});

Then('je devrais voir le texte {string}', (text) => {
  cy.contains(text).should('be.visible');
});

Then('je ne devrais pas voir le texte {string}', (text) => {
  cy.contains(text).should('not.exist');
});

Then('je devrais voir une tâche avec le titre {string} et le statut {string}', (title, status) => {
  cy.get('table tbody tr') // Get all task rows
    .contains('td', title) // Find the table cell with the task title
    .parent('tr') // Get the parent row of that cell
    .find('span') // Find the span for the status
    .contains(status) // Check if the span contains the expected status text
    .should('exist');
});

Then('le champ {string} devrait contenir {string}', (fieldName, value) => {
  cy.contains('label', fieldName).next('input, textarea').should('have.value', value);
});

Then('je ne devrais pas voir la tâche avec le titre {string}', (title) => {
  cy.get('table tbody tr')
    .contains('td', title)
    .should('not.exist');
});