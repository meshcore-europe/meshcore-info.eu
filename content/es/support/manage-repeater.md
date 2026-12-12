---
title: Gestionar un repetidor
lead: Inicia sesión como administrador desde la app y cambia los ajustes de tu repetidor por radio, sin subir hasta él. Algunos comandos necesitan el cable USB.
description: 'Configura un repetidor MeshCore a distancia: inicia sesión como administrador desde la app, cambia sus ajustes por la malla, pon su reloj en hora y descubre qué necesita USB. Revisado con el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Esta página se basa en el firmware 1.19.0 de MeshCore. Los nombres de los menús
pueden variar un poco entre versiones de la app.

Un repetidor nuevo lo configuras primero por USB: su preajuste, su nombre y sus
contraseñas. La [guía del repetidor](/repeater-guide/#config) explica cómo. Cuando
ya está en la malla, lo gestionas desde cualquier punto al que llegue la malla.

## Iniciar sesión como administrador {#login}

1. Busca el repetidor entre tus contactos y ábrelo.
2. Inicia sesión con la contraseña de administrador. Consulta
   [llegar a un repetidor](/support/reach-repeater/) si no responde.
3. Abre sus ajustes, o su línea de comandos para escribir comandos.

En Android e iOS, la app te hace esperar entre peticiones, salvo que desbloquees
la gestión remota con una compra dentro de la app. En las apps de Windows y
macOS ya viene desbloqueada. Consulta [apps de MeshCore](/apps/#cost).

## Qué puedes cambiar {#settings}

Por radio usas los mismos comandos que por USB. Estos son los que más vas a
necesitar:

| Qué | Comando |
| --- | --- |
| Su nombre | `set name <name>` |
| Su posición | `set lat <degrees>` y `set lon <degrees>` |
| Su reloj, con la hora de tu teléfono | `clock sync` |
| Horas entre anuncios por inundación | `set flood.advert.interval <hours>` |
| Anunciarlo ahora | `advert` |
| Reiniciar | `reboot` |

**Usa los valores de tu zona.** Puede que en tu zona hayan cambiado algunos
valores por defecto, como las horas entre anuncios. En
[ajustes recomendados](/guides/settings/) los tienes por zona, con los comandos
para copiar. El apartado [reducir el tráfico](/guides/settings/#traffic) de esa
página vale para todas las zonas.

**Pon el reloj en hora de vez en cuando.** Sin módulo de reloj, un repetidor
pierde la hora con cada corte de corriente. Con `clock sync` la tomas de tu
teléfono.

**Actualízalo por el aire.** Con `start ota` inicias una actualización de
firmware en las placas que lo admiten. La
[guía del repetidor](/repeater-guide/#update) tiene los pasos.

## Qué necesita USB {#usb}

Algunos comandos solo funcionan por USB, como `set freq` y el restablecimiento
de fábrica `erase`. Si cambias el preajuste por radio, también puedes quedarte
sin acceso: el repetidor deja de oír a tu companion. Cambia el preajuste por
USB.

Todos los comandos, con lo que hacen y su valor inicial, están en
[comandos CLI](/guides/cli/).
