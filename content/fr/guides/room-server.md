---
title: Installer un room server
lead: Un room server est un panneau d'affichage pour ta zone. Ceux qui étaient hors de portée se connectent plus tard et récupèrent les messages manqués.
description: 'Installe un room server MeshCore : flashe-le, règle son préréglage, son nom et ses mots de passe, place-le à portée du maillage et connecte-toi depuis l''appli. Vérifié avec le micrologiciel 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Cette page suit le micrologiciel MeshCore 1.19.0.

Un message de canal n'arrive qu'aux personnes à portée à ce moment-là. Un room
server, lui, garde les messages. Quand tu te connectes, il t'envoie ceux que tu
as manqués, jusqu'aux 32 derniers. Un groupe local s'en sert pour ses annonces
et ses comptes rendus de réunion.

## À savoir d'abord {#limits}

- **Il ne garde les messages qu'en mémoire.** Un redémarrage ou une coupure de courant les efface. Donne-lui une alimentation stable.
- **Il ne relaie pas par défaut.** Pour cela, mets un [répéteur](/repeater-guide/) sur une carte à part.
- **Un message contient jusqu'à 151 octets**, un peu moins qu'un message texte.

## 1. Le flasher {#flash}

Toutes les cartes de la [page des appareils](/devices/) qui indiquent room
server conviennent. Ouvre le [flasheur](/firmware/flasher/), choisis ta carte
et sélectionne **Room server**.

Le micrologiciel MeshCore tourne sur des cartes LoRa, pas sur un ordinateur
Raspberry Pi. Son code source contient une version room server pour le
Raspberry Pi Pico W, une petite carte à microcontrôleur.

## 2. Le configurer en USB {#setup}

Laisse la carte sur le câble USB. Ouvre la [console série](/firmware/console/) dans Chrome, Edge ou Opera, et tape ces commandes :

| Quoi | Commande |
| --- | --- |
| Le préréglage de ta zone | `set radio <freq>,<bw>,<sf>,<cr>` |
| Son nom | `set name <name>` |
| Mot de passe admin | `password <new password>` |
| Mot de passe pour rejoindre | `set guest.password <password>` |
| Sa position, facultatif | `set lat <lat>` et `set lon <lon>` |
| Redémarrer | `reboot` |

[Réglages recommandés](/guides/settings/) donne les valeurs du préréglage pour chaque zone.
Sans le bon préréglage, le room server n'entend pas le mesh.

**Change le mot de passe admin.** Au départ, c'est `password`, et toute personne qui se connecte
avec devient admin. Depuis la 1.19, il doit être différent du mot de passe pour
rejoindre.

**Choisis le mot de passe pour rejoindre.** La plupart des builds démarrent avec `hello` ; `get
guest.password` affiche le tien. Toute personne qui le connaît peut lire et publier. Donne-le
aux personnes que tu veux dans le salon.

**Laisse les autres lire sans mot de passe**, si tu veux : avec `set allow.read.only on`,
tout le monde peut entrer pour lire, mais pas pour publier. C'est désactivé par défaut, et un mauvais mot de passe
ne reçoit alors aucune réponse.

## 3. Le placer {#place}

Place-le là où un répéteur du maillage l'entend. Il envoie une annonce en
diffusion toutes les 47 heures, pour que les autres puissent l'ajouter. Tape
`advert` une fois après l'avoir placé : personne n'aura à attendre aussi
longtemps.

## 4. Se connecter depuis l'appli {#login}

1. Cherche le room server dans tes contacts. Il apparaît une fois que son
   annonce t'est parvenue.
2. Ouvre-le et connecte-toi avec le mot de passe pour rejoindre.
3. Les messages manqués arrivent un par un. Écris un message comme dans un
   chat.

Avec le mot de passe admin, tu as aussi accès à ses réglages. Tu le gères
alors par radio, avec les mêmes commandes qu'en USB. Certaines commandes ne
marchent qu'en USB, comme `set freq` et `erase`.

Avec `room.post <text>`, tu publies un message au nom du room server lui-même,
par exemple une annonce.

Toutes les commandes, avec leur rôle et leur valeur de départ, sont dans
[Commandes CLI](/guides/cli/).
