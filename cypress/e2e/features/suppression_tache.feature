Feature: Suppression d'une tâche
  As a user
  I want to remove an unwanted task
  So that my task list remains clean and relevant

  Scenario: Supprimer une tâche existante
    Given une tâche avec le titre "Tâche à supprimer" existe
    When je suis sur la page d'accueil
    And je clique sur le lien "Supprimer" pour la tâche "Tâche à supprimer"
    Then je ne devrais pas voir la tâche avec le titre "Tâche à supprimer"