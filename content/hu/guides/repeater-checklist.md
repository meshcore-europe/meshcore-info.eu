---
title: Átjátszó-ellenőrzőlista
lead: Ellenőrizd az átjátszódat, mielőtt felszereled. Minden sor megadja, mit kell ellenőrizni, melyik parancs mutatja meg, és melyik útmutató magyarázza el.
description: 'Ellenőrzőlista egy MeshCore átjátszóhoz, mielőtt tetőre vagy árbocra kerül: mit ellenőrizz USB-n, hogyan szereld fel, és mit tesztelj, mielőtt elmész.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-13'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

A tetőn lévő átjátszót nehéz elérni, ezért ellenőrizd, amíg még az asztalodon van. Az [átjátszó-útmutató](/repeater-guide/) minden lépést elmagyaráz. Az értékeket, például az előbeállítást és az ugráskorlátokat, a [környékedre vonatkozó beállítások](/guides/settings/) adják meg. A parancsokat USB-n keresztül írd be, például a [soros konzolban](/firmware/console/). Ez a lista a MeshCore firmware 1.19.0 verzióját követi.

## Mielőtt belekezdesz {#start}

- [ ] A [lefedettségi térképek](/map/) vagy a [helyi csoportod](/community/) szerint
      a környéknek átjátszó kell. Lásd: [Kell egyáltalán?](/repeater-guide/#need)
- [ ] A helyszín tulajdonosa beleegyezett, és karbantartáshoz eléred az átjátszót.
      Lásd: [Átjátszó az épületeden](/guides/host-a-repeater/).
- [ ] Az akkumulátort és a panelt a legrosszabb téli hónapra méretezted. Lásd:
      [Áramellátás és napelem méretezése](/repeater-guide/#power).

## Az asztalnál, USB-n keresztül {#usb}

- [ ] A panelen az **átjátszó** firmware fut: a `ver` megmutatja a verzióját. Lásd:
      [Beállítás](/repeater-guide/#config).
- [ ] nRF52 panelen a `get bootloader.ver` válaszában szerepel az `OTAFIX`.
      Lásd: [Frissítés rádión keresztül](/repeater-guide/#update).
- [ ] A `get radio` a környéked előbeállítását mutatja.
- [ ] A `get dutycycle` 10-et mutat. Lásd: [Kitöltési tényező](/repeater-guide/#duty-cycle).
- [ ] A `get tx` és az antennád nyeresége együtt nem haladja meg az 500 mW e.r.p.-t. Lásd:
      [Teljesítmény: e.r.p. és az antennád](/repeater-guide/#erp).
- [ ] Az admin jelszó már nem `password`.
- [ ] A `get guest.password` egy jelszót mutat.
- [ ] A `get name` azt a nevet mutatja, amelyet a helyi csoportod az átjátszóinak ad.
- [ ] A `get lat` és a `get lon` a helyszín helyzetét mutatja.
- [ ] A `get owner.info` megmutatja, hogyan érnek el téged a többi üzemeltető.
- [ ] A `region` a környéked régióit mutatja. A `get flood.max.advert` és a
      `get flood.max.unscoped` a környéked ugráskorlátait mutatja. Lásd:
      [A forgalom visszafogása](/guides/settings/#traffic).
- [ ] A `get prv.key` kimenetében látható privát kulcsot biztonságos helyre mentetted.
- [ ] A `clock` az aktuális időt mutatja, UTC-ben.
- [ ] Napelemes üzemnél a `powersaving` értéke `on`.

## A tetőn {#roof}

- [ ] Az antennát felszereled, mielőtt az átjátszó áramot kap.
- [ ] Az antenna függőlegesen áll az árboc tetején, fémtől távol. Lásd:
      [Rögzítés](/guides/antenna/#mounting).
- [ ] Minden kültéri csatlakozó tömítve van, és a kábelen csepegtetőhurok van.
- [ ] A doboz zárva van, és van rajta szellőző- vagy vízelvezető nyílás. Lásd:
      [Hardver](/repeater-guide/#hardware).
- [ ] A dobozon címke jelzi, hogyan érhetnek el téged, ezzel a linkkel:
      `meshcore-info.eu/found`. Ez elmagyarázza a megtalálónak,
      [mi ez a doboz](/found-a-repeater/).

## Mielőtt elmész {#leave}

- [ ] A companion eszközöd távolról is eléri az átjátszót az alkalmazásban.
- [ ] Elküldted az `advert` parancsot, így a mesh csomópontjai megismerik az átjátszót.
- [ ] A [helyi csoportod](/community/) tudja, hogy az átjátszó működik.
