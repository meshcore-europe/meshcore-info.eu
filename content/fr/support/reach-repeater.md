---
title: Joindre un répéteur
lead: 'Tu joins un répéteur par le maillage, depuis ton companion : connecte-toi avec son mot de passe et consulte son état. Le Bluetooth ne se connecte pas à un répéteur.'
description: 'Te connecter à un répéteur MeshCore : connecte-toi par le maillage depuis l’app, comme invité ou admin, vérifie qu’il répond et trace le chemin jusqu’à lui. Vérifié avec le micrologiciel 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Cette page suit le micrologiciel MeshCore 1.19.0. Les noms des menus peuvent
varier un peu d’une version de l’app à l’autre.

Un répéteur n’a pas de Bluetooth. Tu y accèdes par le maillage ou par un câble :

- **Par le maillage**, depuis l’app de ton companion. Ça marche partout où
  le maillage porte.
- **Par USB**, avec un câble, dans la [console série](/firmware/console/).

## Te connecter par le maillage {#login}

1. Cherche le répéteur dans tes contacts. Il y apparaît une fois que son
   annonce t’est parvenue. Les répéteurs en envoient une toutes les 47 heures.
2. Ouvre-le et connecte-toi.
   - En tant qu’**invité**, avec le mot de passe invité, ou sans mot de passe s’il
     n’en a pas. Tu consultes son état et ses voisins.
   - Avec le **mot de passe en lecture seule**, si son propriétaire en a
     défini un. Tu consultes aussi ses capteurs. Les répéteurs ont ce mot de
     passe depuis la version 1.19.
   - En tant qu’**admin**, avec le mot de passe admin. Tu modifies aussi ses
     réglages. Consulte [gérer un répéteur](/support/manage-repeater/).
3. Une fois connecté, demande son état : sa batterie, depuis combien de temps
   il tourne, et combien de paquets il a envoyés et entendus.

Chaque requête crée du trafic sur le maillage. Connecte-toi quand tu en as
besoin, pas à intervalles réguliers.

## Vérifier qu’il répond {#ping}

La réponse à ta connexion, c’est la vérification : le répéteur t’a entendu, et
tu l’as entendu en retour. Sans réponse, l’un des deux messages n’est pas
passé. Réessaie depuis un point plus élevé, ou vérifie le chemin plus bas.

**Trace le chemin.** Depuis l’app, tu peux envoyer une trace le long du
chemin vers un contact. Chaque répéteur sur le trajet indique la qualité de
réception du précédent. Tu vois alors quel saut est faible.

## Il ne répond pas {#fails}

- **Le mot de passe est faux.** Un répéteur ne répond pas du tout à un
  mauvais mot de passe. On dirait donc qu’il est hors de portée.
- **Il est hors de portée.** Consulte
  [aucun nœud ni contact](/support/no-nodes/#reach) pour trouver un
  répéteur à portée.
- **Le chemin vers lui est rompu.** Réinitialise le chemin vers le répéteur
  dans l’app. La prochaine connexion passe alors en diffusion.

Suite : [gérer un répéteur](/support/manage-repeater/).
