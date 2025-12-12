Application TodoManager – Description fonctionnelle structurée
L’application TodoManager permet à un utilisateur de gérer une liste de tâches. L’objectif
principal du système est de permettre la création, la consultation, la modification, la
validation et la suppression de tâches.
Le seul utilisateur de cette application est toute personne utilisant le système pour gérer des
tâches. Une tâche est définie par les attributs suivants : - Identifiant unique - Titre
(obligatoire, non vide) - Description (optionnelle) - Date d’échéance (optionnelle) - Statut
(PENDING, IN_PROGRESS, DONE). Il est à souligner que lors de la création d’une tâche,
le statut initial est toujours PENDING.
L’application doit proposer 6 fonctionnalités (services).
1) Création d’une tâche. Quand le système est disponible, l’utilisateur fournit un titre
valide. Le titre est obligatoire. Une nouvelle tâche est alors créée avec le statut
PENDING.
2) Consultation de la liste des tâches. Quand l’utilisateur demande la liste des tâches, le
système retourne l’ensemble des tâches existantes.
3) Consultation d’une tâche. Quand une tâche existe et l’utilisateur fournit l’identifiant
d’une tâche, le système retourne les informations de la tâche demandée.
4) Mise à jour d’une tâche. Quand une une tâche existe et l’utilisateur modifie le titre,
la description ou la date d’échéance. Le titre, s’il est modifié, ne doit pas être vide.
Les informations de la tâche sont mises à jour. Cependant, le statut reste inchangé.
5) Finalisation d’une tâche. Quand la tâche existe et l’utilisateur marque la tâche comme
terminée, le statut de la tâche devient DONE.
6) Suppression d’une tâche. Quand une tâche existe et l’utilisateur demande la
suppression de la tâche, cette tâche est supprimée du système.
Parmi les erreurs à gérer, il est à noter :
- Tentative de création sans titre : erreur indiquant que le titre est requis.
- Consultation d’une tâche inexistante : erreur de type “Tâche introuvable”.
- Mise à jour avec un titre vide : erreur de validation.