---
title: Ajánlott beállítások
layout: settings
lead: A területeden használt rádiós preset, és a beállítások, amelyeket a szomszédaid módosítottak. Válaszd ki az országodat, állítsd be a presetet, és másold ki a parancsokat.
description: A MeshCore rádiós előbeállítása Európa egyes területein, a régiói, valamint a helyi csoportok által módosított átjátszó- és companion-beállítások, a parancsokkal együtt.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Az alábbi területek mindegyike saját rádiós előbeállítást használ, vagy módosítja
a MeshCore néhány alapértékét. Ami nincs felsorolva, az alapértéken marad. Így csak azt
állítod át, amit a területed megváltoztatott. Az átjátszó mindenki üzeneteit továbbítja.
A companion az a csomópont, amelyről üzenetet küldesz. Bluetooth-on vagy USB-n
párosítod a telefonoddal vagy a laptopoddal, vagy saját kijelzője van.

Az [átjátszó-útmutató](/repeater-guide/#config) megmutatja, hogyan éred el
az átjátszód parancssorát. Ezen az oldalon a [soros konzolban](/firmware/console/)
magad írhatod be a parancsokat. Az egyes területek alatt a hozzájuk tartozó
beállításokat USB-n is elküldheted. Megnézheted a 868 MHz-es sáv
[jogi korlátait](/repeater-guide/#legal) is.

**Csak companionod van?** Akkor 2 dolog kell erről az oldalról: a környéked előbeállítása, és a régiója, ha használ ilyet. A többi azoknak szól, akik átjátszót üzemeltetnek.

## Tartsd alacsonyan a forgalmat {#traffic}

Ezek a beállítások minden területre érvényesek. Minden átjátszó továbbad minden flood
üzenetet, amelyet meghall. Egy üzeneted egy adást jelent, plusz egyet minden
átjátszónál, amely hallja. A 10%-os duty cycle mellett egy átjátszó óránként 360
másodpercig adhat. Egy rövid csatornaüzenet az EU/UK (Narrow) előbeállításon kb. 0,5
másodpercig tart, egy SF7 előbeállításon (például Netherlands) pedig 0,23 másodpercig.
Egy átjátszó így óránként kb. 650, illetve 1500 ilyet továbbíthat, és ezen a számon
a környékén mindenki osztozik. Ha egy üzenet a szükségesnél messzebbre jut, ebből
elhasznál egy részt.

**Arra a legkisebb régióra küldj, amely még eléri a címzettjeidet.**
A régiók egymásba ágyazódnak: ország, megye, helyi csoport, mindegyik saját
kóddal, például `nl`, `nl-ov` és `nl-ov-zwo`. Az `nl-ov-zwo` régiónak szóló
üzenet az adott csoport átjátszóinál marad. Az átjátszó csak azokat a
régiókat továbbítja, amelyekhez maga is tartozik: ha az `nl` régióban van,
attól még nem továbbítja az `nl-ov` régiót. Minden átjátszót vegyél fel az
összes régióba, amelyet kiszolgál, de csak azokba. A
[helyi csoportod](/community/) tudja, melyek ezek.

**Határ közelében egyeztesd a régiókat a szomszédaiddal.** Egy másik ország
közelében álló átjátszón az adott ország régióját is beállíthatod, például a
Rajna német oldalán az `fr` régiót. Ilyenkor az átjátszó a határon át is
továbbítja az adott régiónak szóló üzeneteket. Ezt előbb egyeztesd a túloldali
csoporttal.

**Korlátozd, mit továbbít az átjátszód.** Ezek a beállítások a közelben tartják
azt a forgalmat, amelynek nem kell messzire jutnia:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: az advertek, amelyekkel egy csomópont bejelenti
  magát a mesh hálózatnak, legfeljebb 3 ugrást tesznek meg.
- `flood.max.unscoped 1`: a régió nélküli üzenet legfeljebb egy átjátszón
  halad át.

**Nézd meg, mibe kerülnek az advertek.** A montreali mesh-ben a csomagok több mint 1/6-a
advert volt: 30 nap alatt 1 051 112-ből 188 927, a 2026. szeptember 20-i számlálás szerint.
Az ottani üzemeltetők most
[kevesebb advertet és alacsonyabb ugráskorlátot](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/) javasolnak.
Ezek az értékek Montrealra vonatkoznak. Ha a környékeden megváltoztatták ezeket a beállításokat,
az ott érvényes értékeket az alábbi listában találod.

## Gyorsabb előbeállítás vagy kevesebb forgalom? {#faster}

Forgalmas mesh-hálózaton a csomagok ütköznek, és üzenetek vesznek el. Ilyenkor
egyes csoportok gyorsabb előbeállításra váltanak. Kisebb szórási tényezővel (SF)
minden csomag adása rövidebb ideig tart, de a jel nem ér el egészen olyan messzire.

A holland közösség 2026. március 6. és 8. között mérte ezt, 138 csomópontpáron, 24 üzemeltetővel. Az
[SF-tesztjelentésük](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) ezt állapította meg:

- Ugyanazokon a párokon a nyomkövetések 33,5%-a jutott el a másik végig SF8-on, 59,6%-a
  SF7-en és 51,5%-a SF6-on.
- A jelentés becslése szerint az SF7 3 dB-lel gyengébben hall, mint az SF8.
- A sikertelen nyomkövetések fő oka a torlódás volt. A második helyen a szórási
  tényező állt.

Abban a mesh-ben a rövidebb csomagok ellensúlyozták a 3 dB-t. Hollandia ma már
SF7-et használ, a [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) pedig
lépésről lépésre leírja a beállításokat.

Portugália 2025 októberében az SF7-et választotta a 868 MHz-es sávra. A
[tanulmányuk](https://www.meshcore.pt/en/docs/articles/estudo868) kiszámolja,
mennyi ideig tart egy-egy csomag adása. A
[folytatás](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
megmutatja, miért nem zavarja a 869.618 MHz-es keskeny csatorna a LoRaWAN-t,
azt a hálózatot, amelyet sok érzékelő használ.

A hamburgi és a kieli csoportok 2026. november 14-én tesztelték az SF7-et, és a MeshCore
Analyzer mérte a tesztet. Az SF7-re váltó megfigyelők kevesebb időt töltöttek vétellel.
A megmaradt kapcsolatok aránya a szokásos napok ingadozásán belül maradt.
Az [eredmények](https://meshcore-analyzer.eu/#sf7-hamburg-results) németül olvashatók.
Ezután a HanseMesh átjátszó-üzemeltetői 16:2 arányban az SF7 mellett szavaztak. Hamburg és
környéke
[2026. december 6. óta használja](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Először a kevesebb forgalommal próbálkozz.** A
[tartsd alacsonyan a forgalmat](#traffic) részben található beállítások nem mennek a hatótáv rovására.
Új előbeállításra a környék összes csomópontjával egyszerre válts: egy csomópont csak
az azonos előbeállítású csomópontokat hallja. Ezt a [helyi csoportodban](/community/) beszéld meg.
