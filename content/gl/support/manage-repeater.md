---
title: Xestionar un repetidor
lead: Inicia sesión como administrador desde a app e cambia os axustes do teu repetidor pola radio, sen ter que subir ata el. Algúns comandos precisan o cable USB.
description: 'Configura un repetidor MeshCore en remoto: inicia sesión como administrador desde a app, cambia os seus axustes a través da malla, axusta o seu reloxo e mira que precisa USB. Revisado co firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-13'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Esta páxina segue o firmware 1.19.0 de MeshCore. Os nomes dos menús poden
variar un pouco dunha versión da app a outra.

Un repetidor novo configúralo primeiro por USB: o seu preset, o nome e os
contrasinais. A [guía do repetidor](/repeater-guide/#config) explica como facelo.
Cando xa está na malla, xestiónalo desde calquera sitio ao que chegue a malla.

## Iniciar sesión como administrador {#login}

1. Busca o repetidor nos teus contactos e ábreo.
2. Inicia sesión co contrasinal de administrador. Se non responde, consulta
   [chegar a un repetidor](/support/reach-repeater/).
3. Abre os seus axustes, ou a súa liña de comandos para escribir comandos.

En Android e iOS, a app faite agardar entre peticións, agás que desbloquees
a xestión remota cunha compra dentro da app. As apps de Windows e macOS xa a
traen desbloqueada. Consulta [apps de MeshCore](/apps/#cost).

## Que podes cambiar {#settings}

Pola radio usas os mesmos comandos ca por USB. Estes son os que máis vas
precisar:

| Que | Comando |
| --- | --- |
| O seu nome | `set name <name>` |
| A súa posición | `set lat <degrees>` e `set lon <degrees>` |
| O seu reloxo, coa hora do teu teléfono | `clock sync` |
| Horas entre anuncios por inundación | `set flood.advert.interval <hours>` |
| Anuncialo agora | `advert` |
| Reiniciar | `reboot` |

**Usa os valores da túa zona.** Pode que na túa zona se cambiasen algúns valores
predeterminados, como as horas entre anuncios. En
[axustes recomendados](/guides/settings/) tes a lista por zona, cos comandos
para copiar. A sección [reducir o tráfico](/guides/settings/#traffic) vale
para todas as zonas.

**Axusta o reloxo de cando en vez.** Sen módulo de reloxo, un repetidor perde a
hora en cada corte de luz. `clock sync` ponlla desde o teu teléfono.

**Actualízao sen fíos.** `start ota` inicia unha actualización do firmware nas
placas que o admiten. Na [guía do repetidor](/repeater-guide/#update) tes os
pasos.

## Que precisa USB {#usb}

Algúns comandos só funcionan por USB, como `set freq` e o restablecemento de
fábrica `erase`. Se cambias o preset pola radio, tamén podes quedar sen
conexión: o repetidor deixa de oír o teu companion. Cambia o preset por USB.

En [comandos CLI](/guides/cli/) tes todos os comandos, co que fai cada un e o
seu valor inicial.
