---
title: Első lépések
lead: Egy új rádiótól az első üzenetedig a meshen. Kell hozzá egy kis LoRa rádió, egy számítógép, amellyel a MeshCore-t telepíted rá, és egy telefon vagy laptop az alkalmazáshoz.
description: Telepítsd a MeshCore-t a rádiódra a böngészőből, párosítsd az alkalmazást, állítsd be a környékeden használt rádió-előbeállítást és régiót, és küldd el az első üzenetedet.
eyebrow: 6 lépés · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Ezek a lépések a MeshCore 1.19.0 firmware-t követik. Az alkalmazás menüinek neve verziónként kissé eltérhet.

Ezek a szavak minden lépésben előkerülnek:

- A **lap** az a kis LoRa rádió, amelyet megveszel. A LoRa rövid üzeneteket visz messzire kevés energiával.
- A **firmware** a lapon lévő szoftver. A **flashelés** azt jelenti, hogy feltelepíted rá.
- A **csomópont** olyan lap, amelyen a MeshCore fut. A tiéd **companion** lesz: a csomópont, amelyről üzensz.
- Az **átjátszó** olyan csomópont, amely mások üzeneteit adja tovább.

## 1. Válassz lapot {#device}

Válassz az [eszközök oldalán](/devices/) olyan lapot, amelynél a companion szerepel. Bluetooth vagy USB kapcsolaton párosítod a telefonoddal vagy a laptopoddal. Néhány lapnak saját kijelzője és billentyűzete van, és telefon nélkül működik.

A 868 MHz-es változatot vedd meg. A dobozban lévő antenna megfelel.

Most Meshtastic fut a lapodon? A MeshCore lecseréli, és a 2 nem tud egymással beszélni.

{{< callout type="warning" >}}
Az antennát a rádió bekapcsolása előtt csatlakoztasd. Ha egy LoRa rádió antenna nélkül ad, károsíthatja a saját chipjét.
{{< /callout >}}

## 2. Telepítsd rá a MeshCore-t {#flash}

1. Csatlakoztasd a lapot a számítógéphez USB-adatkábellel. Egyes kábelek csak töltenek, és akkor a számítógép nem látja a lapot.
2. Nyisd meg a [flashert](/firmware/flasher/) Chrome, Edge vagy Opera böngészőben.
3. Válaszd ki a lapodat, szerepnek pedig ezt: **Companion, Bluetooth**. Válaszd a **Companion, USB** lehetőséget, ha csak kábellel fogod használni.
4. Új lapnál válaszd a **Tiszta telepítés** lehetőséget, és nyomd meg a **Csatlakozás és flashelés** gombot. Egyes lapoknál ehelyett egy fájlt másolsz a lapra; a flasher megmutatja, hogyan.

Válaszd a **Frissítés** lehetőséget, amikor később újabb verziót telepítesz. Megtartja a kapcsolataidat és a kulcsodat, amelyről mások felismerik a csomópontodat. Az új telepítés mindkettőt törli.

Félúton megáll? Lásd: [a webes flasher nem működik](/support/flasher/).

## 3. Telepítsd az appot {#app}

