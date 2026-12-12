---
title: Správa repeatera
lead: Prihlás sa v aplikácii ako admin a meň nastavenia repeatera cez rádio, bez lezenia k nemu. Niekoľko príkazov vyžaduje USB kábel.
description: 'Vzdialená konfigurácia repeatera MeshCore: prihlásenie ako admin v aplikácii, zmena nastavení cez mesh, nastavenie hodín a čo vyžaduje USB. Overené na firmvéri 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Táto stránka vychádza z firmvéru MeshCore 1.19.0. Názvy menu sa môžu
v jednotlivých verziách aplikácie trochu líšiť.

Nový repeater najprv nastavíš cez USB: jeho predvoľbu, názov a heslá.
Postup nájdeš v [návode na repeater](/repeater-guide/#config). Keď je repeater
v mesh sieti, spravuješ ho odkiaľkoľvek, kam mesh dosiahne.

## Prihlásenie ako admin {#login}

1. Nájdi repeater vo svojich kontaktoch a otvor ho.
2. Prihlás sa admin heslom. Ak repeater neodpovedá, pozri
   [spojenie s repeaterom](/support/reach-repeater/).
3. Otvor jeho nastavenia alebo príkazový riadok, ak chceš písať príkazy.

Na Androide a iOS ťa aplikácia nechá medzi požiadavkami čakať, ak si vzdialenú
správu neodomkneš nákupom v aplikácii. V aplikáciách pre Windows a macOS je
odomknutá. Pozri [aplikácie MeshCore](/apps/#cost).

## Čo môžeš zmeniť {#settings}

Cez rádio používaš rovnaké príkazy ako cez USB. Tieto potrebuješ najčastejšie:

| Čo | Príkaz |
| --- | --- |
| Názov | `set name <name>` |
| Poloha | `set lat <degrees>` a `set lon <degrees>` |
| Hodiny podľa času v telefóne | `clock sync` |
| Počet hodín medzi flood advertmi | `set flood.advert.interval <hours>` |
| Okamžité ohlásenie | `advert` |
| Reštart | `reboot` |

**Používaj hodnoty svojej oblasti.** Tvoja oblasť mohla niektoré predvolené
hodnoty zmeniť, napríklad počet hodín medzi advertmi. Stránka
[Odporúčané nastavenia](/guides/settings/) ich uvádza pre každú oblasť aj
s príkazmi na skopírovanie. Jej časť [obmedzenie prevádzky](/guides/settings/#traffic)
platí pre všetky oblasti.

**Občas nastav hodiny.** Repeater bez modulu hodín stratí čas pri každom
výpadku napájania. Príkazom `clock sync` ich nastavíš podľa telefónu.

**Aktualizuj ho bezdrôtovo.** Príkazom `start ota` spustíš aktualizáciu
firmvéru na doskách, ktoré to podporujú. Postup nájdeš
v [návode na repeater](/repeater-guide/#update).

## Čo vyžaduje USB {#usb}

Niektoré príkazy fungujú len cez USB, napríklad `set freq` a obnovenie
továrenských nastavení `erase`. Zmenou predvoľby cez rádio sa tiež môžeš
odrezať: repeater potom tvoj companion už nepočuje. Predvoľbu meň cez USB.

Všetky príkazy nájdeš na stránke [Príkazy CLI](/guides/cli/), aj s tým, čo
robia, a s ich počiatočnou hodnotou.
