---
title: Errepikagailu batera iritsi
lead: 'Errepikagailu batera mesh sarearen bidez iristen zara, zure companion-etik: hasi saioa haren pasahitzarekin eta irakurri haren egoera. Bluetooth bidez ezin zara errepikagailu batera konektatu.'
description: 'Konektatu MeshCore errepikagailu batera: hasi saioa mesh sarearen bidez aplikaziotik, gonbidatu edo administratzaile gisa, egiaztatu erantzuten duela eta jarraitu harainoko ibilbidea. Firmware 1.19.0 bertsioarekin egiaztatua.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-13'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Orri hau MeshCore firmware 1.19.0 bertsioan oinarritzen da. Menuen izenak apur bat
alda daitezke aplikazioaren bertsio batetik bestera.

Errepikagailu batek ez du Bluetooth-ik. Mesh sarearen bidez edo kable bidez irits zaitezke harengana:

- **Mesh sarearen bidez**, zure companion-eko aplikaziotik. Mesh sarea iristen den
  edozein lekutatik dabil.
- **USB bidez**, kable batekin, [serie-kontsolan](/firmware/console/).

## Hasi saioa mesh sarearen bidez {#login}

1. Bilatu errepikagailua zure kontaktuen artean. Haren iragarkia zuregana iritsi
   ondoren agertzen da. Errepikagailuek 47 orduan behin bidaltzen dute iragarki bat.
2. Ireki eta hasi saioa.
   - **Gonbidatu** gisa, gonbidatuen pasahitzarekin, edo pasahitzik gabe, ez badu pasahitzik.
     Haren egoera eta auzokideak irakurtzen dituzu.
   - **Irakurtzeko soilik den pasahitzarekin**, jabeak bat ezarri badu. Haren
     sentsoreak ere irakurtzen dituzu. Errepikagailuek 1.19 bertsiotik aurrera dute pasahitz hau.
   - **Administratzaile** gisa, administratzailearen pasahitzarekin. Haren ezarpenak
     ere aldatzen dituzu. Ikus [errepikagailu bat kudeatu](/support/manage-repeater/).
3. Barruan zaudenean, eskatu haren egoera: bateria, zenbat denbora daraman piztuta,
   eta zenbat pakete bidali eta entzun dituen.

Eskaera bakoitzak trafikoa sortzen du mesh sarean. Hasi saioa behar duzunean, ez tenporizadore baten arabera.

## Egiaztatu erantzuten duela {#ping}

Zure saio-hasierari emandako erantzuna da egiaztapena: errepikagailuak entzun zaitu, eta
zuk hura entzun duzu. Erantzunik ez badago, bietako bat ez da iritsi. Saiatu
berriro leku altuago batetik, edo egiaztatu ibilbidea, behean azaltzen den bezala.

**Aztertu ibilbidea.** Aplikaziotik trace bat bidal dezakezu kontaktu baterako ibilbidean zehar.
Bideko errepikagailu bakoitzak aurrekoa zein ondo entzun duen gehitzen du.
Horrela, zein jauzi den ahula ikusten duzu.

## Ez du erantzuten {#fails}

- **Pasahitza okerra da.** Errepikagailuak ez dio inolaz ere erantzuten pasahitz
  okerrari. Beraz, irismenetik kanpo dagoela dirudi.
- **Irismenetik kanpo dago.** Ikus
  [nodorik edo kontakturik ez](/support/no-nodes/#reach) irismenean dagoen
  errepikagailu bat nola aurkitu jakiteko.
- **Harainoko ibilbidea hautsi da.** Berrezarri errepikagailurako bidea aplikazioan.
  Horrela, hurrengo saio-hasiera flood bidez joango da.

Hurrengoa: [errepikagailu bat kudeatu](/support/manage-repeater/).
