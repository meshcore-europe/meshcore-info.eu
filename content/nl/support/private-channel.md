---
title: Een privékanaal maken
lead: Een privékanaal is een groepschat voor de mensen die jij kiest. Maak het in de app, deel de sleutel met hen, en alleen zij kunnen het lezen.
description: 'Maak een privékanaal in MeshCore: maak het in de app, deel de sleutel als QR-code, voeg een kanaal toe dat iemand met je deelde, en wat anderen er nog van zien. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0. De namen in het menu kunnen
per app-versie iets verschillen.

Een kanaal is een naam en een sleutel. Public en de hashtagkanalen, zoals
`#utrecht`, hebben een sleutel die iedereen mag kennen. Een privékanaal krijgt
een willekeurige sleutel, en alleen de mensen aan wie je die geeft, kunnen
meelezen.

## Het kanaal maken {#make}

1. Open de kanalen in de app en tik op de knop om er een toe te voegen.
2. Kies voor een nieuw privékanaal, en geef het een naam.
3. De app maakt er een willekeurige sleutel voor. Je kunt er meteen in sturen.

De naam is alleen een label op je eigen node. De sleutel bepaalt wie het
kanaal leest, dus twee privékanalen met dezelfde naam zijn nog steeds twee kanalen.

## De sleutel delen {#share}

Open het kanaal en deel het. De app toont een QR-code met de naam en de
sleutel.

- **Laat de QR-code zien** aan de mensen die je erbij wilt hebben, bijvoorbeeld
  op een [bijeenkomst](/meetings/).
- **Stuur de sleutel** alleen via een chat die je vertrouwt, of als privébericht
  via de mesh. Zet hem nooit in een kanaal, een groepschat of een forum.

Iedereen met de sleutel kan het kanaal lezen en erin schrijven, en kan de
sleutel doorgeven. Je kunt hem niet terugnemen. Wil je iemand buitensluiten,
maak dan een nieuw kanaal en deel de sleutel alleen met de anderen.

## Een gedeeld kanaal toevoegen {#add}

1. Open de kanalen in de app en tik op de knop om er een toe te voegen.
2. Scan de QR-code, of kies voor deelnemen aan een privékanaal en typ de naam en
   de sleutel.
3. Berichten in het kanaal verschijnen vanaf nu. Berichten van daarvoor krijg je
   niet.

Een node heeft een vast aantal plekken voor kanalen, van 8 tot 40 op de meeste boards. Zijn
ze vol, verwijder dan een kanaal dat je niet meer gebruikt.

## Wie het kan lezen {#who}

Alleen nodes met de sleutel kunnen een bericht lezen. De repeaters geven het
door zonder het te lezen, net als een [privébericht](/support/private-message/).

Wat anderen nog wel zien, en wat [observers](/network/) aan de kaarten melden:

- dat er een kanaalbericht is verstuurd, wanneer, en via welke repeaters;
- een hint van 1 byte van de sleutel, veel te kort om de sleutel te achterhalen.

De naam van het kanaal, de tekst en wie het schreef, zien ze niet.

Binnen het kanaal is een naam geen bewijs. Iedereen met de sleutel kan onder
elke naam schrijven, dus gebruik voor iets dat maar één persoon mag zeggen een
[privébericht](/support/private-message/).

Een kanaalbericht floodt altijd, dus het neemt zendtijd in het hele gebied.
Houd berichten kort.

Verder: [een repeater bereiken](/support/reach-repeater/).
