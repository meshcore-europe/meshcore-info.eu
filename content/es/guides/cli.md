---
title: Comandos CLI
layout: cli
lead: Todos los comandos para tu repetidor, room server, sensor o companion, agrupados según lo que quieras hacer. Lee qué hace cada uno y con qué valor empieza, pon el tuyo y cópialo.
description: 'Todos los comandos del firmware 1.19.0 de MeshCore para repetidores, room servers, sensores y companions, agrupados por tarea: qué hace cada uno, el valor con el que arranca el firmware y qué nodos lo tienen.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-12'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Estos comandos corresponden al firmware 1.19.0 de MeshCore y salen del código fuente del firmware.
Si un comando apareció en una versión reciente, indica qué versión necesita.
Un repetidor reenvía mensajes. Un room server guarda publicaciones para un grupo.
Un sensor informa de sus lecturas. Los room servers, los sensores y los companions comparten
muchos comandos. Cada comando indica qué nodos lo tienen. «¿Qué nodo?» muestra solo
los comandos del tuyo.

En un repetidor, room server o sensor, los escribes por USB desde tu
ordenador, por ejemplo en la [consola serie](/firmware/console/) de esta web. Desde la app de MeshCore los envías por la malla. En la
[guía del repetidor](/repeater-guide/#config) encontrarás las dos formas.

Desde la 1.18, un companion (el nodo desde el que envías mensajes, emparejado con tu teléfono o portátil, o
con pantalla propia) también tiene línea
de comandos. Abre Command Line en los ajustes de la app de MeshCore, versión 1.50 o
posterior. Un contacto con el permiso Remote CLI puede enviar a tu companion los
mismos comandos por la malla. Eso incluye los comandos de WiFi y de PIN.

El valor inicial de un comando es el del repetidor. En un room server,
sensor o companion puede tener otro valor inicial. Si un comando solo existe en
el companion, muestra su propio valor.
