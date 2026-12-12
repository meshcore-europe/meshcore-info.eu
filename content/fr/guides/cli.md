---
title: Commandes CLI
layout: cli
lead: Toutes les commandes pour ton répéteur, ton room server, ton capteur ou ton companion, classées selon ce que tu veux faire. Lis ce que fait chaque commande et sa valeur de départ, saisis la tienne et copie-la.
description: 'Toutes les commandes du micrologiciel MeshCore 1.19.0 pour les répéteurs, room servers, capteurs et companions, classées par tâche : ce que fait chaque commande, la valeur de départ du micrologiciel et les nœuds qui l''ont.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-12'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Ces commandes correspondent au micrologiciel MeshCore 1.19.0, d'après son code source.
Une commande ajoutée dans une version récente indique la version requise.
Un répéteur relaie les messages, un room server conserve les messages d'un groupe,
un capteur transmet ses mesures. Les room servers, les capteurs et les companions
ont beaucoup de commandes en commun. Chaque commande indique les nœuds qui la proposent.
« Quel nœud ? » affiche seulement les commandes de ton nœud.

Sur un répéteur, un room server ou un capteur, tu les tapes depuis ton
ordinateur via USB, par exemple dans la [console série](/firmware/console/) de ce site. L'app MeshCore les envoie par le maillage. Le
[guide du répéteur](/repeater-guide/#config) montre les deux méthodes.

Depuis la 1.18, un companion a aussi une ligne de commande. Le companion est le nœud depuis lequel tu envoies tes messages : il est appairé à ton téléphone ou à ton ordinateur portable, ou il a son propre écran. Ouvre Command Line dans les réglages de l'app MeshCore, version 1.50 ou ultérieure. Un contact qui a la permission Remote CLI peut envoyer les mêmes commandes à ton companion via le maillage. Cela inclut les commandes Wi-Fi et PIN.

La valeur de départ d'une commande est celle du répéteur. Sur un room server, un capteur ou un
companion, elle peut être différente. Une commande réservée au companion indique sa propre valeur.
