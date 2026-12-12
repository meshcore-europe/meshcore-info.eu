---
title: Een privébericht sturen
lead: 'Open een contact en schrijf. Alleen die persoon kan het bericht lezen: het is end-to-end versleuteld. De app laat zien wanneer het is aangekomen.'
description: 'Stuur een privébericht (direct bericht) in MeshCore: open een contact en schrijf, zie wanneer het aankwam en wat je doet als het niet aankomt. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0. Menunamen kunnen per appversie iets verschillen.

Een privébericht, of direct bericht, gaat naar één contact. Een bericht in een
kanaal gaat naar iedereen die dat kanaal heeft.

## Versturen {#send}

1. Jij en de ander moeten elkaar allebei als contact hebben. Zie
   [een contact toevoegen](/support/add-contact/).
2. Open het contact in de app en typ je bericht.
3. Verstuur het. De app markeert het bericht zodra de ander bevestigt dat het
   is aangekomen.

Alleen dat contact kan het lezen: het is end-to-end versleuteld. De repeaters
onderweg geven het door zonder het te lezen.

## Hoe het bericht de weg vindt {#route}

Je eerste bericht aan een contact gaat als flood: elke repeater die het
hoort, geeft het door. De bevestiging brengt de route terug die het bericht
heeft afgelegd. Je volgende berichten volgen die route, en alleen de repeaters
op die route zenden.

Als de route wegvalt, verstuurt de app het bericht opnieuw. Standaard gaat de
laatste poging als flood. Een nieuwe route vervangt dan de oude. Je kunt de
route naar dat contact ook zelf resetten in de app.

## Het bericht komt niet aan {#fails}

Een bericht zonder bevestiging heeft de ander niet bereikt, of de bevestiging
is op de terugweg verloren gegaan. Zie
[berichten komen niet aan](/support/messages/#direct) voor de oorzaken, de
meest waarschijnlijke eerst.

Volgende stap: [een repeater bereiken](/support/reach-repeater/).
