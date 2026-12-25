---
title: Cartes de couverture
layout: map
lead: Vois jusqu'où porte le maillage, où se trouvent les nœuds et quel chemin suivent les messages. Des communautés partout en Europe tiennent ces cartes à jour.
description: 'Cartes MeshCore en direct, cartes de couverture et analyseurs de paquets pour l''Europe et par pays : vois les nœuds près de chez toi et jusqu''où porte le maillage.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e0c67ce5'
  seeded: '2026-12-25'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['e0c67ce5']
  blocks: ['e867bc5e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Un nœud apparaît sur ces cartes quand son propriétaire le publie, ou quand un *observateur* l'entend : un nœud qui signale par internet ce qu'il entend. Aucune carte n'est donc complète. Les analyseurs montrent le trafic que leurs observateurs reçoivent : paquets, routes et activité des canaux. Les messages directs restent chiffrés, donc aucun analyseur ne montre ce qu'ils disent.

Un nœud figure sur une carte à l'endroit où son propriétaire l'a placé. Cette position peut être fausse ou
périmée. Un message en diffusion emprunte plusieurs chemins à la fois. La route affichée sur une carte est le chemin
de la copie arrivée en premier. Les autres ne sont pas enregistrées.

Une route sur une carte te semble improbable ? Vérifie 2 de ses nœuds avec Line of Sight dans
l'appli MeshCore. Le [guide du répéteur](/repeater-guide/#check-site) explique comment faire.

Ces cartes ont besoin d'internet, le maillage non. [Le réseau](/network/) explique pourquoi.

Tu fais tourner un répéteur, un nœud qui transmet les messages ? Indique sa position avec `set lat` et `set lon`, et les cartes
pourront le placer. Le [guide du répéteur](/repeater-guide/#config) t'explique comment faire.
