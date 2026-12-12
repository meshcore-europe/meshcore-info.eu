---
title: Gestiona un repetidor
lead: Inicia sessió com a administrador des de l'app i canvia la configuració del repetidor per ràdio, sense haver-hi de pujar. Algunes ordres necessiten el cable USB.
description: 'Configura un repetidor MeshCore a distància: inicia sessió com a administrador des de l''app, canvia la configuració a través de la malla, posa-li el rellotge en hora i descobreix què necessita USB. Comprovat amb el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Aquesta pàgina segueix el firmware 1.19.0 de MeshCore. Els noms dels menús
poden variar una mica segons la versió de l'app.

Un repetidor nou, primer el configures per USB: el preset, el nom i les
contrasenyes. La [guia del repetidor](/repeater-guide/#config) t'explica com
fer-ho. Quan ja és a la malla, el gestiones des de qualsevol lloc on arribi la
malla.

## Inicia sessió com a administrador {#login}

1. Busca el repetidor entre els teus contactes i obre'l.
2. Inicia sessió amb la contrasenya d'administrador. Si no respon, consulta
   [com arribar a un repetidor](/support/reach-repeater/).
3. Obre'n la configuració, o la línia d'ordres per escriure-hi ordres.

A Android i iOS, l'app et fa esperar entre peticions si no desbloqueges la
gestió remota amb una compra dins l'app. A les apps de Windows i macOS ja està
desbloquejada. Consulta [apps de MeshCore](/apps/#cost).

## Què pots canviar {#settings}

Per ràdio fas servir les mateixes ordres que per USB. Aquestes són les que
necessitaràs més sovint:

| Què | Ordre |
| --- | --- |
| El nom | `set name <name>` |
| La posició | `set lat <degrees>` i `set lon <degrees>` |
| El rellotge, amb l'hora del teu telèfon | `clock sync` |
| Hores entre anuncis per inundació | `set flood.advert.interval <hours>` |
| Anunciar-lo ara | `advert` |
| Reiniciar | `reboot` |

**Fes servir els valors de la teva zona.** És possible que a la teva zona hagin
canviat alguns valors per defecte, com ara les hores entre anuncis. A
[Configuració recomanada](/guides/settings/) els trobaràs per zona, amb les
ordres per copiar. L'apartat [redueix el trànsit](/guides/settings/#traffic)
val per a totes les zones.

**Posa el rellotge en hora de tant en tant.** Si no té mòdul de rellotge, el
repetidor perd l'hora cada vegada que es queda sense corrent. Amb `clock sync`
li poses l'hora del teu telèfon.

**Actualitza'l per ràdio.** Amb `start ota` comences una actualització del
firmware a les plaques que ho admeten. A la
[guia del repetidor](/repeater-guide/#update) hi trobaràs els passos.

## Què cal fer per USB {#usb}

Algunes ordres només funcionen per USB, com ara `set freq` i el restabliment de
fàbrica `erase`. Si canvies el preset per ràdio, també et pots quedar sense
connexió: el repetidor ja no sent el teu companion. Canvia el preset per USB.

A [Ordres de la CLI](/guides/cli/) trobaràs totes les ordres, amb què fa cadascuna
i el seu valor inicial.
