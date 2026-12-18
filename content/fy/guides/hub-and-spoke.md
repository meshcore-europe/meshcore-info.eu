---
title: 'Hub and spoke: in rêchbonke foar de mesh?'
lead: In pear hege repeaters as rêchbonke, mei lytse sellen fan companions der omhinne. Hjir lêst do wat dat oplosse soe, wêrom't MeshCore it hjoed net kin en wat dy no it measte al opsmyt.
description: 'Hub and spoke foar MeshCore: in rêchbonke op in eigen frekwinsje of op 2.4 GHz, mei pleatslike sellen. Wat it oplosse soe, wat it yn firmware 1.19.0 tsjinhâldt en wat hjoed wurket.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

It idee komt op sa gau't in pleatslike mesh fol rekket. MeshCore kin it
hjoed net. Mei regio's, minder repeaters en mear companions krijst do it
measte fan wat it belooft, mei de firmware dy't do al brûkst. Dizze side
giet út fan MeshCore firmware 1.19.0.

## It idee {#idea}

Hub and spoke dielt de mesh yn twa lagen, lykas Wi-Fi-tagongspunten yn in
kantoar:

- **De rêchbonke.** In pear repeaters op hege plakken bringe ferkear
  tusken gebieten oer. Dat dogge se op in eigen frekwinsje of op 2.4 GHz.
- **De sellen.** Om elk plak fan de rêchbonke hinne leit in sel fan sa'n
  10 km mei 1 oant 3 repeaters. Buorsellen brûke oare frekwinsjes. Sa nimme
  se inoar gjin stjoertiid ôf.

In repeater stjoert berjochten troch foar elkenien. In companion is de node
dêr't do mei berjochten stjoerst, keppele oan dyn telefoan. Yn in sel
prate companions fia harren eigen repeaters. Allinnich ferkear foar fierder
fuort giet oer de rêchbonke.

## Wêrom it oansprekt {#why}

Alle nodes dy't inoar hearre, diele ien kanaal. Mar ien fan harren kin
tagelyk stjoere. Elke repeater stjoert op syn heechst 360 sekonden yn it
oere: de 10% [duty cycle](/repeater-guide/#duty-cycle). Op in SF7-preset
lykas Netherlands duorret in koart kanaalberjocht sa'n 0.23 sekonden. Ien
repeater stjoert dêrmei sa'n 1500 fan sokke berjochten troch yn it oere.

Elke flood kostet ien útstjoering foar elke repeater dy't him heart. Binne
der 5 repeaters dy't inoar berikke, dan giet ien berjocht 6 kear de loft yn.
Stel dy in stêd foar dêr't 10.000 minsken elk ien berjocht stjoere. By 1500
yn it oere is dat mear as 6 oeren stjoeren foar elke repeater.

Hub and spoke pakt beide getallen oan. Elke sel krijt in eigen kanaal. In
berjocht bliuwt yn syn sel, útsein as it foar fierder fuort bedoeld is.

## Wêrom't MeshCore it hjoed net kin {#why-not}

**In node hat ien radio op ien frekwinsje.** In repeater harket en stjoert
op de frekwinsje dy't do ynstelst. Wolst ferkear trochjaan tusken in sel en
in rêchbonke op in oare frekwinsje, dan hast 2 boards nedich mei in bridge
dertusken. Dat hat MeshCore: oer in seriële kabel of oer ESP-NOW, de
Wi-Fi-ferbining fan Espressif tusken ESP32-boards (`get bridge.type`).

**In bridge jout alles troch.** De bridge stjoert troch wat syn repeater
útstjoert. De oare kant floodet it op 'e nij. Sûnder
[regio's](/guides/settings/#traffic) berikt elke flood út elke sel alle oare
sellen, en dan besparret de rêchbonke neat. Hjir dogge de regio's it wurk,
de aparte frekwinsje net.

**Companions wikselje net fan sel.** In companion brûkt de iene frekwinsje
dy't do yn 'e app ynstelst. MeshCore kin in companion net yn in sel sette.
It kin him ek net nei de folgjende sel ferpleatse as do ûnderweis bist.
Foar beide is nije firmware op elke companion nedich, en in app dy't
meidocht.

**De band hat plak foar 4 kanalen.** De Europeeske presets fan MeshCore
lizze tusken 869.40 en 869.65 MHz, 250 kHz breed. Dêr passe 4 kanalen fan
62.5 kHz yn. Elke node op elk kanaal hâldt him oan de 10% duty cycle. Twa
radio's yn ien kast, op buorkanalen, meitsje inoar ek dôf: wylst de iene
stjoert, heart de oare amper wat.

**2.4 GHz draacht minder fier.** Yn de 2.4 GHz-band mei in node op syn
heechst 100 mW e.i.r.p. útstrielje, antennewinst ynbegrepen. Op 869 MHz
mei in repeater 500 mW e.r.p. útstrielje, op in frekwinsje dy't fierder
draacht. Oer 10 km hat in 2.4 GHz-ferbining frij sicht nedich en oan beide
einen in skûtel. Dat is in fêste ferbining tusken 2 masten, gjin netwurk
dat himsels oanpast.

**Gjinien hat de lieding oer de mesh.** Elkenien kin in repeater delsette,
op elk dak, mei elke ynstelling. In rêchbonke wurket allinnich as de
eigners fan de hege plakken ôfspraken meitsje oer frekwinsjes, regio's en
wa't mei wa ferbynt. Dêr is in pleatslike groep foar nedich, gjin funksje
yn de firmware.

## Wat hjoed wurket {#today}

Mei dizze stappen krijst do mei firmware 1.19.0 it measte fan wat hub and
spoke belooft:

- **Minder repeaters, mear companions.** Berikt de mesh dy al, dan foeget
  in companion by in souderrút gjin ferkear ta. In repeater op dat plak
  foeget by elke flood in útstjoering ta. Sjoch
  [hast der ien nedich?](/repeater-guide/#need)
- **Regio's as sellen.** Set elke repeater allinnich yn de regio's dy't er
  betsjinnet. In berjocht foar `nl-ov-zwo` bliuwt dan by de repeaters yn
  dy groep. Dat is de sel, sûnder eigen frekwinsje.
- **Hoplimiten.** Mei `set flood.max.unscoped 1` en `set flood.max.advert 3`
  hâldst do ferkear sûnder regio tichtby hûs. De
  [oanrikkemandearre ynstellingen](/guides/settings/#traffic) jouwe se per
  gebiet.
- **Hege plakken, yn oerlis.** Plan tegearre mei dyn
  [pleatslike groep](/community/) de pear repeaters dy't gebieten ferbine:
  wêr't se steane, hokker regio's se hawwe en hoefolle fermogen se útstjoere.
- **Hâld floods bûten.** Yn [Meitsje de mesh wjerberstber](/guides/resilient/)
  lêst do hoe'tst in flood werkenst en hokker ynstelling him stoppet.

## Boarnen {#sources}

- Kommando-referinsje fan MeshCore 1.19.0:
  [bridge, regio's en hoplimiten](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 oant 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  Annex 1, band h1.7. Sjoch de [wetlike grinzen](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  klausule 4.3.2.2: op syn heechst 20 dBm (100 mW) e.i.r.p. Kontrolearre op 15 desimber 2026.
