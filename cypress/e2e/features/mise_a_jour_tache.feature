Feature: Mise à jour d'une tâche
  As a user
  I want to modify an existing task
  So that I can keep my tasks up to date

  Scenario: Mettre à jour le titre, la description et la date d'échéance d'une tâche
    Given une tâche avec le titre "Ancien titre de tâche", la description "Ancienne description" et la date d'échéance "2023-10-01" existe
    When je suis sur la page d'accueil
    And je clique sur le lien "Éditer" pour la tâche "Ancien titre de tâche"
    And je remplis le champ "Titre *" avec "Nouveau titre de tâche"
    And je remplis le champ "Description" avec "Nouvelle description mise à jour"
    And je remplis le champ "Échéance" avec "2024-02-28"
    And je clique sur le bouton "Enregistrer"
    Then je devrais être redirigé vers la page d'accueil
    And je devrais voir une tâche avec le titre "Nouveau titre de tâche" et le statut "PENDING"
    And je ne devrais pas voir la tâche avec le titre "Ancien titre de tâche"

  Scenario: Tenter de mettre à jour une tâche avec un titre vide
    Given une tâche avec le titre "Tâche à vider le titre" existe
    When je suis sur la page d'accueil
    And je clique sur le lien "Éditer" pour la tâche "Tâche à vider le titre"
    And je vide le champ "Titre *"
    And je clique sur le bouton "Enregistrer"
    Then je devrais voir le texte "Titre est requis"