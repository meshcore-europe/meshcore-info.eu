---
title: In repeater beheare
lead: Meld dy as admin oan yn de app en feroarje de ynstellings fan dyn repeater oer de radio, sûnder derhinne te klimmen. In pear kommando's hawwe de USB-kabel nedich.
description: 'In MeshCore-repeater op ôfstân ynstelle: meld dy as admin oan yn de app, feroarje de ynstellings oer de mesh, set de klok gelyk en lês wat USB nedich hat. Kontrolearre mei firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Dizze side folget MeshCore-firmware 1.19.0. De nammen fan de menu's kinne
tusken app-ferzjes wat ferskille.

In nije repeater stelst earst oer USB yn: de preset, de namme en de wachtwurden.
De [repeater-gids](/repeater-guide/#config) lit sjen hoe't dat giet. As er ienris
op de mesh is, behearst him fan oeral dêr't de mesh komt.

## Oanmelde as admin {#login}

1. Sykje de repeater op yn dyn kontakten en iepenje him.
2. Meld dy oan mei it adminwachtwurd. Sjoch
   [in repeater berikke](/support/reach-repeater/) as er gjin antwurd jout.
3. Iepenje de ynstellings, of de kommandorigel om kommando's yn te typen.

Op Android en iOS moatst yn de app wachtsje tusken fersiken. Dat hâldt op as
do behear op ôfstân frijmakkest mei in oankeap yn de app. Yn de apps foar
Windows en macOS is dat al frijmakke. Sjoch [MeshCore-apps](/apps/#cost).

## Wat do feroarje kinst {#settings}

Oer de radio brûkst deselde kommando's as oer USB. Dizze hast it meast
nedich:

| Wat | Kommando |
| --- | --- |
| De namme | `set name <name>` |
| De posysje | `set lat <degrees>` en `set lon <degrees>` |
| De klok, neffens de tiid fan dyn telefoan | `clock sync` |
| Oeren tusken flood-adverts | `set flood.advert.interval <hours>` |
| Him no oankundigje | `advert` |
| Opnij starte | `reboot` |

**Brûk de wearden fan dyn gebiet.** Dyn gebiet kin guon standertwearden
feroare hawwe, lykas de oeren tusken adverts. Ûnder
[Oanrikkemandearre ynstellings](/guides/settings/) fynst se per gebiet, mei de
kommando's om te kopiearjen. It diel
[hâld it ferkear leech](/guides/settings/#traffic) jildt foar alle gebieten.

**Set de klok sa no en dan gelyk.** Sûnder klokmodule ferliest in repeater de
tiid by elke stroomûnderbrekking. Mei `clock sync` setst him gelyk mei dyn
telefoan.

**Fernij him fia de loft.** Mei `start ota` begjinst in firmware-update op
boerden dy't dat stypje. De stappen steane yn de
[repeater-gids](/repeater-guide/#update).

## Wat USB nedich hat {#usb}

Guon kommando's wurkje allinnich oer USB, lykas `set freq` en de
fabryksreset `erase`. As do de preset oer de radio feroarest, kinst dysels
ek bûtenslute: de repeater heart dyn companion dan net mear. Feroarje de
preset oer USB.

Alle kommando's, mei wat se dogge en de wearde dêr't se mei begjinne, steane
yn [CLI-kommando's](/guides/cli/).
