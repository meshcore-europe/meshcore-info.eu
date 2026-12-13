---
title: Administrer en repeater
lead: Logg inn som admin fra appen og endre innstillingene til repeateren over radio, uten å klatre opp til den. Noen få kommandoer krever USB-kabelen.
description: 'Konfigurer en MeshCore-repeater på avstand: logg inn som admin fra appen, endre innstillingene over meshet, still klokken, og se hva som krever USB. Kontrollert mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Denne siden følger MeshCore-firmware 1.19.0. Menynavnene kan variere litt
mellom appversjoner.

En ny repeater setter du først opp over USB: forhåndsinnstilling, navn og passord.
[Repeater-guiden](/repeater-guide/#config) viser hvordan. Når den er på meshet,
administrerer du den fra hvor som helst meshet når.

## Logg inn som admin {#login}

1. Finn repeateren blant kontaktene dine og åpne den.
2. Logg inn med admin-passordet. Se
   [nå en repeater](/support/reach-repeater/) hvis den ikke svarer.
3. Åpne innstillingene, eller kommandolinjen hvis du vil skrive kommandoer.

På Android og iOS må du vente mellom forespørslene, med mindre du låser opp
fjernadministrasjon med et kjøp i appen. I Windows- og macOS-appene er dette
låst opp. Se [MeshCore-apper](/apps/#cost).

## Dette kan du endre {#settings}

Over radio bruker du de samme kommandoene som over USB. Disse trenger du
oftest:

| Hva | Kommando |
| --- | --- |
| Navnet | `set name <name>` |
| Posisjonen | `set lat <degrees>` og `set lon <degrees>` |
| Klokken, ut fra tiden på telefonen din | `clock sync` |
| Timer mellom flood-adverts | `set flood.advert.interval <hours>` |
| Kunngjør den nå | `advert` |
| Omstart | `reboot` |

**Bruk verdiene for området ditt.** Området ditt kan ha endret noen av
standardverdiene, for eksempel antall timer mellom adverts.
[Anbefalte innstillinger](/guides/settings/) viser dem per område, med
kommandoene klare til å kopiere. Delen
[hold trafikken nede](/guides/settings/#traffic) gjelder for alle områder.

**Still klokken innimellom.** Uten klokkemodul mister en repeater tiden ved
hvert strømbrudd. Med `clock sync` stiller du den etter telefonen din.

**Oppdater den trådløst.** Med `start ota` starter du en firmwareoppdatering
på kort som støtter det. [Repeater-guiden](/repeater-guide/#update) har
fremgangsmåten.

## Dette krever USB {#usb}

Noen kommandoer virker bare over USB, for eksempel `set freq` og
fabrikktilbakestillingen `erase`. Hvis du bytter forhåndsinnstilling over radio,
kan du også miste kontakten: Da hører ikke repeateren companion-enheten din
lenger. Bytt forhåndsinnstilling over USB.

Alle kommandoer, med hva de gjør og hvilken startverdi de har, finner du i
[CLI-kommandoer](/guides/cli/).
