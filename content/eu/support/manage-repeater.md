---
title: Errepikagailu bat kudeatu
lead: Hasi saioa administratzaile gisa aplikaziotik, eta aldatu zure errepikagailuaren ezarpenak irratiz, hara igo gabe. Komando batzuek USB kablea behar dute.
description: 'Konfiguratu MeshCore errepikagailu bat urrutitik: hasi saioa administratzaile gisa aplikaziotik, aldatu ezarpenak mesh sarearen bidez, ezarri erlojua, eta ikusi zerk behar duen USB. Firmware 1.19.0 bertsioarekin egiaztatua.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-13'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Orri hau MeshCore firmwarearen 1.19.0 bertsioan oinarritzen da. Menuen izenak apur
bat alda daitezke aplikazioaren bertsio batetik bestera.

Errepikagailu berri bat USB bidez konfiguratzen duzu lehenik: preseta, izena
eta pasahitzak. [Errepikagailuaren gidak](/repeater-guide/#config) erakusten
du nola. Mesh sarean dagoenean, mesh sarea iristen den edozein lekutatik
kudeatzen duzu.

## Hasi saioa administratzaile gisa {#login}

1. Bilatu errepikagailua zure kontaktuetan eta ireki.
2. Hasi saioa administratzailearen pasahitzarekin. Erantzuten ez badu, ikusi
   [errepikagailu batera iristea](/support/reach-repeater/).
3. Ireki haren ezarpenak, edo haren komando-lerroa komandoak idazteko.

Android eta iOS sistemetan, aplikazioak itxaronarazi egiten zaitu eskaeren
artean, urruneko kudeaketa aplikazio barruko erosketa batekin desblokeatzen ez
baduzu. Windows eta macOS aplikazioetan desblokeatuta dago. Ikusi
[MeshCore aplikazioak](/apps/#cost).

## Zer alda dezakezun {#settings}

Irrati bidez USB bidez bezalako komando berak erabiltzen dituzu. Hauek dira
gehien behar dituzunak:

| Zer | Komandoa |
| --- | --- |
| Izena | `set name <name>` |
| Kokapena | `set lat <degrees>` eta `set lon <degrees>` |
| Erlojua, zure telefonoaren ordutik | `clock sync` |
| Flood iragarkien arteko orduak | `set flood.advert.interval <hours>` |
| Iragarri orain | `advert` |
| Berrabiarazi | `reboot` |

**Erabili zure eremuko balioak.** Baliteke zure eremuan lehenetsitako balio
batzuk aldatu izana, iragarkien arteko orduak adibidez.
[Gomendatutako ezarpenak](/guides/settings/) orriak eremuka zerrendatzen ditu,
kopiatzeko komandoekin. Orri horretako [trafikoa gutxitzea](/guides/settings/#traffic)
atala eremu guztietarako da baliagarria.

**Ezarri erlojua noizean behin.** Erloju-modulurik gabe, errepikagailuak ordua
galtzen du argia joaten den bakoitzean. `clock sync` komandoarekin zure
telefonotik ezartzen duzu.

**Eguneratu airez.** `start ota` komandoarekin firmware eguneratze bat abiarazten
duzu, eguneratze hori onartzen duten plaketan. Urratsak
[errepikagailuaren gidan](/repeater-guide/#update) daude.

## USB behar duena {#usb}

Komando batzuek USB bidez bakarrik funtzionatzen dute, adibidez `set freq` eta
fabrikako berrezartzea egiten duen `erase`. Irrati bidez preseta aldatzen baduzu,
errepikagailutik deskonektatuta gera zaitezke: errepikagailuak ez du jada
zure companion-a entzuten. Aldatu preseta USB bidez.

Komando guztiak, bakoitzak zer egiten duen eta zein baliorekin hasten den,
[CLI komandoak](/guides/cli/) orrian daude.
