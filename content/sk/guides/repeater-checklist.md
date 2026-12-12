---
title: Kontrolný zoznam pre repeater
lead: Skontroluj svoj repeater, kým ho namontuješ. Každý riadok uvádza, čo skontrolovať, ktorý príkaz to ukáže a ktorý návod to vysvetľuje.
description: 'Kontrolný zoznam pre MeshCore repeater pred montážou na strechu alebo stožiar: čo skontrolovať cez USB, ako ho namontovať a aký test urobiť pred odchodom.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Repeater na streche je ťažko dostupný, preto ho skontroluj, kým je ešte na tvojom
stole. [Návod na repeater](/repeater-guide/) vysvetľuje každý krok. Hodnoty,
napríklad predvoľbu a limity hopov, nájdeš v
[nastaveniach pre tvoju oblasť](/guides/settings/). Príkazy zadávaj cez USB,
napríklad v [sériovej konzole](/firmware/console/). Tento zoznam vychádza
z firmvéru MeshCore 1.19.0.

## Skôr než začneš {#start}

- [ ] [Mapy pokrytia](/map/) alebo tvoja [miestna skupina](/community/) ukazujú,
      že oblasť potrebuje repeater. Pozri [Potrebuješ ho?](/repeater-guide/#need)
- [ ] Vlastník objektu súhlasil a k repeateru sa vieš dostať kvôli údržbe. Pozri
      [Repeater na tvojej budove](/guides/host-a-repeater/).
- [ ] Batéria a panel sú dimenzované na najhorší zimný mesiac. Pozri
      [Napájanie a dimenzovanie solárneho panelu](/repeater-guide/#power).

## Na stole, cez USB {#usb}

- [ ] Na doske beží firmvér **Repeater**: `ver` ukáže jeho verziu. Pozri
      [Nastav ho](/repeater-guide/#config).
- [ ] Na doske nRF52 obsahuje odpoveď na `get bootloader.ver` reťazec `OTAFIX`.
      Pozri [Aktualizuj ho bezdrôtovo](/repeater-guide/#update).
- [ ] `get radio` ukáže predvoľbu tvojej oblasti.
- [ ] `get dutycycle` ukáže 10. Pozri [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] `get tx` spolu so ziskom tvojej antény neprekročí 500 mW e.r.p. Pozri
      [Výkon: e.r.p. a tvoja anténa](/repeater-guide/#erp).
- [ ] Heslo správcu už nie je `password`.
- [ ] `get guest.password` ukáže heslo.
- [ ] `get name` ukáže názov, ktorý tvoja miestna skupina používa pre repeatery.
- [ ] `get lat` a `get lon` ukážu polohu stanovišťa.
- [ ] `get owner.info` ukáže, ako ťa môžu ostatní prevádzkovatelia kontaktovať.
- [ ] `region` ukáže regióny tvojej oblasti. `get flood.max.advert` a
      `get flood.max.unscoped` ukážu jej limity hopov. Pozri
      [Obmedz prevádzku](/guides/settings/#traffic).
- [ ] Súkromný kľúč z `get prv.key` máš uložený na bezpečnom mieste.
- [ ] `clock` ukáže aktuálny čas v UTC.
- [ ] Pri solárnom napájaní ukáže `powersaving` hodnotu `on`.

## Na streche {#roof}

- [ ] Anténu pripojíš skôr, než repeater dostane napájanie.
- [ ] Anténa stojí zvisle na vrchole stožiara, mimo kovových predmetov. Pozri
      [Montáž](/guides/antenna/#mounting).
- [ ] Každý vonkajší konektor je utesnený a kábel má odkvapovú slučku.
- [ ] Skrinka je zatvorená a má vetrací alebo odtokový otvor. Pozri
      [Hardvér](/repeater-guide/#hardware).
- [ ] Na skrinke je štítok s kontaktom na teba a s odkazom
      `meshcore-info.eu/found`. Nálezcovi vysvetlí,
      [čo je to za skrinku](/found-a-repeater/).

## Pred odchodom {#leave}

- [ ] Z diaľky sa tvoj companion v aplikácii spojí s repeaterom.
- [ ] Poslal si `advert`, takže uzly v celej mesh sieti sa o repeateri dozvedia.
- [ ] Tvoja [miestna skupina](/community/) vie, že repeater beží.
