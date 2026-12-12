---
title: In repeater berikke
lead: 'Do berikst in repeater oer de mesh, fan dyn companion út: do logst yn mei it wachtwurd en lêst de status. Bluetooth makket gjin ferbining mei in repeater.'
description: 'Ferbining meitsje mei in MeshCore-repeater: log yn de app oer de mesh yn as gast of admin, kontrolearje oft er antwurdet en folgje de rûte dêrhinne. Kontrolearre tsjin firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Dizze side folget MeshCore-firmware 1.19.0. Menunammen kinne per ferzje fan de app
in bytsje ferskille.

In repeater hat gjin Bluetooth. Do berikst him oer de mesh of mei in kabel:

- **Oer de mesh**, mei de app op dyn companion. Dat wurket oeral
  wêr't de mesh komt.
- **Oer USB**, mei in kabel, yn de [seriële konsole](/firmware/console/).

## Oer de mesh ynlogge {#login}

1. Sykje de repeater yn dyn kontakten. Hy ferskynt sadree't syn advert by dy
   oankommen is. Repeaters stjoere elke 47 oeren in advert.
2. Iepenje him en log yn.
   - As **gast**, mei it gastwachtwurd, of sûnder as er gjin wachtwurd hat.
     Do lêst syn status en syn buorren.
   - Mei it **wachtwurd foar allinnich lêzen**, as de eigner dat ynsteld hat. Dan
     lêst do ek syn sensors. Repeaters hawwe dit wachtwurd sûnt 1.19.
   - As **admin**, mei it adminwachtwurd. Dan feroarest do ek syn ynstellings.
     Sjoch [in repeater beheare](/support/manage-repeater/).
3. As do binnen bist, freegje dan syn status op: de batterij, hoe lang er al
   oan stiet en hoefolle pakketten er stjoerd en heard hat.

Elk fersyk jout ferkear op de mesh. Log yn as it nedich is, net op in timer.

## Kontrolearje oft er antwurdet {#ping}

In antwurd op dyn oanmelding is de kontrôle: de repeater hat dy heard, en do hast
him ek heard. Komt der gjin antwurd, dan kaam ien fan de twa net troch. Besykje
it nochris fan in heger plak, of kontrolearje de rûte hjirûnder.

**Folgje de rûte.** Mei de app kinst do in trace lâns de rûte nei in kontakt stjoere.
Elke repeater ûnderweis foeget ta hoe goed er de foarige heard hat. Sa sjochst
do hokker hop swak is.

## Hy antwurdet net {#fails}

- **It wachtwurd is ferkeard.** In repeater antwurdet hielendal net op in
  ferkeard wachtwurd. It liket dan oft er bûten berik is.
- **Er is bûten berik.** Sjoch
  [gjin nodes of kontakten](/support/no-nodes/#reach) om in repeater binnen
  berik te finen.
- **De rûte dêrhinne is brutsen.** Set it paad nei de repeater yn de app
  werom. Dan floodet de folgjende oanmelding.

Folgjende: [in repeater beheare](/support/manage-repeater/).
