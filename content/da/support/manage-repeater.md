---
title: Administrer en repeater
lead: Log ind som admin fra appen, og ret din repeaters indstillinger over radioen, uden at klatre op til den. Nogle få kommandoer kræver USB-kablet.
description: 'Konfigurer en MeshCore-repeater på afstand: log ind som admin fra appen, ret dens indstillinger over mesh-netværket, indstil dens ur, og se hvad der kræver USB. Kontrolleret med firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Denne side følger MeshCore-firmware 1.19.0. Menunavnene kan variere lidt
fra den ene appversion til den anden.

En ny repeater sætter du først op over USB: dens forudindstilling, navn og
adgangskoder. I [repeater-guiden](/repeater-guide/#config) kan du se hvordan.
Når den er på meshet, administrerer du den overalt, hvor meshet når ud.

## Log ind som admin {#login}

1. Find repeateren blandt dine kontakter, og åbn den.
2. Log ind med admin-adgangskoden. Se
   [nå en repeater](/support/reach-repeater/), hvis den ikke svarer.
3. Åbn dens indstillinger, eller åbn dens kommandolinje for at skrive kommandoer.

På Android og iOS lader appen dig vente mellem forespørgsler, medmindre du låser
fjernadministration op med et køb i appen. I appene til Windows og macOS er den
allerede låst op. Se [MeshCore-apps](/apps/#cost).

## Det kan du ændre {#settings}

Over radioen bruger du de samme kommandoer som over USB. Dem her får du
mest brug for:

| Hvad | Kommando |
| --- | --- |
| Dens navn | `set name <name>` |
| Dens position | `set lat <degrees>` og `set lon <degrees>` |
| Dens ur, ud fra telefonens tid | `clock sync` |
| Timer mellem flood-adverts | `set flood.advert.interval <hours>` |
| Annoncer den nu | `advert` |
| Genstart | `reboot` |

**Brug værdierne for dit område.** Dit område har måske ændret nogle af
standardværdierne, fx antallet af timer mellem adverts. Under
[Anbefalede indstillinger](/guides/settings/) finder du dem for hvert område,
med kommandoer, du kan kopiere. Afsnittet
[hold trafikken nede](/guides/settings/#traffic) gælder for alle områder.

**Indstil uret en gang imellem.** Uden et urmodul mister en repeater tiden
ved hver strømafbrydelse. Med `clock sync` indstiller du den ud fra din telefon.

**Opdater den trådløst.** Med `start ota` starter du en firmwareopdatering på
boards, der understøtter det. Trinene står i [repeater-guiden](/repeater-guide/#update).

## Det kræver USB {#usb}

Nogle kommandoer virker kun over USB, fx `set freq` og fabriksnulstillingen
`erase`. Skifter du forudindstilling over radioen, kan du også miste
forbindelsen: Repeateren hører så ikke længere din companion. Skift
forudindstillingen over USB.

Alle kommandoer står i [CLI-kommandoer](/guides/cli/), med hvad de gør og
hvilken værdi de starter med.
