---
title: Ajouter un contact
lead: Une personne apparaît dans tes contacts quand son annonce te parvient, ou quand tu scannes son code QR. Envoie ta propre annonce pour qu'elle puisse t'ajouter aussi.
description: 'Ajouter un contact MeshCore : depuis une annonce, avec un code QR ou en partageant le tien. Pourquoi un contact n''apparaît pas, et quoi vérifier. Vérifié avec le micrologiciel 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-12'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Cette page suit le micrologiciel MeshCore 1.19.0. Les noms des menus peuvent
varier un peu selon la version de l'application.

Un contact est un nœud que ton companion connaît : une personne, un répéteur
ou un room server. Pour échanger des messages directs, chacun doit avoir
l'autre dans ses contacts.

## Depuis une annonce {#advert}

Une *annonce* est le court paquet par lequel un nœud fait connaître son nom et sa clé.

1. Demande à l'autre personne d'envoyer une annonce en diffusion depuis son application.
2. Son nom apparaît dans tes contacts dès que l'annonce te parvient.
3. Envoie toi aussi une annonce en diffusion, pour apparaître à ton tour chez elle.

Une annonce en diffusion passe par les répéteurs. Une annonce à zéro saut
n'atteint que les radios qui t'entendent directement.

**Ton companion ajoute automatiquement les nouveaux nœuds**, sauf si tu as
désactivé cette option. Les réglages de l'application indiquent quels types il
ajoute : personnes, répéteurs, room servers, capteurs. Si l'option est
désactivée, tu ajoutes toi-même un nœud depuis la liste des annonces reçues.

## Avec un code QR {#qr}

Ouvre ton propre contact dans l'application et affiche son code QR. L'autre
personne le scanne, et tu apparais dans ses contacts. Ça marche sans la radio,
par exemple lors d'une [rencontre](/meetings/).

## Le contact n'apparaît pas {#missing}

- **Son annonce ne t'est pas parvenue.** Sans répéteur à portée, tu n'entends
  que les radios proches. Consulte [aucun nœud ni contact](/support/no-nodes/).
- **Ta liste de contacts est pleine.** L'application peut remplacer le plus
  ancien contact qui n'est pas dans tes favoris. Supprime les contacts que tu
  n'utilises plus.

Ensuite : [envoyer un message privé](/support/private-message/).
