---
title: Comandos CLI
layout: cli
lead: Todos os comandos para o teu repetidor, servidor de sala, sensor ou companion, agrupados segundo o que queres facer. Le que fai cada un e o valor co que comeza, enche o teu e cópiao.
description: 'Todos os comandos do firmware 1.19.0 de MeshCore para repetidores, servidores de sala, sensores e companions, agrupados por tarefa: que fai cada un, o valor co que arrinca o firmware e que nodos o teñen.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-13'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Estes comandos corresponden ao firmware 1.19.0 de MeshCore e saen do código fonte do firmware. Se un comando chegou nunha versión recente, indica que versión precisa. Un repetidor reenvía as mensaxes, un servidor de sala garda as publicacións dun grupo e un sensor informa das súas lecturas. Os servidores de sala, os sensores e os companions comparten moitos comandos. Cada comando indica que nodos o teñen. "Que nodo?" mostra só os comandos do teu.

Nun repetidor, servidor de sala ou sensor, escríbelos desde o teu ordenador por USB, por exemplo na [consola serie](/firmware/console/) deste sitio. A app de MeshCore envíaos pola malla. Na [guía do repetidor](/repeater-guide/#config) explícanse as dúas formas.

Desde a 1.18, un companion (o nodo desde o que envías mensaxes, emparellado co teu móbil ou portátil, ou
coa súa propia pantalla) tamén ten liña
de comandos. Abre Command Line na configuración da app de MeshCore, versión 1.50 ou
posterior. Un contacto co permiso Remote CLI pode enviarlle ao teu companion os
mesmos comandos pola malla. Iso inclúe os comandos de Wi-Fi e de PIN.

O valor inicial dun comando é o do repetidor. Nun servidor de sala, sensor ou companion, o valor inicial pode ser outro. Un comando que só ten o companion mostra o seu propio valor.
