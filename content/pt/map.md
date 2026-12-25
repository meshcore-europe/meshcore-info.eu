---
title: Mapas de cobertura
layout: map
lead: Vê até onde chega a mesh, onde estão os nós e que caminho fazem as mensagens. Há comunidades por toda a Europa que mantêm estes mapas.
description: 'Mapas MeshCore em direto, mapas de cobertura e analisadores de pacotes para a Europa e por país: vê os nós perto de ti e até onde chega a mesh.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e0c67ce5'
  seeded: '2026-12-25'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['e0c67ce5']
  blocks: ['e867bc5e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Um nó aparece nestes mapas quando o dono o publica, ou quando um *observador* o ouve: um nó que comunica pela internet o que ouve. Por isso nenhum mapa está completo. Os analisadores mostram o tráfego que os seus observadores recebem: pacotes, rotas e atividade dos canais. As mensagens diretas continuam cifradas, por isso nenhum analisador mostra o que dizem.

Um nó fica no mapa no sítio onde o dono o colocou. Essa posição pode estar
errada ou desatualizada. Uma mensagem flood segue vários caminhos ao mesmo tempo.
A rota que vês no mapa é o caminho da cópia que chegou primeiro. As outras
cópias não ficam registadas.

Uma rota no mapa parece-te improvável? Verifica 2 dos nós dela com Line of Sight
na app MeshCore. O [guia do repetidor](/repeater-guide/#check-site) explica como.

Estes mapas precisam de internet; a mesh não. [A rede](/network/) explica porquê.

Tens um repetidor, um nó que reencaminha as mensagens? Define a posição dele com `set lat` e `set lon`, e os mapas
conseguem situá-lo. O [guia do repetidor](/repeater-guide/#config) explica como.
