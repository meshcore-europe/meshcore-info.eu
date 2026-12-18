---
title: 'Hub and spoke: selgroog võrgule?'
lead: Mõni kõrgel asuv repiiter on selgroog ja nende ümber on väikesed companion-sõlmede rakud. Siit loed, mida see lahendaks, miks MeshCore seda täna ei suuda ja mis viib sind juba praegu suurema osa teest.
description: 'Hub and spoke MeshCore jaoks: selgroog omal sagedusel või 2.4 GHz peal, ümber kohalikud rakud. Mida see lahendaks, mis takistab seda püsivaras 1.19.0 ja mis töötab juba täna.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

See mõte kerkib esile iga kord, kui kohalik võrk täis saab. MeshCore seda praegu ei võimalda. Piirkonnad, vähem repiitreid ja rohkem companion-sõlmi annavad sulle suurema osa lubatust. Selleks piisab püsivarast, mis sul juba töötab. See leht põhineb MeshCore püsivaral 1.19.0.

## Mõte {#idea}

Hub and spoke jagab võrgu kahte kihti, nagu Wi-Fi pääsupunktid kontoris:

- **Selgroog.** Mõni kõrgel asuv repiiter edastab liiklust piirkondade
  vahel. Selleks kasutab ta oma sagedust või 2.4 GHz ala.
- **Rakud.** Iga selgroopunkti ümber on umbes 10 km suurune rakk, kus on 1 kuni
  3 repiitrit. Naaberrakud kasutavad eri sagedusi. Nii ei võta nad
  üksteiselt eetriaega.

Repiiter edastab sõnumeid kõigi jaoks. Companion on sinu telefoniga seotud
sõlm, millelt sa sõnumeid saadad. Rakus suhtlevad companion-sõlmed oma
repiitrite kaudu. Selgroogu mööda liigub ainult kaugemale minev liiklus.

## Miks see ahvatleb {#why}

Kõik sõlmed, mis üksteist kuulevad, jagavad ühte kanalit. Korraga saab
neist saata ainult üks. Iga repiiter tohib saata kõige rohkem 360 sekundit
tunnis: see on 10% [töötsükkel](/repeater-guide/#duty-cycle). SF7
eelseadistusel, näiteks Netherlands, võtab lühike kanalisõnum umbes
0,23 sekundit. Nii edastab üks repiiter neid umbes 1500 tunnis.

Iga üleujutus nõuab ühte edastust igalt repiitrilt, mis seda kuuleb. Kui 5
repiitrit on üksteise levialas, läheb üks sõnum eetrisse 6 korda. Kujuta ette
linna, kus 10 000 inimest saadavad igaüks ühe sõnumi. Kui repiiter edastab
1500 sõnumit tunnis, on see iga repiitri jaoks üle 6 tunni saatmist.

Hub and spoke vähendab mõlemat arvu. Iga rakk saab oma kanali. Sõnum jääb oma
rakku, kui see pole mõeldud kaugemale.

## Miks MeshCore seda praegu ei võimalda {#why-not}

**Sõlmel on üks raadio ühel sagedusel.** Repiiter kuulab ja saadab sagedusel,
mille sina määrad. Et liiklust raku ja teisel sagedusel oleva selgroo vahel
edastada, vajad 2 plaati, mida ühendab sild. MeshCore'is on see olemas:
jadakaabli või ESP-NOW kaudu. ESP-NOW on Espressifi Wi-Fi ühendus ESP32
plaatide vahel (`get bridge.type`).

**Sild edastab kõik.** Sild saadab teisele poole kõik, mida tema repiiter
saadab. Teine pool levitab selle uuesti üleujutusena. Ilma
[piirkondadeta](/guides/settings/#traffic) jõuab iga raku iga üleujutus
igasse teise rakku ja selgroog ei säästa midagi. Siin teevad töö ära
piirkonnad. Eraldi sagedus seda ei tee.

**Companion-sõlmed ei vaheta rakku.** Companion kasutab ühte sagedust, mille
sa äpis määrad. MeshCore ei oska panna companion-sõlme rakku ega
viia seda reisil järgmisse rakku. Mõlemaks oleks vaja uut püsivara igal
companion-sõlmel ja äppi, mis selles kaasa lööb.

**Sagedusalas on ruumi 4 kanalile.** MeshCore'i Euroopa eelseadistused
asuvad vahemikus 869.40 kuni 869.65 MHz, mille laius on 250 kHz. Sinna mahub
4 kanalit laiusega 62.5 kHz. Iga sõlm peab igal kanalil kinni pidama 10%
töötsüklist. Kui kaks raadiot on ühes karbis naaberkanalitel, teevad nad ka
teineteise kurdiks: kui üks saadab, kuuleb teine vähe.

**2.4 GHz levib vähem kaugele.** 2.4 GHz alas võib sõlm kiirata kõige rohkem
100 mW e.i.r.p., antenni võimendus kaasa arvatud. 869 MHz sagedusel võib
repiiter kiirata 500 mW e.r.p. ja see sagedus levib kaugemale. Üle 10 km vajab
2.4 GHz ühendus selget otsenähtavust ja paraboolantenni mõlemas otsas. See on
püsiühendus 2 masti vahel. Iseenesest muutuvat võrgustikku sellest ei saa.

**Keegi ei juhi võrku.** Igaüks võib üles panna repiitri, ükskõik millisele
katusele ja ükskõik milliste seadetega. Selgroog töötab ainult siis, kui
kõrgete kohtade omanikud lepivad kokku sagedustes, piirkondades ja selles,
kes kellega ühendub. Selleks on vaja kohalikku gruppi. Püsivara funktsioon
seda ei lahenda.

## Mis töötab juba praegu {#today}

Need sammud annavad sulle püsivaraga 1.19.0 suurema osa sellest, mida hub and
spoke lubab:

- **Vähem repiitreid, rohkem companion-sõlmi.** Kui võrk sinuni juba ulatub,
  ei lisa companion pööninguaknal liiklust. Repiiter samas kohas lisab igale
  üleujutusele ühe edastuse. Vaata [kas sul on seda vaja?](/repeater-guide/#need)
- **Piirkonnad kui rakud.** Pane iga repiiter ainult nendesse piirkondadesse,
  mida ta teenindab. Sõnum piirkonnale `nl-ov-zwo` jääb siis selle grupi
  repiitrite juurde. See ongi rakk, ainult ilma oma sageduseta.
- **Hüpete piirangud.** `set flood.max.unscoped 1` ja `set flood.max.advert 3`
  hoiavad piirkonnata liikluse kodu lähedal. Need on piirkonniti kirjas
  [soovitatud seadete](/guides/settings/#traffic) lehel.
- **Kõrged kohad, kokkuleppel.** Planeeri koos oma [kohaliku grupiga](/community/)
  need vähesed repiitrid, mis piirkondi ühendavad: kus need asuvad, milliseid
  piirkondi need hoiavad ja millise võimsusega saadavad.
- **Hoia üleujutused eemal.** Leht [Tee võrk vastupidavaks](/guides/resilient/)
  näitab, kuidas üleujutust märgata ja milline seade selle peatab.

## Allikad {#sources}

- MeshCore 1.19.0 käskude teatmik:
  [sild, piirkonnad ja hüpete piirangud](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 kuni 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  lisa 1, sagedusala h1.7. Vaata [seaduslikke piiranguid](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  punkt 4.3.2.2: kõige rohkem 20 dBm (100 mW) e.i.r.p. Kontrollitud 15. detsembril 2026.
