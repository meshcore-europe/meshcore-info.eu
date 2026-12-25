---
title: Console série
layout: console
lead: Envoie des commandes à ton répéteur depuis ton navigateur, par USB.
description: Configure un répéteur, un room server ou un capteur MeshCore par USB depuis Chrome, Edge ou Opera, avec une console série dans le navigateur, sans rien installer.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

Un répéteur relaie les messages, un room server garde les messages d'un groupe et un capteur transmet des mesures. Ils n'ont pas d'app, donc tu les règles en tapant des commandes par USB. Branche ton nœud à ton ordinateur, ouvre cette page dans Chrome, Edge ou Opera sur un ordinateur, et choisis le port de ton nœud. La console envoie d'abord `get role` et `ver`, pour savoir ce qu'est ton nœud. Les deux ne font que lire. Ensuite elle affiche ce que dit ton nœud ; tape une commande comme `get name` et appuie sur Entrée. Pendant que tu tapes, elle propose les commandes que ton nœud comprend, et Tab complète la première.

Un companion, le nœud depuis lequel tu envoies tes messages, communique plutôt
avec l'application par USB. Sa ligne de commande se trouve dans l'application
MeshCore, version 1.50 ou ultérieure.
