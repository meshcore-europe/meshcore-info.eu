---
title: Consola série
layout: console
lead: Escreve comandos para o teu repetidor a partir do browser, por USB.
description: Configura um repetidor, room server ou sensor MeshCore por USB no Chrome, Edge ou Opera, com uma consola série no browser e sem instalar nada.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

Um repetidor reencaminha mensagens, um room server guarda publicações de um grupo e um sensor comunica leituras. Não têm app, por isso configura-los escrevendo comandos por USB. Liga o teu nó ao computador, abre esta página no Chrome, Edge ou Opera num computador e escolhe a porta do teu nó. A consola envia primeiro `get role` e `ver`, para saber o que é o teu nó. Ambos só leem. Depois mostra o que o teu nó diz; escreve um comando como `get name` e carrega em Enter. Enquanto escreves, sugere os comandos que o teu nó entende, e o Tab preenche o primeiro.

Um companion, o nó a partir do qual envias mensagens, comunica antes com a app por USB. A linha de comandos dele está na
app MeshCore, versão 1.50 ou posterior.
