---
title: Átjátszó elérése
lead: 'Az átjátszót a mesh hálózaton át éred el, a companion eszközödről: bejelentkezel a jelszavával, és lekérdezed az állapotát. Bluetooth-on nem tudsz átjátszóhoz csatlakozni.'
description: 'Csatlakozás egy MeshCore átjátszóhoz: jelentkezz be a mesh hálózaton át az alkalmazásból vendégként vagy adminként, ellenőrizd, hogy válaszol-e, és kövesd végig a hozzá vezető útvonalat. Az 1.19.0-s firmware alapján ellenőrizve.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-13'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Ez az oldal a MeshCore 1.19.0-s firmware-ét követi. A menük neve az alkalmazás
verziójától függően kicsit eltérhet.

Az átjátszón nincs Bluetooth. A mesh hálózaton vagy kábelen át éred el:

- **A mesh hálózaton át**, a companion eszközöd alkalmazásából. Ez bárhonnan
  működik, ameddig a mesh elér.
- **USB-n át**, kábellel, a [soros konzolban](/firmware/console/).

## Bejelentkezés a mesh hálózaton át {#login}

1. Keresd meg az átjátszót a kapcsolataid között. Akkor jelenik meg, ha már
   megkaptad az advertjét. Az átjátszók 47 óránként küldenek egyet.
2. Nyisd meg, és jelentkezz be.
   - **Vendégként** a vendégjelszóval, vagy jelszó nélkül, ha nincs jelszava.
     Látod az állapotát és a szomszédait.
   - A **csak olvasásra szóló jelszóval**, ha a tulajdonosa beállított ilyet.
     Így a szenzorait is látod. Az átjátszókon az 1.19 óta van ilyen jelszó.
   - **Adminként** az admin jelszóval. Így a beállításait is módosíthatod.
     Lásd: [átjátszó kezelése](/support/manage-repeater/).
3. Bejelentkezés után kérd le az állapotát: az akkumulátor töltöttségét, az
   üzemidejét, és hogy hány csomagot küldött és hallott.

Minden lekérdezés forgalmat jelent a mesh hálózaton. Akkor jelentkezz be, amikor
szükséged van rá, ne ütemezve.

## Ellenőrizd, hogy válaszol-e {#ping}

A bejelentkezésre kapott válasz maga az ellenőrzés: az átjátszó hallott téged,
és te is hallottad őt. Ha nincs válasz, a kettő közül az egyik nem jutott át.
Próbáld újra magasabb pontról, vagy ellenőrizd az útvonalat az alább leírt módon.

**Kövesd végig az útvonalat.** Az alkalmazással nyomkövetést küldhetsz egy
kapcsolathoz vezető útvonalon. Minden útba eső átjátszó hozzáadja, milyen jól
hallotta az előzőt. Így látod, melyik ugrás gyenge.

## Nem válaszol {#fails}

- **Rossz a jelszó.** Az átjátszó rossz jelszóra egyáltalán nem válaszol. Ezért
  úgy tűnik, mintha hatótávolságon kívül lenne.
- **Hatótávolságon kívül van.** A
  [nincsenek csomópontok vagy kapcsolatok](/support/no-nodes/#reach) oldalon
  megtudod, hogyan találsz hatótávolságon belüli átjátszót.
- **Megszakadt a hozzá vezető útvonal.** Állítsd vissza az átjátszó útvonalát
  az alkalmazásban, így a következő bejelentkezés flood módon megy ki.

Tovább: [átjátszó kezelése](/support/manage-repeater/).
