---
title: MeshCore lietotnes
lead: Atrodi MeshCore lietotni savam tālrunim vai datoram. Oficiālā lietotne darbojas Android, iOS, Windows, macOS un Linux, kā arī pārlūkā.
description: Kura MeshCore lietotne darbojas tavā tālrunī vai datorā. Oficiālā lietotne Android, iOS, Windows, macOS, Linux un tīmeklim, cik tā maksā, un citas lietotnes, piemēram, KiekR. Pārbaudīts ar lietotnes versiju 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-13'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Šī lapa atbilst oficiālās MeshCore lietotnes versijai 1.52.0, kas pārbaudīta 2026. gada
2. decembrī, un MeshCore programmaparatūras versijai 1.19.0.

Lietotne sazinās ar tavu paša radio, *companion*: mezglu, no kura tu sūti ziņas.
Bez companion lietotnei nav, caur ko sūtīt. Izvēlies
[ierīču lapā](/devices/) plati, kurai norādīts companion.

## Oficiālā lietotne {#official}

Oficiālo MeshCore lietotni veido Liam Cottle. Visās platformās darbojas viena
un tā pati lietotne. Vietnē [meshcore.io](https://meshcore.io) ir saites uz visām versijām.

| Platforma | Kur to iegūt |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android) vai APK no [lejupielādes lapas](https://files.liamcottle.net/MeshCore/) |
| iPhone un iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 vai jaunāka |
| Windows, macOS, Linux | [Lejupielādes lapa](https://files.liamcottle.net/MeshCore/) |
| Pārlūks | [app.meshcore.nz](https://app.meshcore.nz) pārlūkā Chrome vai Edge, nekas nav jāinstalē |

Tālrunis ar tavu companion savienojas pa Bluetooth. Tīmekļa lietotne
savienojas pa USB kabeli. Ieraksti atbilstošo companion programmaparatūru:
[flasher](/firmware/flasher/) piedāvā vienu variantu Bluetooth un vienu USB savienojumam.
Sadaļa [Darba sākšana](/get-started/) ved tevi no jaunas plates līdz pirmajai ziņai.

## Cik tas maksā {#cost}

Lietotne ir bezmaksas, un ziņu sūtīšanai nekas nav jāpērk. Android un iOS
ierīcēs viens pirkums lietotnē noņem gaidīšanas laiku, kad tu pa radio pārvaldi
retranslatoru vai room server. Windows un macOS versijās tas ir atbloķēts
bez maksas.

Oficiālā lietotne nav atvērtā koda. Programmaparatūra gan ir atvērtā koda, ar MIT licenci.

## Citas lietotnes {#others}

Šīs lietotnes veido citi izstrādātāji. Katrai ir sava lapa ar lejupielādēm
un atbalstu. Visas tās sazinās ar MeshCore companion.

### Ziņu sūtīšanai {#messaging}

- [KiekR](https://kiekr.app/) ir tālruņa lietotne ziņu sūtīšanai. Tā arī
  kartē pārklājumu un var augšupielādēt dzirdēto analizatoriem. Tā ir beta
  versijā: Android versija ir Google Play, iPhone versija pieejama caur TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) ir atvērtā koda
  lietotne Android, iOS, Windows, macOS un Linux sistēmām. Tās tīmekļa versija
  darbojas tikai pa USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) ir natīva lietotne
  iPhone, iPad un Mac ierīcēm.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) ir darbvirsmas
  lietotne macOS, Linux un Windows sistēmām. Tā sazinās arī ar Meshtastic un
  Reticulum radio.
- [mc-webui](https://github.com/MarekWo/mc-webui) pievieno meshcore-cli
  tīmekļa saskarni, tāpēc ziņas vari sūtīt no pārlūka.

### Konkrētam uzdevumam {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) reģistrē katru paketi, ko dzird
  tavs companion, kopā ar tavu GPS pozīciju. Tu ej vai brauc nevēlamās
  datplūsmas avota virzienā.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  kartē pārklājumu Android ierīcē, kamēr tu ej vai brauc.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) ir bezsaistes
  lietotne meklēšanas un glābšanas komandām. Tajā ir ziņas, balss, attēli,
  kartes un kopīgotas atrašanās vietas.
- Ar [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) tu sūti un
  lasi ziņas komandrindā, pa Bluetooth, USB vai TCP.
- [Home Assistant integrācija](https://github.com/meshcore-dev/meshcore-ha)
  savieno tavu companion ar Home Assistant pa USB, Bluetooth vai TCP.

Sadaļā [Projekti](/projects/) atradīsi vairāk rīku, kas balstīti uz MeshCore.

## Kaut kas nedarbojas? {#help}

Lietotne neatrod tavu mezglu vai savienošana pārī neizdodas: skaties
[lietotne neatrod vai nenotur tavu mezglu](/support/bluetooth/).
