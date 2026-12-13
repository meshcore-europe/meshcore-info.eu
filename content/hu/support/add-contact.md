---
title: Kapcsolat hozzáadása
lead: Valaki akkor jelenik meg a kapcsolataid között, ha az advertje eljut hozzád, vagy ha beolvasod a QR-kódját. Küldd el a saját advertedet is, hogy ő is hozzáadhasson téged.
description: 'MeshCore-kapcsolat hozzáadása: advertből, QR-kóddal vagy a saját adataid megosztásával. Miért nem jelenik meg egy kapcsolat, és mit érdemes ellenőrizni. A firmware 1.19.0 alapján ellenőrizve.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-13'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Ez az oldal a MeshCore firmware 1.19.0 verzióját követi. A menük neve
alkalmazásverziónként kicsit eltérhet.

A kapcsolat olyan csomópont, amelyet a companionod ismer: egy személy, egy
átjátszó vagy egy room server. Közvetlen üzenetet csak akkor küldhettek
egymásnak, ha egymás kapcsolatai között szerepeltek.

## Advertből {#advert}

Az *advert* egy rövid csomag, amelyben egy csomópont bejelenti a nevét és a kulcsát.

1. Kérd meg a másik felet, hogy küldjön flood advertet az alkalmazásából.
2. A neve megjelenik a kapcsolataid között, amint az advert eljut hozzád.
3. Küldj te is flood advertet, hogy te is megjelenj nála.

A flood advert az átjátszókon keresztül halad tovább. A nulla ugrásos advert
csak azokhoz a rádiókhoz jut el, amelyek közvetlenül hallanak téged.

**A companionod automatikusan felveszi az új csomópontokat**, hacsak ki nem
kapcsoltad ezt. Az alkalmazás beállításaiban látod, milyen típusokat vesz fel:
személyeket, átjátszókat, room servereket, szenzorokat. Ha ki van kapcsolva, a
hallott advertek listájából te magad veszed fel a csomópontot.

## QR-kóddal {#qr}

Nyisd meg a saját kapcsolatodat az alkalmazásban, és mutasd meg a QR-kódját.
A másik fél beolvassa, és bekerülsz a kapcsolatai közé. Ez rádió nélkül
is működik, például egy [találkozón](/meetings/).

## Nem jelenik meg {#missing}

- **Az advertje nem jutott el hozzád.** Ha nincs átjátszó a hatótávodon belül, csak a
  közeli rádiókat hallod. Lásd: [nincsenek csomópontok vagy kapcsolatok](/support/no-nodes/).
- **Megtelt a kapcsolatlistád.** Az alkalmazás lecserélheti a legrégebbi
  kapcsolatot, amely nincs a kedvencek között. Töröld azokat a kapcsolatokat,
  amelyeket már nem használsz.

Tovább: [privát üzenet küldése](/support/private-message/).
