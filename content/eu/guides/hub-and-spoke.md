---
title: 'Hub and spoke: mesh sarearentzako bizkarrezur bat?'
lead: Errepikagailu altu batzuk bizkarrezur gisa, eta companion gelaxka txikiak haien inguruan. Hona hemen horrek zer konponduko lukeen, zergatik ezin duen MeshCore-k gaur egun egin, eta zerk eramaten zaituen orain bidearen zatirik handienera.
description: 'Hub and spoke MeshCore-rako: backbone bat bere maiztasunean edo 2.4 GHz-en, zelula lokalekin. Zer konponduko lukeen, zerk geldiarazten duen firmware 1.19.0-n eta zerk funtzionatzen duen gaur.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-20'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', '']
---

Tokiko mesh sare bat betetzen den bakoitzean, ideia hau ateratzen da. Gaur egun, MeshCore-k ezin du hori egin. Eskualdeekin, errepikagailu gutxiagorekin eta companion gehiagorekin, ideia horrek agintzen duenaren gehiena lortzen duzu, dagoeneko erabiltzen duzun firmwarearekin. Orri hau MeshCore firmwarearen 1.19.0 bertsioan oinarritzen da.

## Ideia {#idea}

Hub and spoke ereduak mesh sarea bi geruzatan banatzen du, bulego bateko Wi-Fi sarbide-puntuak bezala:

- **Bizkarrezurra.** Leku altuetako errepikagailu gutxi batzuek trafikoa
  eremu batetik bestera eramaten dute, beren maiztasunean edo 2.4 GHz-ean.
- **Gelaxkak.** Bizkarrezurreko leku bakoitzaren inguruan, 10 km inguruko
  gelaxka bat dago, 1 eta 3 errepikagailu artekoa. Ondoko gelaxkek maiztasun
  desberdinak erabiltzen dituzte. Horrela, ez diote elkarri emisio-denborarik kentzen.

Errepikagailu batek mezuak denontzat birbidaltzen ditu. Companion bat mezuak bidaltzeko erabiltzen duzun nodoa da, zure telefonoarekin parekatuta. Gelaxka batean, companionek beren errepikagailuen bidez hitz egiten dute, eta urrunagorako trafikoa baino ez da bizkarrezurretik joaten.

## Zergatik da erakargarria {#why}