A hivatalos MeshCore alkalmazás Android, iOS, Windows, macOS és Linux rendszeren fut. A [MeshCore-appok](/apps/) oldal minden verzióhoz ad linket, és megmondja, mennyibe kerül. Számítógépen az [app.meshcore.nz](https://app.meshcore.nz) oldalt is használhatod Chrome vagy Edge böngészőben, USB-kábellel.

Szeretjük a [KiekR](https://kiekr.app/) alkalmazást is: ez egy üzenetküldő telefonos alkalmazás, amely a lefedettséget is feltérképezi. Béta állapotban van. A következő lépések a hivatalos alkalmazást követik.

## 4. Párosítsd a csomópontodat {#pair}

Kapcsold be a csomópontodat, nyisd meg az appot, és csatlakozz hozzá Bluetooth-on. Amikor az app PIN-t kér:

- a kijelzővel **rendelkező** csomópont kiír egy PIN-t; ezt írd be;
- a kijelző **nélküli** csomópont a `123456` kódot használja.

Ezután adj nevet a csomópontodnak. A meshen mindenki láthatja, ezért hagyd ki a teljes nevedet és a címedet, hacsak nem akarod megosztani őket.

## 5. Állítsd be a környéked előbeállítását és régióját {#preset}

**Az előbeállítás kötelező.** Beállítja a frekvenciát és 3 másik rádióértéket. Ha más értékeid vannak, mint a körülötted lévő csomópontoknak, semmit sem hallasz. Az alkalmazás rádióbeállításaiban válaszd ki a környékeden használt előbeállítást:

{{< presets >}}

Nincs a listán az országod? Akkor használd ezt: **EU/UK (Narrow)**. Nincs benne az előbeállításod az alkalmazásban? Írd be kézzel az értékeit.

**Állítsd be a régiót, ha a környéked használ ilyet.** A régió egy rövid kód arra a területre, amelynek az üzenet szól, például `nl` Hollandiára. Egy új companionnak nincs régiója, és egyes területeken az átjátszók eldobják a régió nélküli üzenetet. Ilyenkor olvasod a többieket, de a saját üzeneteid nem jutnak át.

1. Keresd meg a környékedet az [ajánlott beállítások](/guides/settings/) között, vagy kérdezd meg a [helyi csoportodat](/community/), melyik kódot használd.
2. Add meg alapértelmezett régióként az alkalmazás kísérleti beállításaiban.

A környéked nem használ régiókat? Hagyd üresen a mezőt.

## 6. Köszönj be {#hello}

1. **Mutatkozz be.** Nyomd meg az alkalmazásban az advert gombot, és válaszd a *flood* lehetőséget. Az *advert* egy rövid üzenet a csomópontod nevével. Az átjátszók továbbadják a flood advertet, így a távolabb lévők is fel tudnak venni.
2. **Írj a Public csatornára.** Ez a csatorna már benne van az alkalmazásban, és nem kellenek hozzá kapcsolatok. Mindenki el tudja olvasni az üzenetedet, aki megkapja.
3. **Adj időt a kapcsolatlistádnak.** Valaki akkor jelenik meg rajta, amikor az advertje eljut hozzád. Az átjátszók alapból 47 óránként küldenek flood advertet, ezért az első napon természetes, ha üres a lista.
4. **Vegyél fel valakit kézzel.** Nem kell advertre várnod: olvasd be az alkalmazással a csomópontja QR-kódját. A [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) minden hallott csomópont oldalán mutat egyet.
5. **Küldj privát üzenetet.** Nyiss meg egy kapcsolatot, és írj. A másik embernél is szerepelned kell a kapcsolatok között.
6. **Adj hozzá egy csatornát.** Koppints az appban a jobb felső sarokban lévő 3 pontra, válaszd az *Add Channel*, majd a *Join a Hashtag Channel* menüpontot, és írd be a nevet. Próbálkozáshoz használd a `#test` csatornát. A [helyi csoportod](/community/) tudja, mely csatornák aktívak a közeledben, például `#nl`.

Szeretnél személyesen találkozni a többiekkel? Nézd meg a közeledben lévő [találkozókat](/meetings/).

## Ha valami nem működik {#troubleshooting}

- **Az alkalmazás nem találja a csomópontodat, vagy a párosítás nem sikerül.** Lehet, hogy a lapon az USB-s változat van. Lásd: [Bluetooth és párosítás](/support/bluetooth/).
- **A kapcsolatlistád 2 nap után is üres.** Lásd: [nincsenek csomópontok vagy kapcsolatok](/support/no-nodes/).
- **Olvasod a többieket, de senki sem válaszol.** Először a régiódat ellenőrizd. Lásd: [az üzenetek nem érkeznek meg](/support/messages/#reach).
- **Valami más.** A [Súgó](/support/) részben minden problémához van egy oldal, a [helyi csoportod](/community/) pedig ismeri a körülötted lévő mesht.
