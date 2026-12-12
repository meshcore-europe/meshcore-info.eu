---
title: Kontrôlelist foar in repeater
lead: Kontrolearje dyn repeater foardat er omheech giet. Elke rigel neamt wat do kontrolearrest, it kommando dat it sjen lit en de gids dy't it útleit.
description: 'In kontrôlelist foar in MeshCore-repeater foardatsto him op in dak of mêst setst: wat do oer USB kontrolearrest, hoe''tsto him montearrest en de test foardatsto fuortgiest.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

In repeater op in dak is dreech te berikken, dus kontrolearje him wylst er noch
op dyn buro stiet. De [hantlieding foar repeaters](/repeater-guide/) leit elke
stap út. De wearden, lykas de preset en de hop-limiten, komme út de
[ynstellingen foar dyn gebiet](/guides/settings/). Typ de kommando's fia USB,
bygelyks yn de [seriële konsole](/firmware/console/). Dizze list giet út fan
MeshCore firmware 1.19.0.

## Foardatsto begjinst {#start}

- [ ] De [dekkingskaarten](/map/) of dyn [pleatslike groep](/community/) sizze
      dat it gebiet in repeater nedich hat. Sjoch [Hasto der ien nedich?](/repeater-guide/#need)
- [ ] De eigner fan it plak hat ynstimd, en do kinst foar ûnderhâld
      by de repeater komme. Sjoch [In repeater op dyn gebou](/guides/host-a-repeater/).
- [ ] De accu en it paniel binne berekkene op de slimste wintermoanne. Sjoch
      [Stroom en sinnepanielen berekkenje](/repeater-guide/#power).

## Oan dyn buro, fia USB {#usb}

- [ ] Op it board draait de **Repeater**-firmware: `ver` lit de ferzje sjen. Sjoch
      [Stel him yn](/repeater-guide/#config).
- [ ] Op in nRF52-board stiet `OTAFIX` yn it antwurd op `get bootloader.ver`.
      Sjoch [Wurkje him by oer de loft](/repeater-guide/#update).
- [ ] `get radio` lit de preset fan dyn gebiet sjen.
- [ ] `get dutycycle` lit 10 sjen. Sjoch [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] `get tx` plus de gain fan dyn antenne bliuwt binnen 500 mW e.r.p. Sjoch
      [Fermogen: e.r.p. en dyn antenne](/repeater-guide/#erp).
- [ ] It admin-wachtwurd is net mear `password`.
- [ ] `get guest.password` lit in wachtwurd sjen.
- [ ] `get name` lit de namme sjen dy't dyn pleatslike groep foar har repeaters
      brûkt.
- [ ] `get lat` en `get lon` litte de posysje fan it plak sjen.
- [ ] `get owner.info` lit sjen hoe't oare behearders dy berikke.
- [ ] `region` lit de regio's fan dyn gebiet sjen. `get flood.max.advert` en
      `get flood.max.unscoped` litte de hop-limiten fan it gebiet sjen. Sjoch
      [Hâld it ferkear leech](/guides/settings/#traffic).
- [ ] Do hast de privee kaai út `get prv.key` op in feilich plak bewarre.
- [ ] `clock` lit de aktuele tiid sjen, yn UTC.
- [ ] Op sinnestroom lit `powersaving` de wearde `on` sjen.

## Op it dak {#roof}

- [ ] De antenne sit fêst foardat de repeater stroom krijt.
- [ ] De antenne stiet rjocht oerein boppe op de mêst, fuort fan metaal. Sjoch
      [Montearje](/guides/antenna/#mounting).
- [ ] Elke connector bûten is ôfdicht, en de kabel hat in driplus.
- [ ] De behuzing is ticht, mei in fentilaasje- of ôfwetteringsgatsje. Sjoch
      [Hardware](/repeater-guide/#hardware).
- [ ] In label op it kastje seit hoe't minsken dy berikke, mei de keppeling
      `meshcore-info.eu/found`. Dêr lêst in finder
      [wat it kastje is](/found-a-repeater/).

## Foardatsto fuortgiest {#leave}

- [ ] Op ôfstân berikt dyn companion de repeater yn de app.
- [ ] Do hast `advert` stjoerd, sadat nodes yn de hiele mesh de repeater kennen leare.
- [ ] Dyn [pleatslike groep](/community/) wit dat er draait.
