---
title: Első lépések
lead: Egy új rádiótól az első üzenetedig a meshen. Kell hozzá egy kis LoRa rádió, egy számítógép, amellyel a MeshCore-t telepíted rá, és egy telefon vagy laptop az alkalmazáshoz.
description: Telepítsd a MeshCore-t a rádiódra a böngészőből, párosítsd az alkalmazást, állítsd be a környékeden használt rádió-előbeállítást és régiót, és küldd el az első üzenetedet.
eyebrow: 6 lépés · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Ezek a lépések az 1.19.0-s MeshCore-firmware-hez készültek. Az alkalmazás nálad lévő verziójában a menüket kicsit másképp is hívhatják.

Ezek a szavak minden lépésben előkerülnek:

- A **lap** az a kis LoRa eszköz, amelyet megveszel. A LoRa olyan rádiótechnika, amely rövid üzeneteket küld nagy távolságra, és kevés energiát használ.
- A **firmware** a lapon futó szoftver. Ha feltelepíted rá, azt **flashelésnek** hívják.
- A **csomópont** olyan lap, amelyen MeshCore van. Az a csomópont, amellyel te küldesz üzeneteket, a **companion**.
- Az **átjátszó** olyan csomópont, amely mások üzeneteit adja tovább.

## 1. Válassz lapot {#device}

Az [eszközök oldalán](/devices/) minden lapnál ott van, mire való. Olyat válassz, amelynél a companion szerepel. Bluetooth vagy USB kapcsolaton párosítod a telefonoddal vagy a laptopoddal. Vannak saját kijelzős és billentyűzetes lapok is, azokhoz nem kell telefon.

A 868 MHz-es változatot vedd meg. A hozzá kapott antennával nyugodtan elkezdheted.

Most Meshtastic van a lapodon? Akkor cseréld le MeshCore-ra. Utána már nem tudsz Meshtastic-csomópontokkal beszélni.

{{< callout type="warning" >}}
Mindig először az antennát csatlakoztasd, és csak utána kapcsold be a lapot. Ha egy LoRa rádió antenna nélkül ad, tönkremehet a chip.
{{< /callout >}}

## 2. Telepítsd rá a MeshCore-t {#flash}

1. Csatlakoztasd a lapot a számítógéphez USB-kábellel. Ha a számítógép nem látja a lapot, próbálj másik kábelt. Egyes kábelek csak tölteni tudnak.
2. Nyisd meg a [flashert](/firmware/flasher/) Chrome, Edge vagy Opera böngészőben.
3. Válaszd ki a lapodat, majd ezt a szerepet: **Companion, Bluetooth**. Ha csak kábellel fogod használni, ezt válaszd: **Companion, USB**.
4. Új lapnál válaszd a **Tiszta telepítés** lehetőséget, és nyomd meg a **Csatlakozás és flashelés** gombot. Egyes lapoknál te másolsz egy fájlt a lapra. Ilyenkor a flasher megmutatja, hogyan kell.

Ha később újabb verziót szeretnél, válaszd a **Frissítés** lehetőséget. Így megmaradnak a kapcsolataid, és a kulcs is, amelyről mások felismerik a csomópontodat. Tiszta telepítésnél mindkettő elvész.

Ha nem sikerül, nézd meg ezt: [a webes flasher nem működik](/support/flasher/).

## 3. Telepítsd az appot {#app}

