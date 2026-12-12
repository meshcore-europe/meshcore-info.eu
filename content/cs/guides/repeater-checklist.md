---
title: Kontrolní seznam pro repeater
lead: Zkontroluj svůj repeater, než ho umístíš nahoru. U každé položky najdeš, co zkontrolovat, jaký příkaz to ukáže a který návod to vysvětluje.
description: 'Kontrolní seznam pro MeshCore repeater před montáží na střechu nebo stožár: co zkontrolovat přes USB, jak ho namontovat a jaký test udělat před odchodem.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Repeater na střeše je špatně dostupný, proto ho zkontroluj, dokud ho máš ještě na
stole. [Návod k repeateru](/repeater-guide/) vysvětluje všechny kroky. Hodnoty,
například předvolbu a limity skoků, najdeš v
[nastavení pro tvou oblast](/guides/settings/). Příkazy zadávej přes USB, třeba
v [sériové konzoli](/firmware/console/). Tento seznam vychází z firmwaru
MeshCore 1.19.0.

## Než začneš {#start}

- [ ] [Mapy pokrytí](/map/) nebo tvoje [místní skupina](/community/) ukazují,
      že oblast repeater potřebuje. Viz [Potřebuješ ho?](/repeater-guide/#need)
- [ ] Majitel místa souhlasil a k repeateru se kvůli údržbě
      dostaneš. Viz [Repeater na tvé budově](/guides/host-a-repeater/).
- [ ] Baterie a panel jsou dimenzované na nejhorší zimní měsíc. Viz
      [Dimenzování napájení a solárního panelu](/repeater-guide/#power).

## U stolu, přes USB {#usb}

- [ ] Na desce běží firmware **Repeater**: `ver` ukáže jeho verzi. Viz
      [Nastav ho](/repeater-guide/#config).
- [ ] Na desce nRF52 obsahuje odpověď na `get bootloader.ver` text
      `OTAFIX`. Viz [Aktualizace vzduchem](/repeater-guide/#update).
- [ ] `get radio` ukáže předvolbu tvé oblasti.
- [ ] `get dutycycle` ukáže 10. Viz [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] Hodnota `get tx` spolu se ziskem tvé antény nepřekročí 500 mW e.r.p. Viz
      [Výkon: e.r.p. a tvoje anténa](/repeater-guide/#erp).
- [ ] Heslo správce už není `password`.
- [ ] `get guest.password` ukáže heslo.
- [ ] `get name` ukáže název, který tvoje místní skupina dává svým repeaterům.
- [ ] `get lat` a `get lon` ukážou polohu stanoviště.
- [ ] `get owner.info` ukáže, jak tě ostatní provozovatelé zastihnou.
- [ ] `region` ukáže regiony tvé oblasti. `get flood.max.advert` a
      `get flood.max.unscoped` ukážou její limity skoků. Viz
      [Omez provoz](/guides/settings/#traffic).
- [ ] Soukromý klíč z `get prv.key` máš uložený na bezpečném místě.
- [ ] `clock` ukáže aktuální čas v UTC.
- [ ] Při solárním napájení ukáže `powersaving` hodnotu `on`.

## Na střeše {#roof}

- [ ] Anténu připojíš dřív, než repeater dostane napájení.
- [ ] Anténa stojí svisle na vrcholu stožáru, daleko od kovu. Viz
      [Montáž](/guides/antenna/#mounting).
- [ ] Každý venkovní konektor je utěsněný a kabel má odkapovou smyčku.
- [ ] Krabička je zavřená a má větrací nebo odtokový otvor. Viz
      [Hardware](/repeater-guide/#hardware).
- [ ] Na krabičce je štítek s kontaktem na tebe a s odkazem
      `meshcore-info.eu/found`. Nálezci vysvětlí,
      [co je to za krabičku](/found-a-repeater/).

## Než odejdeš {#leave}

- [ ] Tvůj companion se z dálky v aplikaci spojí s repeaterem.
- [ ] Odeslal jsi `advert`, takže se o repeateru dozvědí uzly v celé mesh síti.
- [ ] Tvoje [místní skupina](/community/) ví, že repeater běží.
