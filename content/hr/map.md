---
title: Karte pokrivenosti
layout: map
lead: Pogledaj dokle mreža seže, gdje su čvorovi i kako poruke putuju. Ove karte vode zajednice diljem Europe.
description: 'MeshCore karte uživo, karte pokrivenosti i analizatori paketa za Europu i po zemljama: pogledaj čvorove u svojoj blizini i dokle mesh doseže.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6063c41f'
  seeded: '2026-12-12'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['6063c41f']
  blocks: ['dd5f039e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Čvor se pojavljuje na ovim kartama kada ga vlasnik objavi ili kada ga čuje
*observer*: čvor koji ono što čuje prosljeđuje preko MQTT-a. Zato nijedna karta
nije potpuna. Analizatori prikazuju promet koji primaju njihovi observeri: pakete,
rute i aktivnost na kanalima. Izravne poruke ostaju šifrirane, pa nijedan analizator
ne prikazuje njihov sadržaj.

Čvor stoji na karti ondje gdje ga je vlasnik postavio, a to mjesto može biti pogrešno ili
zastarjelo. Flood poruka putuje kroz više putova odjednom. Ruta na karti put je
kopije koja je stigla prva, a ostali se putovi ne bilježe.

Čini li ti se neka ruta na karti malo vjerojatnom? Provjeri 2 njezina čvora funkcijom Line of Sight u aplikaciji MeshCore. [Vodič za repetitore](/repeater-guide/#check-site) pokazuje kako.

Za ove karte potreban je internet, a za mesh nije. [Mreža](/network/) objašnjava zašto.

Imaš repeater, čvor koji prosljeđuje poruke? Postavi njegov položaj naredbama `set lat` i `set lon`, i karte će ga
moći smjestiti. U [vodiču za repeater](/repeater-guide/#config) piše kako.
