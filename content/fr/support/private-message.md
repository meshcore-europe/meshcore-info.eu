---
title: Envoyer un message privé
lead: 'Ouvre un contact et écris. Seule cette personne peut lire le message : il est chiffré de bout en bout, et l’app t’indique quand il est arrivé.'
description: 'Envoyer un message MeshCore privé (message direct) : ouvre un contact et écris, vois quand il est arrivé, et que faire s’il n’arrive pas. Vérifié avec le micrologiciel 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Cette page correspond au micrologiciel MeshCore 1.19.0. Les noms de menus peuvent
varier un peu selon la version de l’app.

Un message privé, ou message direct, va à un seul contact. Un message de canal
va à tous ceux qui ont ce canal.

## L’envoyer {#send}

1. Chacun doit avoir l’autre comme contact. Consulte
   [ajouter un contact](/support/add-contact/).
2. Ouvre le contact dans l’app et tape ton message.
3. Envoie-le. L’app l’indique quand le destinataire en confirme la réception.

Seul ce contact peut le lire : il est chiffré de bout en bout. Les répéteurs
sur le trajet le relaient sans le lire.

## Comment il trouve son chemin {#route}

Ton premier message à un contact part en diffusion : chaque répéteur qui
l’entend le relaie. La confirmation rapporte le chemin qu’il a pris. Tes
messages suivants empruntent ce chemin, et seuls les répéteurs de ce chemin
émettent.

Quand le chemin est rompu, l’app renvoie le message. Par défaut, elle passe en
diffusion pour la dernière tentative. Un nouveau chemin remplace alors l’ancien.
Tu peux aussi réinitialiser toi-même le chemin vers ce contact dans l’app.

## Le message n’arrive pas {#fails}

Sans confirmation, soit le message n’a pas atteint le destinataire, soit la
confirmation s’est perdue au retour. Consulte
[les messages n’arrivent pas](/support/messages/#direct) pour les causes, de la
plus probable à la moins probable.

Suite : [joindre un répéteur](/support/reach-repeater/).
