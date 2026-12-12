---
title: Kontrolni seznam za repetitor
lead: Preveri repetitor, preden ga namestiš. Vsaka vrstica pove, kaj preveriš, kateri ukaz to pokaže in kateri vodnik to razloži.
description: 'Kontrolni seznam za repetitor MeshCore, preden gre na streho ali drog: kaj preveriš prek USB, kako ga pritrdiš in kaj preizkusiš, preden odideš.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Repetitor na strehi je težko dosegljiv, zato ga preveri, dokler je še na tvoji
mizi. [Vodnik za repetitor](/repeater-guide/) opiše vsak korak. Vrednosti,
kot sta prednastavitev in omejitve skokov, najdeš v
[nastavitvah za tvoje območje](/guides/settings/). Ukaze vtipkaj prek USB, na
primer v [serijski konzoli](/firmware/console/). Ta seznam velja za
vdelano programsko opremo MeshCore 1.19.0.

## Preden začneš {#start}

- [ ] [Karte pokritosti](/map/) ali tvoja [lokalna skupina](/community/)
      kažejo, da območje potrebuje repetitor. Glej [Ga potrebuješ?](/repeater-guide/#need)
- [ ] Lastnik lokacije se je strinjal, do repetitorja pa lahko prideš za
      vzdrževanje. Glej [Repetitor na tvoji stavbi](/guides/host-a-repeater/).
- [ ] Baterija in panel sta dimenzionirana za najslabši zimski mesec. Glej
      [Napajanje in dimenzioniranje sončnega panela](/repeater-guide/#power).

## Za mizo, prek USB {#usb}

- [ ] Plošča poganja vdelano programsko opremo **Repeater**: `ver` pokaže njeno različico. Glej
      [Nastavi ga](/repeater-guide/#config).
- [ ] Na plošči nRF52 odgovor na `get bootloader.ver` vsebuje `OTAFIX`. Glej
      [Posodobi ga prek zraka](/repeater-guide/#update).
- [ ] `get radio` pokaže prednastavitev za tvoje območje.
- [ ] `get dutycycle` pokaže 10. Glej [Obratovalni cikel](/repeater-guide/#duty-cycle).
- [ ] `get tx` skupaj z ojačanjem tvoje antene ne preseže 500 mW e.r.p. Glej
      [Moč: e.r.p. in tvoja antena](/repeater-guide/#erp).
- [ ] Skrbniško geslo ni več `password`.
- [ ] `get guest.password` pokaže geslo.
- [ ] `get name` pokaže ime, ki ga tvoja lokalna skupina uporablja za svoje repetitorje.
- [ ] `get lat` in `get lon` pokažeta položaj mesta postavitve.
- [ ] `get owner.info` pokaže, kako te dosežejo drugi upravljavci.
- [ ] `region` pokaže regije tvojega območja. `get flood.max.advert` in
      `get flood.max.unscoped` pokažeta njegove omejitve skokov. Glej
      [Omeji promet](/guides/settings/#traffic).
- [ ] Zasebni ključ iz `get prv.key` si shranil na varno mesto.
- [ ] `clock` pokaže trenutni čas v UTC.
- [ ] Pri sončnem napajanju `powersaving` pokaže `on`.

## Na strehi {#roof}

- [ ] Antena je priklopljena, preden repetitor dobi napajanje.
- [ ] Antena stoji pokonci na vrhu droga, odmaknjena od kovine. Glej
      [Montaža](/guides/antenna/#mounting).
- [ ] Vsak zunanji konektor je zatesnjen, kabel pa ima kapljično zanko.
- [ ] Ohišje je zaprto in ima odprtino za zračenje ali odtok. Glej
      [Strojna oprema](/repeater-guide/#hardware).
- [ ] Na nalepki na škatli piše, kako te lahko dosežejo, skupaj s povezavo
      `meshcore-info.eu/found`. Najditelju razloži,
      [kaj je ta škatla](/found-a-repeater/).

## Preden odideš {#leave}

- [ ] Od daleč v aplikaciji s svojim companionom dosežeš repetitor.
- [ ] Poslal si `advert`, zato vozlišča po vsej mreži izvejo za repetitor.
- [ ] Tvoja [lokalna skupina](/community/) ve, da repetitor deluje.
