---
title: Créer un canal privé
lead: Un canal privé est une discussion de groupe pour les personnes que tu choisis. Tu le crées dans l'app, tu partages sa clé avec elles, et elles seules peuvent le lire.
description: 'Créer un canal MeshCore privé : le créer dans l''app, partager la clé en QR code, ajouter un canal qu''on t''a partagé, et ce que les autres en voient encore. Vérifié avec le micrologiciel 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Cette page suit le micrologiciel MeshCore 1.19.0. Les noms des menus peuvent
varier un peu d'une version de l'app à l'autre.

Un canal, c'est un nom et une clé. Le canal Public et les canaux à hashtag,
comme `#utrecht`, ont une clé que tout le monde peut connaître. Un canal privé
reçoit une clé aléatoire. Seules les personnes à qui tu la donnes peuvent lire
ses messages.

## Créer le canal {#make}

1. Ouvre les canaux dans l'app et appuie sur le bouton pour en ajouter un.
2. Choisis de créer un canal privé et donne-lui un nom.
3. L'app génère une clé aléatoire pour ce canal. Tu peux y écrire tout de suite.

Le nom n'est qu'une étiquette sur ton propre nœud. C'est la clé qui décide qui
lit le canal. Deux canaux privés du même nom restent donc deux canaux distincts.

## Partager la clé {#share}

Ouvre le canal et partage-le. L'app affiche un QR code avec le nom et la clé.

- **Montre le QR code** aux personnes que tu veux inviter, par exemple lors
  d'une [rencontre](/meetings/).
- **Envoie la clé** uniquement par une messagerie de confiance, ou en message
  privé sur le maillage. Ne la publie jamais dans un canal, un groupe de
  discussion ou un forum.

Toute personne qui a la clé peut lire le canal et y écrire. Elle peut aussi
transmettre la clé à d'autres. Tu ne peux pas la reprendre. Pour exclure
quelqu'un, crée un nouveau canal et partage sa clé uniquement avec les autres.

## Ajouter un canal qu'on a partagé avec toi {#add}

1. Ouvre les canaux dans l'app et appuie sur le bouton pour en ajouter un.
2. Scanne le QR code, ou choisis de rejoindre un canal privé et saisis le nom
   et la clé.
3. Les messages du canal s'affichent dès maintenant. Tu ne reçois pas ceux
   envoyés avant.

Un nœud a un nombre fixe d'emplacements de canal, de 8 à 40 sur la plupart des
cartes. Quand ils sont tous pris, supprime un canal que tu n'utilises plus.

## Qui peut le lire {#who}

Seuls les nœuds qui ont la clé peuvent lire un message. Les répéteurs le
relaient sans le lire, comme un [message privé](/support/private-message/).

Ce que les autres voient encore, et ce que les [observateurs](/network/)
remontent vers les cartes :

- qu'un message de canal est parti, à quel moment et par quels répéteurs ;
- un indice de 1 octet sur la clé, bien trop court pour retrouver la clé.

Ils ne voient ni le nom du canal, ni le texte, ni qui l'a écrit.

Dans le canal, un nom ne prouve rien. Toute personne qui a la clé peut écrire
sous n'importe quel nom. Pour un message que seule une personne a le droit
d'envoyer, utilise un [message privé](/support/private-message/).

Un message de canal part toujours en diffusion. Il occupe donc du temps
d'antenne sur toute la zone. Écris des messages courts.

Suite : [joindre un répéteur](/support/reach-repeater/).
