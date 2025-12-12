Feature: Finalisation d'une tâche
  As a user
  I want to mark a task as completed
  So that I can track my progress

  Scenario: Marquer une tâche comme terminée
    Given une tâche avec le titre "Tâche à terminer" existe
    When je suis sur la page d'accueil
    And je clique sur le lien "Terminer" pour la tâche "Tâche à terminer"
    Then je devrais voir une tâche avec le titre "Tâche à terminer" et le statut "DONE"
    And je ne devrais pas voir le lien "Terminer" pour la tâche "Tâche à terminer"