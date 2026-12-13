---
title: Ir-repeater tiegħek ma jisma' xejn
lead: Ir-repeater tiegħek qed jaħdem, iżda l-ebda node fil-qrib ma jidher fil-lista tiegħu. Iċċekkja l-preset, ir-receive gain, l-antenna, in-noise floor u l-interferenza, f'dik l-ordni.
description: Ir-repeater MeshCore tiegħek ma jisma' xejn? Iċċekkja l-preset tar-radju, il-boosted receive gain, l-antenna, in-noise floor u l-interferenza qrib il-frekwenza tiegħu, bil-kmandi għal kull pass. Ivverifikat mal-firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-13'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Din il-paġna ssegwi l-firmware MeshCore 1.19.0. Ikteb il-kmandi fis-[serial console](/firmware/console/) permezz tal-USB, jew permezz ta' remote login mill-companion tiegħek. Il-paġna tal-[kmandi CLI](/guides/cli/) tispjega kull wieħed.

## 1. Iċċekkja x'jisma' {#check}

`neighbors` juri r-repeaters li semgħa direttament, mill-aħħar 8 adverts tagħhom. `stats-radio`, permezz tal-USB biss, juri n-noise floor, l-aħħar saħħa tas-sinjal u l-iżbalji fir-riċeviment.

## 2. Il-preset jaqbel mal-inħawi tiegħek {#preset}

```
get radio
```

L-4 valuri huma l-frekwenza, il-bandwidth, l-ispreading factor u l-coding rate. Dawn iridu jaqblu mal-preset fl-[issettjar għall-inħawi tiegħek](/guides/settings/). Jekk wieħed minnhom ikun differenti, ir-repeater ma jisma' xejn.

## 3. Il-boosted receive gain mixgħul {#rxgain}

```
get radio.rxgain
```

Għandu juri `on`. Repeater aġġornat għal 1.14.1 jew aktar tard mingħajr ma tħassret il-flash jista' jkollu `off`. Ixgħlu b'`set radio.rxgain on`.

## 4. L-antenna {#antenna}

Iċċekkja li l-antenna hija invitata sew, li taqbel ma' 868 MHz, u li l-kejbil tagħha mhux mgħaffeġ jew imxarrab. Il-[gwida tal-antenna](/guides/antenna/) titkellem dwar il-connectors u t-telf fil-kejbil.

## 5. Aqra n-noise floor {#noise}

`stats-radio` juri n-noise floor f'dBm: il-ħoss tar-radju li jisma' r-repeater tiegħek meta ħadd ma jkun qed jittrażmetti. Iktar ma jkun baxx, iktar ikun kwiet. Fit-2 ta' Diċembru 2026, nofs il-1,543 observer fuq il-[MeshCore Analyzer](https://meshcore-analyzer.eu/#observers) qraw -109 dBm jew inqas. Il-kwart l-iktar kwiet qara -115 jew inqas, l-għaxar parti l-iktar storbjuża -91 jew aktar.

- **-110 jew inqas:** post kwiet. Jekk xorta ma jisma' xejn, il-kawża tinsab fil-passi 2 sa 4.
- **'Il fuq minn -100:** ir-repeater tiegħek nofsu trux. Kull dB 'il fuq minn -110 ifisser li node jeħtieġ dB sinjal iktar biex jilħqu. Għalhekk jitlef in-nodes dgħajfa li repeater kwiet jisma'. Fittex trażmettitur qawwi qrib l-antenna, bħal arblu tat-telefon ċellulari fuq l-istess bejt. Imbagħad ipprova l-pass 6, u filter jekk dan ma jgħinx.

**Agħżel il-filter.** Filter bejn ir-radju u l-antenna jgħaddi l-band tiegħek u jimblokka l-bqija. Filter SAW żgħir ikun biżżejjed għal node b'qawwa baxxa. Fuq arblu b'antenni tat-telefon ċellulari, jew 'il fuq mill-qawwa nominali tal-filter SAW, uża cavity filter: jitlef inqas u jiflaħ diversi watts. Il-[gwida tal-antenna](/guides/antenna/#filters) tqabbel it-tnejn u tgħid x'għandek tiċċekkja fid-datasheet.

Jekk ir-repeater tiegħek huwa wkoll observer, il-paġna tiegħu fuq il-MeshCore Analyzer turi n-noise floor tiegħu kull siegħa f'graff. Floor li jaqbeż f'ħinijiet fissi jindika trażmettitur li jinxtegħel f'dawk il-ħinijiet.

## 6. L-interferenza tagħmel ir-radju trux {#agc}

Trażmettitur qawwi qrib il-frekwenza tar-repeater tiegħek jista' jagħmel ir-radju tiegħu trux għal sinjali dgħajfa. Jgħin jekk terġa' tissettja l-gain control tar-radju kull ftit sekondi:

```
set agc.reset.interval 4
```

Il-valur huwa f'sekondi, imqarreb 'l isfel għal multiplu ta' 4. `0` jitfih, u dan huwa d-default.

**Għadek imwaħħal?** Staqsi lill-[grupp lokali tiegħek](/community/), jew ara l-[problemi](/support/) l-oħra.
