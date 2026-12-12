---
title: Comandos CLI
layout: cli
lead: Todos os comandos para o teu repetidor, room server, sensor ou companion, agrupados pelo que queres fazer. Lê o que cada um faz e o valor com que começa, preenche o teu e copia-o.
description: 'Todos os comandos do firmware MeshCore 1.19.0 para repetidores, room servers, sensores e companions, agrupados por tarefa: o que fazem, o valor com que o firmware arranca e que nós os têm.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-12'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Estes comandos correspondem ao firmware MeshCore 1.19.0, lidos a partir do código-fonte do firmware.
Um comando adicionado numa versão recente indica a versão de que precisa. Um
repetidor reencaminha mensagens, um room server guarda publicações para um grupo, um sensor
envia leituras. Os room servers, os sensores e os companions partilham muitos comandos.
Cada comando indica em que nós existe. "Which node?" mostra só os comandos
do teu.

Num repetidor, room server ou sensor, escreves os comandos por USB a partir do
teu computador, por exemplo na [consola série](/firmware/console/) deste site. A app MeshCore envia-os pela mesh. O
[guia do repetidor](/repeater-guide/#config) mostra as duas formas.

Desde a versão 1.18, um companion (o nó a partir do qual envias mensagens, emparelhado com o teu telemóvel ou portátil, ou com ecrã próprio) também tem uma linha de comandos. Abre Command Line nas definições da app MeshCore, versão 1.50 ou posterior. Um contacto com a permissão Remote CLI pode enviar ao teu companion os mesmos comandos pela mesh. Isso inclui os comandos de Wi-Fi e de PIN.

O valor com que um comando começa é o do repetidor. Num room server, sensor ou
companion, o valor inicial pode ser outro. Um comando que só o companion tem mostra o seu próprio valor.
