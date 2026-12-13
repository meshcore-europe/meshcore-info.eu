---
title: Seadista room server
lead: Room server on sinu piirkonna teadetetahvel. Inimesed, kes olid levist väljas, logivad hiljem sisse ja saavad kätte postitused, mis neil vahele jäid.
description: 'Seadista MeshCore room server: laadi püsivara, määra eelseadistus, nimi ja paroolid, paigalda see kohta, kuhu võrk ulatub, ja logi rakendusest sisse. Kontrollitud püsivaraga 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e6b089dc'
  seeded: '2026-12-13'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', 'd5a2ba81', 'a2cac539', 'd9f101ec', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '7e664843', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'ab1e7d03', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

See leht põhineb MeshCore püsivaral 1.19.0.

Kanalisõnum jõuab ainult nendeni, kes on sel hetkel levis. Room server
hoiab postitused alles. Kui sa sisse logid, saadab see sulle vahele jäänud
postitused, kuni 32 viimast. Kohalik grupp kasutab seda teadaannete ja
koosolekute märkmete jaoks.

## Mida enne teada {#limits}

- **Postitused on ainult mälus.** Taaskäivitus või voolukatkestus kustutab
  need. Hoia see stabiilse toite peal.
- **See ei edasta sõnumeid.** Selleks pane [repiiter](/repeater-guide/)
  eraldi plaadile.
- **Üks postitus mahutab kuni 151 baiti**, veidi vähem kui tekstisõnum.

## 1. Laadi püsivara {#flash}

Sobib iga plaat [seadmete lehel](/devices/), mille juures on märgitud room server.
Ava [püsivara laadija](/firmware/flasher/), vali oma plaat ja seejärel
**Room server**.

MeshCore püsivara töötab LoRa plaatidel, mitte Raspberry Pi arvutil.
Lähtekoodis on room serveri versioon ka Raspberry Pi Pico W jaoks. See on
väike mikrokontrolleriplaat.

## 2. Seadista see USB kaudu {#setup}

Hoia plaat USB-kaabli küljes. Ava [jadakonsool](/firmware/console/) Chrome'is
või Edge'is ja sisesta need käsud:

| Mida | Käsk |
| --- | --- |
| Sinu piirkonna eelseadistus | `set radio <freq>,<bw>,<sf>,<cr>` |
| Selle nimi | `set name <name>` |
| Administraatori parool | `password <new password>` |
| Liitumisparool | `set guest.password <password>` |
| Selle asukoht, soovi korral | `set lat <lat>` ja `set lon <lon>` |
| Taaskäivitus | `reboot` |

[Soovitatud seaded](/guides/settings/) loetleb eelseadistuse väärtused piirkondade kaupa.
Ilma õige eelseadistuseta room server võrku ei kuule.

**Muuda administraatori parool.** See on alguses `password` ja igaüks, kes sellega
sisse logib, saab administraatoriks. Alates versioonist 1.19 peab see liitumisparoolist
erinema.

**Vali liitumisparool.** Enamikul versioonidel on see alguses `hello`; `get
guest.password`
näitab sinu oma. Kõik, kes seda teavad, saavad lugeda ja postitada. Jaga seda
inimestega, keda tahad ruumi.

**Luba teistel lugeda ilma paroolita**, kui soovid: `set allow.read.only on`
laseb kõigil lugeda, aga mitte postitada. See on vaikimisi väljas, nii et vale
parool ei saa vastust.

## 3. Paigalda see {#place}

Pane see kohta, kus mõni võrgu repiiter seda kuuleb. Room server saadab
üleujutusega kuulutuse iga 47 tunni järel, et teised saaksid selle lisada.
Sisesta pärast paigaldamist üks kord `advert`, siis ei pea keegi nii kaua
ootama.

## 4. Logi rakendusest sisse {#login}

1. Leia room server oma kontaktide hulgast. See ilmub, kui selle kuulutus on
   sinuni jõudnud.
2. Ava see ja logi sisse liitumise parooliga.
3. Vahele jäänud postitused saabuvad ükshaaval. Postituse kirjutad nagu
   sõnumi vestlusesse.

Administraatori parooliga pääsed ligi ka selle seadetele. Siis haldad seda
raadio kaudu samade käskudega nagu USB kaudu. Mõni käsk töötab ainult USB
kaudu, näiteks `set freq` ja `erase`.

Käsuga `room.post <text>` postitad sõnumi room serveri enda nimel, näiteks
teadaande.

Kõik käsud koos selgituse ja algväärtusega leiad lehelt
[CLI käsud](/guides/cli/).
