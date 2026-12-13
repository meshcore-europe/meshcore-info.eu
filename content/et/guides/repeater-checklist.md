---
title: Repiitri kontrollnimekiri
lead: Kontrolli oma repiiter üle enne, kui see üles läheb. Igal real on kirjas, mida kontrollida, milline käsk seda näitab ja milline juhend seda selgitab.
description: 'MeshCore repiitri kontrollnimekiri enne katusele või mastile paigaldamist: mida USB kaudu kontrollida, kuidas seda kinnitada ja milline test teha enne lahkumist.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Katusel olevale repiitrile on raske ligi pääseda, seega kontrolli seda siis, kui see on veel sinu laual. [Repiitri juhend](/repeater-guide/) selgitab iga sammu. Väärtused, näiteks eelseadistuse ja hüpete piirangud, leiad [oma piirkonna seadetest](/guides/settings/). Sisesta käsud USB kaudu, näiteks [jadakonsoolis](/firmware/console/). See loend põhineb MeshCore püsivara versioonil 1.19.0.

## Enne alustamist {#start}

- [ ] [Levialakaardid](/map/) või sinu [kohalik grupp](/community/) näitavad, et
      see ala vajab repiitrit. Vaata [Kas sul on seda vaja?](/repeater-guide/#need)
- [ ] Koha omanik on nõusoleku andnud ja sa pääsed repiitri juurde hooldust tegema.
      Vaata [Repiiter sinu hoonel](/guides/host-a-repeater/).
- [ ] Aku ja paneeli suurus on arvestatud kõige halvema talvekuu järgi. Vaata
      [Toite ja päikesepaneeli dimensioneerimine](/repeater-guide/#power).

## Laua taga, USB kaudu {#usb}

- [ ] Plaadil töötab **Repeater** püsivara: `ver` näitab selle versiooni. Vaata
      [Seadista see](/repeater-guide/#config).
- [ ] nRF52 plaadil on käsu `get bootloader.ver` vastuses `OTAFIX`. Vaata
      [Uuenda seda õhu kaudu](/repeater-guide/#update).
- [ ] `get radio` näitab sinu piirkonna eelseadistust.
- [ ] `get dutycycle` näitab väärtust 10. Vaata [Töötsükkel](/repeater-guide/#duty-cycle).
- [ ] `get tx` koos sinu antenni võimendusega jääb 500 mW e.r.p. piiresse. Vaata
      [Võimsus: e.r.p. ja sinu antenn](/repeater-guide/#erp).
- [ ] Administraatori parool ei ole enam `password`.
- [ ] `get guest.password` näitab parooli.
- [ ] `get name` näitab nime, mida sinu kohalik grupp oma repiitrite jaoks kasutab.
- [ ] `get lat` ja `get lon` näitavad paigalduskoha asukohta.
- [ ] `get owner.info` näitab, kuidas teised haldajad sinuga ühendust saavad.
- [ ] `region` näitab sinu ala piirkondi. `get flood.max.advert` ja
      `get flood.max.unscoped` näitavad selle hüpete piire. Vaata
      [Hoia liiklus väikesena](/guides/settings/#traffic).
- [ ] Oled käsuga `get prv.key` saadud privaatvõtme turvalisse kohta salvestanud.
- [ ] `clock` näitab praegust aega UTC järgi.
- [ ] Päikesetoitel näitab `powersaving` väärtust `on`.

## Katusel {#roof}

- [ ] Antenn on paigaldatud enne, kui repiiter toite saab.
- [ ] Antenn seisab püsti masti tipus, metallist eemal. Vaata
      [Paigaldus](/guides/antenna/#mounting).
- [ ] Iga välispistik on tihendatud ja kaablil on tilgaaas.
- [ ] Korpus on suletud ning sellel on õhutus- või äravooluava. Vaata
      [Riistvara](/repeater-guide/#hardware).
- [ ] Karbil on silt, millel on kirjas, kuidas sinuga ühendust saada, ja link
      `meshcore-info.eu/found`. See selgitab leidjale,
      [mis karbiga on tegu](/found-a-repeater/).

## Enne lahkumist {#leave}

- [ ] Su companion jõuab rakenduses repiitrini ka eemalt.
- [ ] Oled saatnud käsu `advert`, et sõlmed üle kogu võrgu repiitrist teada saaksid.
- [ ] Sinu [kohalik grupp](/community/) teab, et repiiter töötab.
