---
title: Stjoer berjochten as groep sûnder repeater
lead: Op in kuier, in boat of in festivalterrein berikt miskien gjin inkele repeater dy. Dyn nodes hearre inoar dochs yn direkt berik, en mei in eigen repeater kinst fierder.
description: 'Brûk MeshCore as groep wêr''t gjin repeater dy berikt: stjoer berjochten binnen direkt berik, bring dyn eigen repeater mei of brûk Repeat Mode op 869.495 MHz. Kontrolearre mei firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Dizze side giet út fan MeshCore firmware 1.19.0.

## Yn direkt berik {#direct}

Companions, de nodes dêr't do berjochten fan stjoerst, hearre elkoar sûnder repeater
as se yn direkt berik binne. Do hast neat ekstra nedich.

- Set elkenien op deselde preset.
- Foar direkte berjochten moatte do en de oare inoar as kontakt hawwe. Stjoer in
  advert. Yn berik is in advert mei nul hops genôch.
- Brûk foar de hiele groep in privee kanaal mei in dielde kaai, of in
  hashtag-kanaal.

Muorren, heuvels en minskelichems ferminderje it berik.

## Nim in repeater mei {#repeater}

In repeater is in node dy't berjochten trochjout. Ien dy't do sels meinimst, is
de bêste manier om fierder te kommen. Flash in board as repeater yn de
[flasher](/firmware/flasher/). Jou it dan dyn preset, in namme en in nij
admin-wachtwurd. Yn de [repeater-hantlieding](/repeater-guide/#config) steane de stappen.

Set him sa heech as do kinst: op in tintstok, in mêst of in heuvel. In
powerbank of in batterij jout him stroom.

Dyn eigen nodes hâlde harren gewoane ynstellingen. Do bist wer op de mesh sa
gau't ien fan de repeaters fan de mesh tichtby is.

- **Regio.** In nije repeater jout berjochten troch sûnder regio. Stjoert
  de app fan ien mei in regio, as standertregio of op it kanaal? Foegje
  dy regio ta oan de repeater, of helje him yn de app fuort.
- **Stjoertiid.** Typ `set dutycycle 10`. In repeater begjint op 50%, en
  de limyt yn Europa yn dizze bân is 10%.

In repeater dy't fan plak feroaret, makket de rûtes stikken dy't dyn nodes leard hawwe. Set it
paad nei in kontakt yn de app werom, of brûk in kanaal.

In [room server](/guides/room-server/) bewarret de lêste 32 berjochten foar
minsken dy't bûten berik wiene. Standert jout er gjin berjochten troch.

## Repeat Mode {#repeat-mode}

Mei Repeat Mode oan jout in companion berjochten ek troch. It bestiet sûnt
firmware 1.13 en wurket allinnich op 3 frekwinsjes: 433.000, 869.495 en
918.000 MHz. Yn Europa past allinnich 869.495 MHz. 433.000 leit krekt ûnder
de lisinsjefrije bân, en 918 hat yn in grut part fan Europa in tige krappe limyt.

Brûk it as lêste middel, fanwegen syn beheiningen:

- **Do giest fan de mesh ôf.** Gjin Europeeske preset brûkt 869.495 MHz. Elkenien
  yn de groep stelt deselde 4 radiowearden yn, en set se dêrnei werom.
- **Brûk 62.5 of 125 kHz bânbreedte.** 250 kHz giet oer de râne fan de bân.
  Dy rint fan 869.4 oant 869.65 MHz.
- **Op syn minst ien node hat Repeat Mode oan.**
- **Hâld de groep lyts.** De firmware beheint net hoe fier't in berjocht
  trochjûn wurdt.
- **Stjoer net folle.** De wetlike limyt is 10% fan de tiid, en in companion
  stoppet dy net foar 50%.

## Test it thús {#test}

Set alles yn foar't do fuortgiest. Rin útinoar en sjoch wêr't de berjochten
ophâlde. Laad elke node op en nim in reservebatterij mei.

## Needgefallen {#emergencies}

Rekkenje net op MeshCore om help te roppen: miskien is der gjinien yn berik, en
gjinien hoecht te harkjen. Nim yn de bergen in persoanlik needbaken (PLB) mei.
Nim op see in PLB en in VHF-radio mei.
