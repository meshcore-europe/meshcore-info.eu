---
title: Retranslatora pārvaldība
lead: Piesakies kā administrators lietotnē un maini retranslatora iestatījumus pa radio, nekāpjot pie tā. Dažām komandām vajag USB kabeli.
description: 'Konfigurē MeshCore retranslatoru attālināti: piesakies kā administrators lietotnē, maini iestatījumus pa mesh tīklu, iestati pulksteni un uzzini, kam vajag USB. Pārbaudīts ar programmaparatūru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-13'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Šī lapa atbilst MeshCore programmaparatūrai 1.19.0. Izvēlņu nosaukumi dažādās
lietotnes versijās var nedaudz atšķirties.

Jaunu retranslatoru vispirms iestati pa USB: tā priekšiestatījumu, nosaukumu un
paroles. Kā to izdarīt, rāda [retranslatora ceļvedis](/repeater-guide/#config).
Kad retranslators ir mesh tīklā, tu to pārvaldi no jebkuras vietas, kur mesh
tīkls sniedzas.

## Piesakies kā administrators {#login}

1. Atrodi retranslatoru savos kontaktos un atver to.
2. Piesakies ar administratora paroli. Ja tas neatbild, skaties
   [kā sasniegt retranslatoru](/support/reach-repeater/).
3. Atver tā iestatījumus vai komandrindu, lai rakstītu komandas.

Android un iOS lietotnē tev starp pieprasījumiem jāgaida, ja vien tu neatbloķē
attālināto pārvaldību ar pirkumu lietotnē. Windows un macOS lietotnēs tā jau ir
atbloķēta. Skaties [MeshCore lietotnes](/apps/#cost).

## Ko tu vari mainīt {#settings}

Pa radio tu lieto tās pašas komandas kā pa USB. Šīs tev vajadzēs visbiežāk:

| Kas | Komanda |
| --- | --- |
| Nosaukums | `set name <name>` |
| Atrašanās vieta | `set lat <degrees>` un `set lon <degrees>` |
| Pulkstenis pēc tava tālruņa laika | `clock sync` |
| Stundas starp flood advert ziņām | `set flood.advert.interval <hours>` |
| Paziņot par to tūlīt | `advert` |
| Restartēt | `reboot` |

**Lieto sava apgabala vērtības.** Tavā apgabalā dažas noklusējuma vērtības var
būt mainītas, piemēram, stundas starp advert ziņām. Lapā
[Ieteicamie iestatījumi](/guides/settings/) tās ir uzskaitītas pa apgabaliem, kopā
ar komandām, ko kopēt. Tās sadaļa
[samazini datplūsmu](/guides/settings/#traffic) attiecas uz visiem apgabaliem.

**Laiku pa laikam iestati pulksteni.** Bez pulksteņa moduļa retranslators zaudē
laiku pēc katra strāvas pārrāvuma. Ar `clock sync` tu to iestati pēc sava
tālruņa.

**Atjaunini to bezvadu režīmā.** Ar `start ota` tu sāc programmaparatūras
atjaunināšanu platēs, kas to atbalsta. Soļi ir aprakstīti
[retranslatora ceļvedī](/repeater-guide/#update).

## Kam vajag USB {#usb}

Dažas komandas darbojas tikai pa USB, piemēram, `set freq` un rūpnīcas
atiestatīšana `erase`. Ja tu maini priekšiestatījumu pa radio, tu vari arī
zaudēt savienojumu: retranslators vairs nedzird tavu companion ierīci. Maini
priekšiestatījumu pa USB.

Visas komandas kopā ar to, ko tās dara, un to sākotnējo vērtību atradīsi lapā
[CLI komandas](/guides/cli/).
