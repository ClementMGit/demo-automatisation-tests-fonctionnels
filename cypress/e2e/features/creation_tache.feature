Feature: Création d'une tâche
  As a user
  I want to create new tasks
  So that I can manage my responsibilities

  Scenario: Créer une tâche avec un titre valide
    Given je suis sur la page de création de tâche
    When je remplis le champ "Titre *" avec "Ma nouvelle tâche"
    And je remplis le champ "Description" avec "Ceci est une description détaillée."
    And je remplis le champ "Échéance" avec "2023-12-31"
    And je clique sur le bouton "Créer"
    Then je devrais être redirigé vers la page d'accueil
    And je devrais voir une tâche avec le titre "Ma nouvelle tâche" et le statut "PENDING"

  Scenario: Tenter de créer une tâche sans titre
    Given je suis sur la page de création de tâche
    When je clique sur le bouton "Créer"
    Then je devrais voir le texte "Titre est requis"