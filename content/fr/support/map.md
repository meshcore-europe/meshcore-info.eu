---
title: Ton nœud n'apparaît pas sur la carte
lead: Ton nœud fonctionne, mais une carte ne l'affiche pas. Chaque carte découvre les nœuds à sa manière. Commence donc par vérifier quelle carte tu regardes.
description: Ton nœud MeshCore n'est pas sur la carte ? Sur la carte MeshCore, tu dois ajouter ton nœud toi-même. Sur le MeshCore Analyzer, un observateur doit capter son annonce. Les deux exigent une position. Vérifié avec le micrologiciel 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Cette page suit le micrologiciel MeshCore 1.19.0. La [page des cartes](/map/)
recense les cartes pour l'Europe et pour chaque pays.

## La carte MeshCore {#meshcore-map}

La [carte MeshCore](https://map.meshcore.io) affiche uniquement les nœuds que
leur propriétaire a ajoutés. Rien n'y apparaît tout seul.

- **Ton companion :** dans l'application, ouvre le menu en haut à droite,
  puis `Internet Map`, et choisis `Add me to the Map`.
- **Ton répéteur ou ton room server :** dans la liste des contacts, ouvre le
  menu à côté, puis `Share`, et choisis `Upload to Internet Map`.

Pour les retirer, passe par le même companion.

## Le MeshCore Analyzer et les autres cartes en direct {#live}

Une carte en direct affiche un nœud dès qu'un observateur a capté son annonce.
Un observateur est un répéteur qui transmet ce qu'il capte via MQTT.

- **Envoie une annonce.** Par défaut, un répéteur n'envoie une annonce en
  diffusion que toutes les 47 heures. Après en avoir installé un, envoie
  `advert` une fois, via une connexion à distance ou en USB, pour que la carte
  le découvre tout de suite.
- **Un observateur doit le capter.** Sans observateur près de chez toi, tes
  annonces n'arrivent jamais sur la carte. [Le réseau](/network/) montre où se
  trouvent les observateurs. [MQTT sur ton observateur](/guides/mqtt/) explique
  comment transformer ton propre répéteur en observateur.

## Chaque carte a besoin d'une position {#location}

Un nœud sans position n'a sa place sur aucune carte. Sur un companion, tu la
règles dans l'application. Sur un répéteur ou un room server, tu la règles
avec :

```
set lat 52.0907
set lon 5.1214
```

Indique la latitude et la longitude de l'emplacement du répéteur, pas celles de
ta maison.

**Toujours bloqué ?** Demande à ton [groupe local](/community/), ou consulte les
autres [problèmes](/support/).
