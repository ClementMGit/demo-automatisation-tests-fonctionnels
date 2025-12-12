Feature: Consultation de la liste des tâches
  As a user
  I want to view my task list
  So that I can see all my pending and completed tasks

  Scenario: Afficher la liste des tâches
    Given une tâche avec le titre "Tâche 1 à afficher", la description "Description 1" et la date d'échéance "2023-11-20" existe
    And une tâche avec le titre "Tâche 2 à afficher", la description "Description 2" et la date d'échéance "2023-11-25" existe
    When je suis sur la page d'accueil
    Then je devrais voir une tâche avec le titre "Tâche 1 à afficher" et le statut "PENDING"
    And je devrais voir une tâche avec le titre "Tâche 2 à afficher" et le statut "PENDING"

  Scenario: Afficher un message quand aucune tâche n'est disponible
    Given aucune tâche n'existe (nécessite un état initial vide ou un nettoyage)
    When je suis sur la page d'accueil
    Then je devrais voir le texte "Aucune tâche disponible"