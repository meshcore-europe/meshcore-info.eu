---
title: Toistimen tarkistuslista
lead: Tarkista toistin ennen kuin viet sen paikalleen. Jokaisella rivillä on tarkistettava asia, komento, joka näyttää sen, ja opas, joka selittää sen.
description: 'Tarkistuslista MeshCore-toistimelle ennen kuin se nousee katolle tai mastoon: mitä tarkistat USB:n kautta, miten asennat sen ja mitä testaat ennen lähtöä.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-13'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Katolla olevaan toistimeen on vaikea päästä käsiksi, joten tarkista se, kun se on vielä pöydälläsi. [Toistinoppaassa](/repeater-guide/) käydään läpi jokainen vaihe. Arvot, kuten esiasetus ja hyppyrajat, löydät [alueesi asetuksista](/guides/settings/). Kirjoita komennot USB:n kautta, esimerkiksi [sarjakonsolissa](/firmware/console/). Lista vastaa MeshCore-laiteohjelmiston versiota 1.19.0.

## Ennen kuin aloitat {#start}

- [ ] [Kattavuuskartat](/map/) tai [paikallinen ryhmäsi](/community/) kertovat,
      että alue tarvitsee toistimen. Katso [Tarvitsetko toistimen?](/repeater-guide/#need)
- [ ] Paikan omistaja on antanut luvan, ja pääset toistimelle
      huoltoa varten. Katso [Toistin talosi katolla](/guides/host-a-repeater/).
- [ ] Akku ja paneeli on mitoitettu talven pahimman kuukauden mukaan. Katso
      [Virran ja aurinkopaneelin mitoitus](/repeater-guide/#power).

## Pöydän ääressä, USB:n kautta {#usb}

- [ ] Kortilla on **Repeater**-laiteohjelmisto: `ver` näyttää sen version. Katso
      [Asenna se](/repeater-guide/#config).
- [ ] nRF52-kortilla komennon `get bootloader.ver` vastauksessa on `OTAFIX`.
      Katso [Päivitä se langattomasti](/repeater-guide/#update).
- [ ] `get radio` näyttää seutusi esiasetuksen.
- [ ] `get dutycycle` näyttää 10. Katso [Käyttöaste](/repeater-guide/#duty-cycle).
- [ ] `get tx` ja antennisi vahvistus pysyvät yhteensä 500 mW e.r.p.:n rajoissa. Katso
      [Teho: e.r.p. ja antennisi](/repeater-guide/#erp).
- [ ] Ylläpitäjän salasana ei ole enää `password`.
- [ ] `get guest.password` näyttää salasanan.
- [ ] `get name` näyttää nimen, jota paikallinen ryhmäsi käyttää toistimilleen.
- [ ] `get lat` ja `get lon` näyttävät asennuspaikan sijainnin.
- [ ] `get owner.info` kertoo, miten muut ylläpitäjät tavoittavat sinut.
- [ ] `region` näyttää seutusi alueet. `get flood.max.advert` ja
      `get flood.max.unscoped` näyttävät seudun hyppyrajat. Katso
      [Pidä liikenne vähäisenä](/guides/settings/#traffic).
- [ ] Olet tallentanut komennon `get prv.key` antaman yksityisen avaimen turvalliseen paikkaan.
- [ ] `clock` näyttää tämänhetkisen ajan UTC-aikana.
- [ ] Aurinkosähköllä `powersaving` näyttää `on`.

## Katolla {#roof}

- [ ] Antenni on kiinnitetty ennen kuin toistin saa virtaa.
- [ ] Antenni seisoo pystyssä mastossa, ylimpänä ja kaukana metallista. Katso
      [Asennus](/guides/antenna/#mounting).
- [ ] Jokainen ulkoliitin on tiivistetty, ja kaapelissa on tippasilmukka.
- [ ] Kotelo on suljettu, ja siinä on ilma- tai tyhjennysreikä. Katso
      [Laitteisto](/repeater-guide/#hardware).
- [ ] Laatikossa oleva tarra kertoo, miten sinut tavoittaa, ja siinä on linkki
      `meshcore-info.eu/found`. Se kertoo löytäjälle,
      [mikä laatikko on](/found-a-repeater/).

## Ennen kuin lähdet {#leave}

- [ ] Kauempaa katsottuna kumppanisovelluksesi tavoittaa toistimen sovelluksessa.
- [ ] Olet lähettänyt komennon `advert`, jotta koko meshin solmut kuulevat toistimesta.
- [ ] [Paikallinen ryhmäsi](/community/) tietää, että toistin on käytössä.
