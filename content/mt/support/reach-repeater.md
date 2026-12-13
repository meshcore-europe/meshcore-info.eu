---
title: Ilħaq repeater
lead: 'Tilħaq repeater permezz tal-mesh, mill-companion tiegħek: idħol bil-password tiegħu u aqra l-istatus tiegħu. Il-Bluetooth ma jgħaqqadx ma'' repeater.'
description: 'Qabbad ma'' repeater MeshCore: idħol fuq il-mesh mill-app bħala mistieden jew admin, iċċekkja li jwieġeb, u segwi r-rotta lejh. Ivverifikat mal-firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-13'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Din il-paġna ssegwi l-firmware MeshCore 1.19.0. L-ismijiet tal-menu jistgħu jvarjaw ftit
minn verżjoni għal oħra tal-app.

Ir-repeater m'għandux Bluetooth. Tilħqu permezz tal-mesh jew b'kejbil:

- **Permezz tal-mesh**, mill-app fuq il-companion tiegħek. Dan jaħdem minn kull post
  fejn jasal il-mesh.
- **Permezz tal-USB**, b'kejbil, fil-[console serjali](/firmware/console/).

## Idħol permezz tal-mesh {#login}

1. Sib ir-repeater fil-kuntatti tiegħek. Jidher wara li jkun wasallek l-advert tiegħu;
   ir-repeaters jibagħtu wieħed kull 47 siegħa.
2. Iftħu u idħol fih.
   - Bħala **mistieden**, bil-password tal-mistiednin, jew mingħajr password jekk
     m'għandux waħda. Taqra l-istatus tiegħu u l-ġirien tiegħu.
   - Bil-**password għall-qari biss**, jekk is-sid tiegħu jkun daħħal waħda.
     Taqra wkoll is-sensuri tiegħu. Ir-repeaters għandhom din il-password mill-verżjoni
     1.19.
   - Bħala **admin**, bil-password tal-admin. Tista' tibdel ukoll is-settings tiegħu.
     Ara [immaniġġja repeater](/support/manage-repeater/).
3. Ladarba tkun ġewwa, itlob l-istatus tiegħu: il-batterija, kemm ilu
   mixgħul, u kemm-il pakkett bagħat u sema'.

Kull talba hija traffiku fuq il-mesh. Idħol meta jkollok bżonn, mhux b'timer
fiss.

## Iċċekkja li jwieġeb {#ping}

It-tweġiba għal-login tiegħek hija l-kontroll: ir-repeater semgħek, u int smajtu lilu.
Jekk ma tiġix tweġiba, wieħed mit-tnejn ma wasalx. Erġa' pprova minn post
ogħla, jew iċċekkja r-rotta hawn taħt.

**Segwi r-rotta.** L-app tista' tibgħat trace tul ir-rotta lejn kuntatt.
Kull repeater fit-triq iżid kemm sema' tajjeb lir-repeater ta' qablu. Imbagħad tara
liema hop huwa dgħajjef.

## Ma jwieġebx {#fails}

- **Il-password hija ħażina.** Repeater ma jwieġeb xejn għal password ħażina,
  u għalhekk jidher qisu barra l-firxa.
- **Huwa barra l-firxa.** Ara
  [l-ebda node jew kuntatt](/support/no-nodes/#reach) dwar kif issib
  repeater fil-firxa.
- **Ir-rotta lejh inqatgħet.** Irrisettja l-path lejn ir-repeater fl-app, biex
  il-login li jmiss isir bi flood.

Li jmiss: [immaniġġja repeater](/support/manage-repeater/).