Elkar entzuten duten nodo guztiek kanal bera partekatzen dute. Horietako batek bakarrik bidal dezake aldi berean. Errepikagailu bakoitzak orduko gehienez 360 segundoz bidaltzen du: %10eko [duty cycle-a](/repeater-guide/#duty-cycle). Netherlands bezalako SF7 preset batean, kanal-mezu labur batek 0,23 segundo inguru behar ditu, beraz errepikagailu batek 1.500 mezu inguru birbidaltzen ditu orduko.

Flood bakoitzak transmisio bat kostatzen du, hura entzuten duen errepikagailu bakoitzeko. Elkarren irismenean 5 errepikagailu badaude, mezu bakar bat 6 aldiz igortzen da. Pentsa herri batean 10.000 pertsonak mezu bana bidaltzen dutela. Orduko 1.500 mezu bidalita, 6 ordu baino gehiagoko igorpena da hori errepikagailu bakoitzarentzat.

Hub and spoke ereduak bi zenbakiei egiten die eraso. Gelaxka bakoitzak bere kanala du, eta mezu bat bere gelaxkan geratzen da, urrunago iristeko ez bada.

## Zergatik ezin duen MeshCore-k hori egin gaur egun {#why-not}

**Nodo batek irrati bat du, maiztasun bakarrean.** Errepikagailu batek zuk ezarritako
maiztasunean entzuten eta bidaltzen du. Gelaxka baten eta beste maiztasun bateko
bizkarrezurraren artean trafikoa igarotzeko, 2 plaka behar dituzu, zubi batez lotuta.
MeshCore-k badu hori: serie-kable baten bidez edo ESP-NOW bidez, hau da, Espressif-ek
ESP32 plaken artean duen Wi-Fi lotura (`get bridge.type`).

**Zubi batek dena birbidaltzen du.** Zubiak beste aldera igortzen du bere
errepikagailuak bidaltzen duena. Beste aldeak berriro flood egiten du. [Eskualderik](/guides/settings/#traffic)
gabe, gelaxka bakoitzeko flood guztiak beste gelaxka guztietara iristen dira,
eta bizkarrezurrak ez du ezer aurrezten. Hemen eskualdeek egiten dute lana,
ez maiztasun bereiziak.

**Companionek ez dute gelaxkaz aldatzen.** Companion batek aplikazioan ezartzen duzun
maiztasun bakarra erabiltzen du. MeshCore-k ez du companion bat gelaxka batean jartzeko
modurik, ezta bidaiatzen duzunean hurrengo gelaxkara eramateko ere. Bi kasuek firmware
berria beharko lukete companion bakoitzean, baita parte hartzen duen aplikazio bat ere.

**Bandan 4 kanal sartzen dira.** MeshCore-ren Europako preset-ak
869.40 eta 869.65 MHz arteko 250 kHz-eko tartean daude. Tarte horretan 62.5 kHz-eko 4 kanal sartzen dira.
Kanal bakoitzeko nodo bakoitzak %10eko duty cycle-a betetzen du. Kaxa berean dauden bi irratik,
ondoko kanaletan, elkar gortzen dute ere: batek bidaltzen duen bitartean,
besteak gutxi entzuten du.

**2.4 GHz-a ez da hain urrun iristen.** 2.4 GHz-eko bandan, nodo batek gehienez
100 mW e.i.r.p. igor dezake, antenaren irabazia barne. 869 MHz-ean, errepikagailu batek
500 mW e.r.p. igor dezake, urrunago iristen den maiztasun batean. 10 km-tik gora,
2.4 GHz-eko lotura batek ikuspen-lerro garbia eta antena parabolikoa behar ditu bi muturretan:
2 masten arteko lotura finkoa da, ez bere kabuz aldatzen den sare bat.

**Inork ez du mesh sarea kudeatzen.** Edonork jar dezake errepikagailu bat, edozein teilatutan,
edozein ezarpenekin. Bizkarrezur batek leku altuetako jabeak maiztasunetan, eskualdeetan eta
nor norekin lotzen den ados jartzen badira bakarrik funtzionatzen du. Horretarako tokiko talde bat behar da,
ez firmwarearen funtzio bat.

## Gaur egun funtzionatzen duena {#today}

1.19.0 firmwarearekin, urrats hauek hub and spoke ereduak agintzen duenaren
zatirik handiena ematen dizute:

- **Errepikagailu gutxiago, companion gehiago.** Mesh sarea dagoeneko zuregana iristen den lekuan,
  ganbarako leiho batean jarritako companion batek ez du trafikorik gehitzen. Han jarritako errepikagailu batek
  transmisio bat gehitzen dio flood bakoitzari. Ikusi [behar al duzu bat?](/repeater-guide/#need)
- **Eskualdeak gelaxka gisa.** Jarri errepikagailu bakoitza zerbitzatzen dituen eskualdeetan soilik.
  Orduan, `nl-ov-zwo`-rako mezu bat talde horretako errepikagailuen artean geratzen da.
  Hori da gelaxka, maiztasun propiorik gabe.
- **Jauzi-mugak.** `set flood.max.unscoped 1` eta `set flood.max.advert 3` aginduekin,
  eskualderik gabeko trafikoa etxetik gertu geratzen da. [Gomendatutako
  ezarpenek](/guides/settings/#traffic) eremuka zerrendatzen dituzte.
- **Leku garaiak, adostuta.** Planifikatu eremuak elkarrekin lotzen dituzten errepikagailu apurrak
  zure [tokiko taldearekin](/community/): non dauden, zein eskualde dituzten
  eta zenbat potentziarekin igortzen duten.
- **Utzi flood-ak kanpoan.** [Egin mesh sarea erresilientea](/guides/resilient/) orriak
  erakusten du nola hauteman flood bat eta zein ezarpenek geldiarazten duen.

## Iturriak {#sources}

- MeshCore 1.19.0 command reference:
  [bridge, regions and hop limits](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 to 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  Annex 1, band h1.7. See the [legal limits](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  clause 4.3.2.2: at most 20 dBm (100 mW) e.i.r.p. Checked on 15 December 2026.
