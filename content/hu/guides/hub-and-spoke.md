---
title: 'Hub and spoke: gerinchálózat a mesh számára?'
lead: Néhány magasan álló átjátszó alkotja a gerincet, körülöttük companionok kis cellái. Megmutatjuk, mit oldana ez meg, miért nem tudja ma a MeshCore, és mivel érheted el a nagy részét már most.
description: 'Hub and spoke a MeshCore-ban: gerinchálózat saját frekvencián vagy 2.4 GHz-en, helyi cellákkal. Mit oldana meg, mi akadályozza az 1.19.0-s firmware-ben, és mi működik ma.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Az ötlet mindig felmerül, amikor egy helyi mesh megtelik. A MeshCore ma nem
tudja megvalósítani. A régiókkal, kevesebb átjátszóval és több companionnal
megkapod annak nagy részét, amit ígér, azzal a firmware-rel, amely már fut nálad. Ez az oldal a
MeshCore 1.19.0-s firmware-ét követi.

## Az ötlet {#idea}

A hub and spoke két rétegre bontja a mesh-t, hasonlóan egy iroda Wi-Fi
hozzáférési pontjaihoz:

- **A gerinc.** Néhány magas helyen álló átjátszó továbbítja a forgalmat a
  területek között, saját frekvencián vagy 2.4 GHz-en.
- **A cellák.** Minden gerinchely körül egy nagyjából 10 km-es cella áll, 1–3
  átjátszóval. A szomszédos cellák más frekvenciát használnak, így nem veszik
  el egymás elől az adásidőt.

Az átjátszó mindenki üzeneteit továbbítja. A companion az a csomópont,
amelyről te üzensz, a telefonoddal párosítva. Egy cellán belül a companionok
a saját átjátszóikon keresztül beszélnek. Csak a távolabbra szánt forgalom
megy át a gerincen.

## Miért vonzó {#why}

Az egymást halló csomópontok mind egy csatornán osztoznak. Egyszerre csak
egyikük adhat. Egy átjátszó óránként legfeljebb 360 másodpercig ad: ez a 10%-os
[kitöltési tényező](/repeater-guide/#duty-cycle). Egy SF7-es előbeállításon,
például a Netherlandsen, egy rövid csatornaüzenet nagyjából 0,23 másodperc.
Így egy átjátszó óránként nagyjából 1500 ilyet tud továbbítani.

Minden flood annyi adásba kerül, ahány átjátszó hallja. Ha 5 átjátszó van
egymás hatótávolságában, egy üzenet 6-szor megy ki. Képzelj el egy várost, ahol 10 000 ember
küld egy-egy üzenetet. Óránként 1500 üzenettel ez átjátszónként több mint 6
óra adás.

A hub and spoke mindkét számot csökkenti. Minden cella saját csatornát kap.
Egy üzenet a cellájában marad, hacsak nem távolabbra szól.

## Miért nem tudja ma a MeshCore {#why-not}

**Egy csomópontnak egy rádiója van, egy frekvencián.** Az átjátszó a
beállított frekvencián hallgat és ad. Ha egy cella és egy más frekvenciájú
gerinc között akarsz forgalmat továbbítani, 2 panelre van szükséged, egy
híddal összekötve. A MeshCore tud ilyet: soros kábelen vagy ESP-NOW-n
keresztül, ami az Espressif Wi-Fi kapcsolata ESP32 panelek között
(`get bridge.type`).

**A híd mindent továbbít.** A híd átküldi, amit az átjátszója ad. A túloldal
ezt újra floodként szétküldi. [Régiók](/guides/settings/#traffic) nélkül minden cella
minden floodja eljut minden más cellába, és a gerinc semmit sem spórol. Itt a
régiók végzik a munkát, nem a külön frekvencia.

**A companionok nem váltanak cellát.** A companion azt az egy frekvenciát
használja, amelyet az appban beállítasz. A MeshCore-ban nem tudod egy
companiont cellához rendelni. Azt sem tudod elérni, hogy utazás közben a
következő cellába lépjen. Mindkettőhöz új firmware kellene minden
companionon, és egy app, amely részt vesz ebben.

**A sávban 4 csatornának van hely.** A MeshCore európai előbeállításai a
869.40–869.65 MHz tartományban vannak, 250 kHz szélességben. Ebbe 4 darab
62.5 kHz-es csatorna fér. Minden csatornán minden csomópontra érvényes a
10%-os kitöltési tényező. Két rádió egy dobozban, szomszédos csatornákon,
ráadásul megsüketíti egymást: amíg az egyik ad, a másik alig hall valamit.

**A 2.4 GHz kevésbé visz messzire.** A 2.4 GHz-es sávban egy csomópont
legfeljebb 100 mW e.i.r.p. teljesítményt sugározhat, az antennanyereséggel
együtt. 869 MHz-en egy átjátszó 500 mW e.r.p. teljesítményt sugározhat, egy
messzebbre jutó frekvencián. 10 km-es távolságon egy 2.4 GHz-es összeköttetéshez
szabad rálátás és mindkét végén parabolaantenna kell. Ez fix kapcsolat 2
torony között, nem magától változó hálózat.

**A mesh-t senki sem üzemelteti.** Bárki felállíthat egy átjátszót, bármelyik
tetőre, bármilyen beállítással. Gerinc csak akkor működik, ha a magas helyek
tulajdonosai megegyeznek a frekvenciákról, a régiókról és arról, ki kihez
kapcsolódik. Ehhez helyi csoport kell, nem firmware-funkció.

## Mi működik ma {#today}

Ezekkel a lépésekkel az 1.19.0-s firmware-rel is megkapod annak nagy részét,
amit a hub and spoke ígér:

- **Kevesebb átjátszó, több companion.** Ahol a mesh már elér téged, egy padlásablakba
  tett companion nem növeli a forgalmat. Egy átjátszó ugyanott minden
  floodhoz hozzátesz egy adást. Lásd: [kell neked egy?](/repeater-guide/#need)
- **Régiók cellaként.** Minden átjátszót csak azokba a régiókba tegyél,
  amelyeket kiszolgál. Egy `nl-ov-zwo` régiónak szóló üzenet így az abba a
  csoportba tartozó átjátszóknál marad. Ez a cella, saját frekvencia nélkül.
- **Ugráskorlátok.** A `set flood.max.unscoped 1` és a `set flood.max.advert 3`
  a régió nélküli forgalmat a közelben tartja. Az
  [ajánlott beállítások](/guides/settings/#traffic) területenként sorolják fel
  az értékeket.
- **Egyeztetett magas helyek.** A területeket összekötő néhány átjátszót a
  [helyi csoportoddal](/community/) tervezd meg: hol állnak, mely régiókat
  kezelik, mekkora teljesítménnyel adnak.
- **Tartsd távol a floodokat.** A [Tedd ellenállóvá a mesh-t](/guides/resilient/)
  oldalon megtudod, hogyan veszel észre egy floodot, és melyik beállítás állítja
  meg.

## Források {#sources}

- MeshCore 1.19.0 parancsreferencia:
  [híd, régiók és ugráskorlátok](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40–869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  1. melléklet, h1.7 sáv. Lásd a [jogi korlátokat](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  4.3.2.2. pont: legfeljebb 20 dBm (100 mW) e.i.r.p. Ellenőrizve: 2026. december 15.
