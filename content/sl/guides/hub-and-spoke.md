---
title: 'Zvezdasta topologija: hrbtenica za mrežo?'
lead: Nekaj visoko postavljenih repetitorjev kot hrbtenica, okoli njih pa majhne celice companionov. Tukaj je, kaj bi to rešilo, zakaj MeshCore tega danes ne zmore in kaj te že zdaj pripelje večino poti do cilja.
description: 'Zvezdasta topologija za MeshCore: hrbtenica na lastni frekvenci ali na 2.4 GHz, z lokalnimi celicami. Kaj bi rešila, kaj jo v vdelani programski opremi 1.19.0 ovira in kaj deluje danes.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-19'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Zamisel se pojavi vsakič, ko se lokalna mreža zapolni. MeshCore tega danes ne zmore. Z regijami, manj repetitorji in več companioni dobiš večino tega, kar zamisel obljublja, in to z vdelano programsko opremo, ki jo že uporabljaš. Stran velja za vdelano programsko opremo MeshCore 1.19.0.

## Zamisel {#idea}

Hub and spoke razdeli mrežo na dve plasti, podobno kot dostopne točke Wi-Fi v pisarni:

- **Hrbtenica.** Nekaj repetitorjev na visokih lokacijah prenaša promet med
  območji, na svoji frekvenci ali na 2.4 GHz.
- **Celice.** Okoli vsake lokacije hrbtenice je celica velikosti približno 10 km z 1 do
  3 repetitorji. Sosednje celice uporabljajo različne frekvence, zato si med seboj
  ne jemljejo časa oddajanja.

Repetitor posreduje sporočila naprej za vse. Companion je vozlišče, s katerega
pošiljaš sporočila, seznanjeno s tvojim telefonom. V celici se companioni
pogovarjajo prek svojih repetitorjev, po hrbtenici pa gre samo promet za bolj
oddaljene cilje.

## Zakaj je privlačna {#why}

Vsa vozlišča, ki se med seboj slišijo, si delijo en kanal. Naenkrat lahko oddaja samo eno od njih. Vsak repetitor odda največ 360 sekund na uro: to je 10-odstotni [obratovalni cikel](/repeater-guide/#duty-cycle). Na prednastavitvi SF7, kot je Netherlands, oddaja kratkega sporočila v kanalu traja približno 0,23 sekunde, zato en repetitor na uro posreduje približno 1.500 takih sporočil.

Vsako poplavljanje stane eno oddajo za vsak repetitor, ki ga sliši. Če je 5
repetitorjev med seboj v dosegu, gre eno sporočilo v eter 6-krat. Predstavljaj
si mesto, kjer vsak od 10.000 ljudi pošlje po eno sporočilo. Pri 1.500 sporočilih
na uro to pomeni več kot 6 ur oddajanja za vsak repetitor.

Postavitev hub and spoke se loti obeh števil. Vsaka celica dobi svoj kanal, sporočilo pa
ostane v svoji celici, razen če je namenjeno nekam dlje.

## Zakaj MeshCore tega danes ne zmore {#why-not}

**Vozlišče ima en radio na eni frekvenci.** Repetitor posluša in oddaja na
frekvenci, ki jo nastaviš. Za prenos prometa med celico in hrbtenico na drugi
frekvenci potrebuješ 2 plošči, povezani z mostom. MeshCore to omogoča: prek
serijskega kabla ali prek ESP-NOW, Espressifove povezave Wi-Fi med ploščami
ESP32 (`get bridge.type`).

**Most posreduje vse naprej.** Most pošlje na drugo stran vse, kar pošlje
njegov repetitor. Druga stran to znova poplavi. Brez
[regij](/guides/settings/#traffic) vsako poplavljanje iz vsake celice doseže
vsako drugo celico, hrbtenica pa ne prihrani ničesar. Delo tu opravijo regije,
ne ločena frekvenca.

**Companioni ne menjajo celic.** Companion uporablja eno frekvenco, ki jo
nastaviš v aplikaciji. MeshCore ne more companiona dodeliti celici ali ga
premakniti v naslednjo celico, ko potuješ. Oboje bi zahtevalo novo vdelano
programsko opremo na vsakem companionu in aplikacijo, ki pri tem sodeluje.

**V pasu je prostora za 4 kanale.** Evropske prednastavitve MeshCore ležijo med
869.40 in 869.65 MHz, pas je širok 250 kHz. Vanj gredo 4 kanali po 62.5 kHz.
Vsako vozlišče na vsakem kanalu upošteva obratovalni cikel 10 %. Dva radia v
eni škatli na sosednjih kanalih se poleg tega med seboj oglušita: ko eden oddaja,
drugi le malo sliši.

**2.4 GHz seže manj daleč.** V pasu 2.4 GHz sme vozlišče sevati največ
100 mW e.i.r.p., vključno z dobitkom antene. Na 869 MHz sme repetitor sevati
500 mW e.r.p., in to na frekvenci, ki seže dlje. Na razdalji 10 km povezava na
2.4 GHz potrebuje neposredno vidljivost in parabolično anteno na obeh koncih. To je
fiksna povezava med 2 stolpoma, ne mreža, ki se sama spreminja.

**Mreže nihče ne upravlja.** Repetitor lahko postavi kdorkoli, na katerokoli
streho, s katerokoli nastavitvijo. Hrbtenica deluje samo, če se lastniki
visokih lokacij dogovorijo o frekvencah, regijah in o tem, kdo se poveže s kom.
Za to potrebuješ lokalno skupino, ne funkcije vdelane programske opreme.

## Kaj deluje danes {#today}

S temi koraki z vdelano programsko opremo 1.19.0 dobiš večino tega, kar obljublja hub and spoke:

- **Manj repetitorjev, več companionov.** Kjer te mreža že doseže, companion
  ob podstrešnem oknu ne doda prometa. Repetitor na istem mestu vsakemu
  poplavljanju doda eno oddajo. Glej [ali ga potrebuješ?](/repeater-guide/#need)
- **Regije kot celice.** Vsak repetitor uvrsti samo v regije, ki jih pokriva.
  Sporočilo za `nl-ov-zwo` potem ostane pri repetitorjih v tej skupini.
  To je celica, le brez lastne frekvence.
- **Omejitve skokov.** `set flood.max.unscoped 1` in `set flood.max.advert 3`
  zadržita promet brez regije v bližini doma.
  [Priporočene nastavitve](/guides/settings/#traffic) jih navajajo po območjih.
- **Visoke točke, po dogovoru.** Nekaj repetitorjev, ki povezujejo območja,
  načrtuj s svojo [lokalno skupino](/community/): kje stojijo, katere regije
  imajo, s kolikšno močjo oddajajo.
- **Ne spusti poplavljanja v mrežo.** [Naredi mrežo odporno](/guides/resilient/) pokaže,
  kako prepoznaš poplavljanje in katera nastavitev ga ustavi.

## Viri {#sources}

- Referenčni opis ukazov za MeshCore 1.19.0:
  [most, regije in omejitve skokov](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 do 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  priloga 1, pas h1.7. Glej [zakonske omejitve](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  točka 4.3.2.2: največ 20 dBm (100 mW) e.i.r.p. Preverjeno 15. decembra 2026.
