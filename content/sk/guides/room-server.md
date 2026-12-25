---
title: Nastav si room server
lead: Room server je nástenka správ pre tvoju oblasť. Ľudia, ktorí boli mimo dosahu, sa neskôr prihlásia a dostanú príspevky, ktoré im ušli.
description: 'Nastav si MeshCore room server: nahraj firmvér, nastav predvoľbu, meno a heslá, umiestni ho tam, kam mesh dosiahne, a prihlás sa z aplikácie. Overené na firmvéri 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Táto stránka vychádza z firmvéru MeshCore 1.19.0.

Správa v kanáli sa dostane len k ľuďom, ktorí sú práve v dosahu. Room
server príspevky uchováva. Keď sa prihlásiš, pošle ti tie, ktoré ti ušli,
najviac posledných 32. Miestna skupina ho používa na oznamy a zápisy zo
stretnutí.

## Čo vedieť vopred {#limits}

- **Príspevky drží iba v pamäti.** Reštart alebo výpadok prúdu ich zmaže. Zabezpeč mu stabilné napájanie.
- **Predvolene neopakuje.** Na to daj [repeater](/repeater-guide/) na samostatnú dosku.
- **Príspevok pojme až 151 bajtov**, o niečo menej ako textová správa.

## 1. Nahraj firmvér {#flash}

Hodí sa každá doska zo [stránky zariadení](/devices/), pri ktorej je uvedený
room server. Otvor [flasher](/firmware/flasher/), vyber svoju dosku a zvoľ
**Room server**.

Firmvér MeshCore beží na doskách LoRa, nie na počítači Raspberry Pi.
V jeho zdrojovom kóde je verzia room servera pre Raspberry Pi Pico W, malú
dosku s mikrokontrolérom.

## 2. Nastav ho cez USB {#setup}

Nechaj dosku na USB kábli. Otvor [sériovú konzolu](/firmware/console/) v prehliadači Chrome, Edge alebo Opera a napíš tieto príkazy:

| Čo | Príkaz |
| --- | --- |
| Predvoľba tvojej oblasti | `set radio <freq>,<bw>,<sf>,<cr>` |
| Jeho názov | `set name <name>` |
| Heslo správcu | `password <new password>` |
| Heslo na vstup | `set guest.password <password>` |
| Jeho poloha, voliteľné | `set lat <lat>` a `set lon <lon>` |
| Reštart | `reboot` |

V [Odporúčaných nastaveniach](/guides/settings/) nájdeš hodnoty predvoľby pre každú oblasť.
Bez správnej predvoľby room server mesh nepočuje.

**Zmeň heslo správcu.** Na začiatku je to `password` a každý, kto sa ním
prihlási, sa stáva správcom. Od verzie 1.19 sa musí líšiť od hesla na
vstup.

**Vyber heslo na vstup.** Väčšina buildov začína s `hello`; `get
guest.password` ukáže tvoje. Každý, kto ho pozná, môže čítať aj písať. Daj ho
ľuďom, ktorých chceš mať v miestnosti.

**Nechaj ostatných čítať bez hesla**, ak chceš: po `set allow.read.only on`
môže každý vojsť a čítať, ale nie písať. Predvolene je to vypnuté a nesprávne heslo
vtedy nedostane odpoveď.

## 3. Umiestni ho {#place}

Daj ho tam, kde ho počuje niektorý repeater mesh siete. Každých 47 hodín
pošle flood advert, aby si ho ostatní mohli pridať. Po umiestnení raz zadaj
`advert`, aby nikto nemusel čakať tak dlho.

## 4. Prihlás sa z aplikácie {#login}

1. Nájdi room server medzi kontaktmi. Objaví sa, keď k tebe dorazí jeho
   advert.
2. Otvor ho a prihlás sa heslom na vstup.
3. Príspevky, ktoré ti ušli, prichádzajú jeden po druhom. Príspevok napíšeš
   ako správu v chate.

S heslom správcu získaš prístup aj k jeho nastaveniam. Potom ho spravuješ cez
rádio, rovnakými príkazmi ako cez USB. Niektoré príkazy fungujú len cez USB,
napríklad `set freq` a `erase`.

Príkazom `room.post <text>` pošleš správu v mene samotného room servera,
napríklad oznam.

Všetky príkazy aj s tým, čo robia, a s ich počiatočnou hodnotou nájdeš
v [príkazoch CLI](/guides/cli/).
