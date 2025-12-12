Feature: Consultation d'une tâche
  As a user
  I want to view the details of a specific task
  So that I can know more about it

  Scenario: Consulter les détails d'une tâche existante via la page d'édition
    Given une tâche avec le titre "Tâche à consulter", la description "Description de la tâche à consulter" et la date d'échéance "2024-01-15" existe
    When je suis sur la page d'accueil
    And je clique sur le lien "Éditer" pour la tâche "Tâche à consulter"
    Then je devrais être sur la page d'édition de tâche
    And le champ "Titre *" devrait contenir "Tâche à consulter"
    And le champ "Description" devrait contenir "Description de la tâche à consulter"
    And le champ "Échéance" devrait contenir "2024-01-15"

  Scenario: Tenter de consulter une tâche inexistante
    When je navigue vers la page d'édition d'une tâche avec un ID inexistant
    Then je devrais voir le texte "Tâche introuvable"