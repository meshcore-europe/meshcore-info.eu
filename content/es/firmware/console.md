---
title: Consola serie
layout: console
lead: Escribe comandos a tu repetidor desde el navegador, por USB.
description: Configura un repetidor, un room server o un sensor MeshCore por USB desde Chrome, Edge u Opera, con una consola serie en el navegador y sin instalar nada.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

Un repetidor reenvía mensajes, un room server guarda publicaciones para un grupo y un sensor informa de lecturas. No tienen app, así que los configuras tecleando comandos por USB. Conecta tu nodo al ordenador, abre esta página en Chrome, Edge u Opera en un ordenador y elige el puerto de tu nodo. La consola envía primero `get role` y `ver`, para saber qué es tu nodo. Los dos solo leen. Después muestra lo que dice tu nodo; teclea un comando como `get name` y pulsa Intro. Mientras tecleas, sugiere los comandos que tu nodo entiende, y Tab completa el primero.

En cambio, un companion, el nodo desde el que envías tus mensajes, se comunica con la app por USB. Su línea de comandos está en la
app de MeshCore, versión 1.50 o posterior.