A hivatalos MeshCore alkalmazás Androidra, iOS-re, Windowsra, macOS-re és Linuxra létezik. A [MeshCore-appok](/apps/) oldalon ott van az összes verzió és az áruk. Számítógépre semmit sem kell telepítened: nyisd meg az [app.meshcore.nz](https://app.meshcore.nz) oldalt Chrome vagy Edge böngészőben, és csatlakoztasd a csomópontodat USB-kábellel.

Szeretjük a [KiekR](https://kiekr.app/) alkalmazást is. Üzeneteket küldesz vele, és térképen látod, hol van lefedettséged. A KiekR még béta, és csak telefonra van. A következő lépések a hivatalos alkalmazásról szólnak.

## 4. Párosítsd a csomópontodat {#pair}

Kapcsold be a csomópontodat, nyisd meg az appot, és csatlakozz Bluetooth-on. Ha az app PIN-t kér, a csomópontod kijelzőjén találod. Ha a csomópontodnak nincs kijelzője, akkor ez az: `123456`.

Ezután adj nevet a csomópontodnak. A meshen mindenki látja ezt a nevet, ezért inkább ne a teljes nevedet vagy a címedet írd be.

## 5. Állítsd be az előbeállításodat és a régiódat {#preset}

A rádiódnak ugyanazokat az értékeket kell használnia, mint a körülötted lévő csomópontoknak, különben semmit sem hallasz. Erre valók az **előbeállítások**: 1 választás minden értéket jól állít be. Az app rádióbeállításaiban válaszd azt az előbeállítást, amelyet a közeledben használnak.

{{< presets >}}

Ha az országod nincs a listán, válaszd ezt: **EU/UK (Narrow)**. Ha az előbeállításod hiányzik az appból, az értékeket te is beírhatod.

Egyes területeken **régió** is kell. Ez egy rövid kód arra a területre, ahová az üzenetednek el kell jutnia, például `nl` Hollandiára. Egy új companionnak még nincs régiója. Ilyenkor el tudod olvasni, amit mások írnak, de a régiót figyelő átjátszók nem adják tovább az üzeneteidet.

1. Keresd meg a környékedet az [ajánlott beállítások](/guides/settings/) között, vagy kérdezd meg a [helyi csoportodat](/community/), melyik kód kell neked.
2. Írd be ezt a kódot az appban alapértelmezett régióként. A mező a kísérleti beállítások között van.

Ha a közeledben nem használnak régiókat, hagyd üresen a mezőt.

## 6. Köszönj be {#hello}

1. **Jelezd, hogy itt vagy.** Nyomd meg az appban az advert gombot, és válaszd a *flood* lehetőséget. Az *advert* egy rövid üzenet a csomópontod nevével. Az átjátszók továbbadják, így a távolabb lévők is fel tudnak venni.
2. **Írj valamit a Public csatornára.** Ez a csatorna már ott van az appodban. Nem kellenek hozzá kapcsolatok, és mindenki el tudja olvasni az üzenetedet, aki megkapja.
3. **Adj egy kis időt a kapcsolatlistádnak.** Valakit csak akkor látsz, ha már kaptál advertet a csomópontjától. Az átjátszók alapból 47 óránként küldenek egyet, ezért az első napon a listád még üres lehet.
4. **Vegyél fel te valakit.** Ez advert nélkül is megy: olvasd be az appal a csomópont QR-kódját. A [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) oldalon minden ott hallott csomópont lapján megtalálod.
5. **Küldj privát üzenetet.** Nyiss meg egy kapcsolatot, és írd be az üzenetedet. A másik embernél is szerepelned kell a kapcsolatok között.
6. **Adj hozzá egy csatornát.** Koppints a jobb felső sarokban lévő 3 pontra, válaszd a *Csatorna hozzáadása*, majd a *Csatlakozás #hashtag csatornához* menüpontot, és írd be a nevet. Teszthez használd ezt: `#test`. A [helyi csoportod](/community/) tudja, milyen csatornák vannak a közeledben, például `#nl`.

Szeretnél a többiekkel személyesen is találkozni? Nézd meg, van-e [találkozó](/meetings/) a közeledben.

## Ha valami nem működik {#troubleshooting}

- **Az app nem találja a csomópontodat, vagy a párosítás nem sikerül.** Lehet, hogy az USB-s változatot tetted a lapodra. Olvass tovább itt: [Bluetooth és párosítás](/support/bluetooth/).
- **A kapcsolatlistád 2 nap után is üres.** Olvass tovább itt: [nincsenek csomópontok vagy kapcsolatok](/support/no-nodes/).
- **Olvasod a többieket, de senki sem válaszol.** Először nézd meg, jó-e a régiód. Olvass tovább itt: [az üzenetek nem érkeznek meg](/support/messages/#reach).
- **Valami más.** A [Súgó](/support/) részben minden problémához van egy oldal, a [helyi csoportod](/community/) pedig ismeri a körülötted lévő mesht.
