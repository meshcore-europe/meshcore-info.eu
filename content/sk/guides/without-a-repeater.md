---
title: Skupinové správy bez repeatera
lead: Na túre, na lodi alebo na festivale k tebe nemusí dosiahnuť žiadny repeater. Tvoje uzly sa aj tak počujú v priamom dosahu a repeater, ktorý si prinesieš, ťa dostane ďalej.
description: 'Používaj MeshCore v skupine tam, kam nedosiahne žiadny repeater: píš si v priamom dosahu, prines si vlastný repeater alebo použi Repeat Mode na 869.495 MHz. Overené na firmvéri 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Táto stránka vychádza z firmvéru MeshCore 1.19.0.

## V priamom dosahu {#direct}

Companiony, teda uzly, z ktorých píšeš správy, sa počujú aj bez repeatera,
keď sú v priamom dosahu. Nič ďalšie nepotrebuješ.

- Nech má každý rovnakú predvoľbu.
- Pre priame správy potrebuješ druhého v kontaktoch a on teba. Pošli advert.
  V dosahu stačí advert s nula hopmi.
- Pre celú skupinu použi súkromný kanál so spoločným kľúčom alebo hashtagový
  kanál.

Steny, kopce a ľudské telá dosah skracujú.

## Prines si repeater {#repeater}

Repeater je uzol, ktorý posiela správy ďalej. Vlastný repeater je najlepší
spôsob, ako dosiahnuť ďalej. Vo [flasheri](/firmware/flasher/) nahraj do
dosky firmvér repeatera. Potom mu nastav svoju predvoľbu, meno a nové
administrátorské heslo. Postup nájdeš v [návode na repeater](/repeater-guide/#config).

Umiestni ho čo najvyššie: na stanovú tyč, stožiar alebo kopec. Napájaš ho
z powerbanky alebo batérie.

Tvoje vlastné uzly si ponechajú bežné nastavenia. Hneď ako je nablízku
niektorý repeater zo siete, si znova v meshi.

- **Región.** Nový repeater posiela správy ďalej bez regiónu. Posiela niečia
  aplikácia správy s regiónom, ako predvolený región alebo na kanáli? Pridaj
  ten región do repeatera alebo ho v aplikácii vymaž.
- **Vysielací čas.** Zadaj `set dutycycle 10`. Repeater začína na 50%
  a limit v Európe je v tomto pásme 10%.

Repeater, ktorý sa presúva, naruší trasy, ktoré sa tvoje uzly naučili.
V aplikácii resetuj cestu ku kontaktu alebo použi kanál.

[Room server](/guides/room-server/) uchováva posledných 32 príspevkov pre
ľudí, ktorí boli mimo dosahu. Predvolene správy ďalej neposiela.

## Repeat Mode {#repeat-mode}

Keď zapneš Repeat Mode, aj companion posiela správy ďalej. Existuje od
firmvéru 1.13 a funguje len na 3 frekvenciách: 433.000, 869.495 a
918.000 MHz. V Európe sa hodí iba 869.495 MHz. 433.000 leží tesne pod
pásmom bez licencie a 918 má vo veľkej časti Európy veľmi prísny limit.

Pre jeho obmedzenia ho používaj až ako poslednú možnosť:

- **Opustíš mesh.** Žiadna európska predvoľba nepoužíva 869.495 MHz. Všetci
  v skupine si prepnú rovnaké 4 rádiové hodnoty a potom zase späť.
- **Použi šírku pásma 62.5 alebo 125 kHz.** 250 kHz presahuje okraj pásma,
  ktoré siaha od 869.4 do 869.65 MHz.
- **Aspoň jeden uzol má zapnutý Repeat Mode.**
- **Skupinu udržuj malú.** Firmvér neobmedzuje, ako ďaleko sa správa
  posiela.
- **Posielaj málo.** Zákonný limit je 10% času a companion ťa nezastaví
  skôr než na 50%.

## Vyskúšaj to doma {#test}

Všetko nastav ešte pred odchodom. Rozíď sa s ostatnými a sleduj, kde správy
prestanú prichádzať. Nabi každý uzol a zbaľ si náhradnú batériu.

## Núdzové situácie {#emergencies}

Nespoliehaj sa na MeshCore, keď potrebuješ privolať pomoc: nikto nemusí byť
v dosahu a nikto nemusí počúvať. V horách nos so sebou osobný núdzový
maják (PLB). Na mori nos PLB a VHF rádiostanicu.
