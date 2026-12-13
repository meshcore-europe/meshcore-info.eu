---
title: Immaniġġja repeater
lead: Idħol bħala admin mill-app u biddel is-settings tar-repeater tiegħek bir-radju, mingħajr ma titla' sa fejn hu. Ftit kmandi jeħtieġu l-kejbil USB.
description: 'Ikkonfigura repeater ta'' MeshCore mill-bogħod: idħol bħala admin mill-app, biddel is-settings tiegħu fuq il-mesh, issettja l-arloġġ tiegħu, u x''jeħtieġ USB. Iċċekkjat mal-firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-13'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Din il-paġna ssegwi l-firmware 1.19.0 ta' MeshCore. L-ismijiet tal-menus jistgħu
jvarjaw ftit minn verżjoni għal oħra tal-app.

L-ewwel tissettja repeater ġdid permezz tal-USB: il-preset, l-isem u l-passwords
tiegħu. Il-[gwida tar-repeater](/repeater-guide/#config) turik kif. Ladarba jkun
fuq il-mesh, timmaniġġjah minn kull post fejn jasal il-mesh.

## Idħol bħala admin {#login}

1. Sib ir-repeater fil-kuntatti tiegħek u iftħu.
2. Idħol bil-password tal-admin. Jekk ma jwiġibx, ara
   [ilħaq repeater](/support/reach-repeater/).
3. Iftaħ is-settings tiegħu, jew il-command line tiegħu biex tikteb il-kmandi.

Fuq Android u iOS, l-app iġġiegħlek tistenna bejn talba u oħra. Dan jieqaf jekk
tiftaħ il-ġestjoni mill-bogħod b'xiri ġewwa l-app. Fl-apps ta' Windows u macOS
din il-funzjoni hija diġà miftuħa. Ara [l-apps ta' MeshCore](/apps/#cost).

## X'tista' tbiddel {#settings}

Fuq ir-radju tuża l-istess kmandi li tuża fuq l-USB. Dawn huma dawk li l-aktar
għandek bżonn:

| X'inhu | Kmand |
| --- | --- |
| L-isem tiegħu | `set name <name>` |
| Il-pożizzjoni tiegħu | `set lat <degrees>` u `set lon <degrees>` |
| L-arloġġ tiegħu, mill-ħin tat-telefon tiegħek | `clock sync` |
| Is-sigħat bejn flood advert u ieħor | `set flood.advert.interval <hours>` |
| Ħabbru issa | `advert` |
| Erġa' ixgħlu | `reboot` |

**Uża l-valuri taż-żona tiegħek.** Iż-żona tiegħek setgħet biddlet xi wħud
mill-valuri default, bħas-sigħat bejn advert u ieħor. Is-[settings rakkomandati](/guides/settings/)
jelenkawhom għal kull żona, flimkien mal-kmandi biex tikkopjahom. Il-parti
[naqqas it-traffiku](/guides/settings/#traffic) tgħodd għal kull żona.

**Issettja l-arloġġ kultant.** Mingħajr modulu tal-arloġġ, repeater jitlef il-ħin
ma' kull qtugħ tad-dawl. `clock sync` jissettjah mit-telefon tiegħek.

**Aġġornah bir-radju.** `start ota` jibda aġġornament tal-firmware fuq boards li
jappoġġjawh. Il-[gwida tar-repeater](/repeater-guide/#update) fiha l-passi.

## X'jeħtieġ USB {#usb}

Xi kmandi jaħdmu biss fuq l-USB, bħal `set freq` u r-reset tal-fabbrika
`erase`. Bidla fil-preset bir-radju tista' wkoll taqtagħlek il-konnessjoni:
ir-repeater ma jibqax jisma' l-companion tiegħek. Biddel il-preset fuq l-USB.

Kull kmand, b'dak li jagħmel u l-valur li jibda bih, jinsab fil-paġna
[CLI commands](/guides/cli/).
