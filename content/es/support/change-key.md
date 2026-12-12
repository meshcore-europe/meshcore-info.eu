---
title: Cambia tu clave
lead: Tu clave pública es la identidad de tu nodo. Dale a un repetidor una clave con un prefijo libre, o pasa la clave de tu companion a una placa nueva.
description: 'Cambia la clave pública de un nodo MeshCore: pon una clave nueva en un repetidor por USB, o importa una clave en tu companion desde la app, y qué cambia para tus contactos. Comprobado con el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Esta página se basa en el firmware 1.19.0 de MeshCore. Los nombres de los menús
pueden variar un poco según la versión de la app.

Cada nodo tiene una clave privada y una clave pública. El nodo las crea al azar
la primera vez que lo flasheas. La clave pública es su identidad: tus contactos
lo reconocen por esa clave, y una ruta nombra a un repetidor por sus primeros
bytes, el *prefijo*.

**Para los demás, una clave nueva es un nodo nuevo.** Los contactos que
conocían la clave antigua ya no te encuentran. Después, envía un anuncio por
inundación para que puedan volver a añadirte.

## Crea una clave {#make}

Con [Generar una clave](/guides/keygen/) creas una clave en tu navegador, con
el prefijo que elijas. Escoge uno que no use ningún repetidor cercano.

## En un repetidor o room server {#repeater}

Conéctate por USB y, en la [consola serie](/firmware/console/):

1. Con `get prv.key` ves la clave privada actual. Guárdala en un lugar seguro.
2. Con `set prv.key <key>` pones la nueva.
3. Con `reboot` la clave nueva entra en vigor.

## En tu companion {#companion}

En la app, exporta la clave privada de tu companion antes de cambiar nada.
Después, importa la clave nueva en los ajustes de la app.

Con los mismos pasos llevas tu identidad a una placa nueva: exporta la clave
del companion antiguo e impórtala en el nuevo. Así tus contactos te encuentran
igual que antes.

## Guarda bien tu clave {#safe}

Quien tenga tu clave privada puede enviar mensajes en tu nombre. No la
compartas y no la muestres en una captura de pantalla.
