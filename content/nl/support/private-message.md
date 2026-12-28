---
title: Een privébericht sturen
lead: 'Open een contact en schrijf. Alleen die persoon kan het bericht lezen: het is end-to-end versleuteld. De app laat zien wanneer het is aangekomen.'
description: 'Stuur een privébericht (direct bericht) in MeshCore: open een contact en schrijf, zie wanneer het aankwam en wat je doet als het niet aankomt. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19f06a4a'
  seeded: '2026-12-28'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', 'bd4306c8', '2dd0c476']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', '581490bc', '35ba6c14', '03251437', '71af397b', '3dc83098', '0dcfcae6']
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

Je eerste bericht aan een contact gaat als flood: elke repeater die het hoort, geeft het door. De bevestiging brengt de route terug die het nam. Je volgende berichten volgen die route, en alleen de repeaters daarop zenden. Je node bewaart de route bij het contact, 1 route per contact, en de app leest hem daar uit.

Als de route wegvalt, verstuurt de app het bericht opnieuw. Standaard gaat de
laatste poging als flood. Een nieuwe route vervangt dan de oude. Je kunt de
route naar dat contact ook zelf resetten in de app.

Een kanaalbericht heeft geen opgeslagen route: het gaat altijd als flood. Wil je het pad zien dat een bericht nam, open het dan bij Kanalen op de [MeshCore Analyzer](https://meshcore-analyzer.eu/). Daar zie je welke repeaters het bericht hebben doorgegeven en welke observers het hebben gehoord. Een observer is een node die via MQTT doorstuurt wat hij hoort.

## Het bericht komt niet aan {#fails}

De app markeert een privébericht als de ontvanger bevestigt dat het is aangekomen. Een bericht zonder dat teken heeft de andere kant niet bereikt, of de bevestiging is op de terugweg verloren gegaan. Bij [berichten komen niet aan](/support/messages/#direct) staan de oorzaken, de meest waarschijnlijke eerst.

Volgende stap: [een repeater bereiken](/support/reach-repeater/).
