---
title: Taldean mezuak bidali errepikagailurik gabe
lead: Mendi-ibilaldi batean, itsasontzi batean edo jaialdi baten zelaian, baliteke errepikagailurik ez iristea zuregana. Zure nodoek, hala ere, elkar entzuten dute irismen zuzenean, eta zuk zeuk eramandako errepikagailu batek urrunago eramaten zaitu.
description: 'Erabili MeshCore taldean, errepikagailurik iristen ez den lekuan: bidali mezuak irismen zuzenean, eraman zure errepikagailua edo erabili Repeat Mode 869.495 MHz-ean. Firmware 1.19.0 bertsioarekin egiaztatua.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-13'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Orri honek MeshCore firmwarearen 1.19.0 bertsioa hartzen du oinarri.

## Irismen zuzenean {#direct}

Companion-ek (mezuak bidaltzeko erabiltzen dituzun nodoak) errepikagailurik gabe entzuten dute
elkar, irismen zuzenean daudenean. Ez duzu beste ezer behar.

- Jarri denak preset berean.
- Mezu zuzenetarako, bakoitzak bestea izan behar du kontaktu gisa. Bidali
  iragarki bat. Irismenean, zero jauziko iragarki bat nahikoa da.
- Talde osorako, erabili gako partekatua duen kanal pribatu bat, edo traola-kanal
  bat.

Hormek, mendiek eta jendearen gorputzek irismena murrizten dute.

## Eraman errepikagailu bat {#repeater}

Errepikagailua mezuak aurrera pasatzen dituen nodoa da. Zuk zeuk eramandakoa da
urrunago iristeko modurik onena. Flasheatu plaka bat errepikagailu gisa
[flasherrean](/firmware/flasher/). Gero, eman zure preseta, izen bat eta
administratzaile-pasahitz berri bat. [Errepikagailuaren gidak](/repeater-guide/#config)
urratsak azaltzen ditu.

Jarri ahalik eta gorago: kanpin-dendako makila batean, masta batean edo muino batean.
Power bank batek edo bateria batek elikatzen du.

Zure nodoek ohiko ezarpenak gordetzen dituzte. Mesh sarera itzultzen zara, haren
errepikagailuetako bat gertu dagoen unean bertan.

- **Eskualdea.** Errepikagailu berri batek eskualderik gabe pasatzen ditu mezuak.
  Norbaiten aplikazioak eskualde batekin bidaltzen du, eskualde lehenetsi gisa edo
  kanalean? Gehitu eskualde hori errepikagailuari, edo ezabatu aplikazioan.
- **Aire-denbora.** Idatzi `set dutycycle 10`. Errepikagailua %50ean hasten
  da, eta Europan banda honetako muga %10 da.

Mugitzen den errepikagailu batek zure nodoek ikasitako ibilbideak hausten ditu.
Berrezarri kontaktu baterako bidea aplikazioan, edo erabili kanal bat.

[Room server](/guides/room-server/) batek azken 32 mezuak gordetzen ditu irismenetik
kanpo egon zirenentzat. Berez ez du errepikatzen.

## Repeat Mode {#repeat-mode}

Repeat Mode aktibatuta, companion batek ere mezuak aurrera pasatzen ditu. Firmwarearen
1.13 bertsiotik dago, eta 3 maiztasunetan bakarrik dabil: 433.000, 869.495 eta
918.000 MHz. Europan 869.495 MHz bakarrik da egokia. 433.000 lizentziarik gabeko
bandaren apur bat azpitik dago, eta 918k oso muga zorrotza du Europako leku askotan.

Erabili azken aukera gisa, dituen mugengatik:

- **Mesh saretik ateratzen zara.** Europako preset batek ere ez du 869.495 MHz
  erabiltzen. Taldeko guztiek 4 irrati-balio berberak jartzen dituzte, eta gero
  lehengoak berriro.
- **Erabili 62.5 edo 125 kHz-eko banda-zabalera.** 250 kHz-ek bandaren ertza
  gainditzen du. Banda 869.4tik 869.65 MHz-era doa.
- **Gutxienez nodo batek Repeat Mode aktibatuta du.**
- **Mantendu talde txikia.** Firmwareak ez du mugatzen mezu bat zein urrutiraino
  pasatzen den.
- **Bidali gutxi.** Lege-muga denboraren %10 da, eta companion batek ez zaitu
  geldiarazten %50era iritsi arte.

## Probatu etxean {#test}

Prestatu dena irten aurretik. Aldendu besteengandik oinez eta begiratu non gelditzen
diren mezuak. Kargatu nodo guztiak eta eraman ordezko bateria bat.

## Larrialdiak {#emergencies}

Ez fidatu MeshCore-z laguntza eskatzeko: baliteke inor ez egotea irismenean, eta
inork ez du entzuten egon beharrik. Mendian, eraman kokapen-baliza pertsonal bat (PLB).
Itsasoan, eraman PLB bat eta VHF irrati bat.
