---
title: Een repeater beheren
lead: Log vanuit de app in als beheerder en wijzig de instellingen van je repeater via de radio, zonder dat je naar boven hoeft te klimmen. Voor een paar commando's heb je de USB-kabel nodig.
description: 'Een MeshCore-repeater op afstand instellen: log vanuit de app in als beheerder, wijzig de instellingen via de mesh, zet de klok gelijk en lees wat USB nodig heeft. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'ae068ac6'
  seeded: '2026-12-28'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '5e0c1d83', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', 'd8ef299a', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0. Menunamen kunnen per appversie
iets verschillen.

Een nieuwe repeater stel je eerst in via USB: de preset, de naam en de
wachtwoorden. In de [repeatergids](/repeater-guide/#config) lees je hoe dat
gaat. Staat hij eenmaal op de mesh, dan beheer je hem vanaf elke plek die de
mesh bereikt.

## Inloggen als beheerder {#login}

1. Zoek de repeater op in je contacten en open hem.
2. Log in met het beheerderswachtwoord. Kijk bij
   [een repeater bereiken](/support/reach-repeater/) als hij niet antwoordt.
3. Open de instellingen, of de opdrachtregel om commando's te typen.

Op Android en iOS laat de app je wachten tussen verzoeken. Dat stopt als je
beheer op afstand ontgrendelt met een aankoop in de app. In de apps voor
Windows en macOS is dit al ontgrendeld. Zie [MeshCore-apps](/apps/#cost).

## Wat je kunt wijzigen {#settings}

Via de radio gebruik je dezelfde commando's als via USB. Deze heb je het
vaakst nodig:

| Wat | Commando |
| --- | --- |
| De naam | `set name <name>` |
| De positie | `set lat <degrees>` en `set lon <degrees>` |
| De klok, op basis van de tijd van je telefoon | `clock sync` |
| Uren tussen flood-adverts | `set flood.advert.interval <hours>` |
| Nu aankondigen | `advert` |
| Herstarten | `reboot` |

**Gebruik de waarden van je omgeving.** Je omgeving heeft misschien een paar
standaardwaarden aangepast, zoals het aantal uren tussen adverts. Op
[Aanbevolen instellingen](/guides/settings/) vind je ze per gebied, met de
commando's om te kopiëren. Het onderdeel [Houd het verkeer laag](/guides/settings/#traffic) geldt voor elk gebied.

**Zet de klok af en toe gelijk.** Zonder klokmodule raakt een repeater bij
elke stroomuitval de tijd kwijt. Met `clock sync` zet je hem gelijk met je
telefoon.

**Houd hem in de gaten.** De status na een login toont de batterij, de uptime en de verzonden en gehoorde pakketten. Met het alleen-lezen-wachtwoord, sinds 1.19, leest iemand ook de sensoren uit en verandert niets. Vraag het niet op met een korte timer: elke aanvraag is verkeer op de mesh.

**Werk hem draadloos bij.** Met `start ota` start je een firmware-update op
boards die dat ondersteunen. In de [repeatergids](/repeater-guide/#update)
staan de stappen.

## Waarvoor je USB nodig hebt {#usb}

Sommige commando's werken alleen via USB, zoals `set freq` en de
fabrieksreset `erase`. Als je de preset via de radio wijzigt, kun je jezelf
ook buitensluiten: de repeater hoort je companion dan niet meer. Wijzig de
preset via USB.

Alle commando's staan in [CLI-commando's](/guides/cli/), met wat ze doen en
hun beginwaarde.
