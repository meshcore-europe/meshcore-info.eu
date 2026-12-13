---
title: Sinu repiiter ei kuule midagi
lead: Sinu repiiter töötab, aga ühtegi lähedal asuvat sõlme selle loendis ei ole. Kontrolli eelseadistust, vastuvõtu võimendust, antenni, mürataset ja häireid, just selles järjekorras.
description: MeshCore'i repiiter ei kuule midagi? Kontrolli raadio eelseadistust, võimendatud vastuvõttu, antenni, mürataset ja häireid sageduse lähedal. Igaühe jaoks on toodud käsud. Kontrollitud püsivara 1.19.0 põhjal.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

See leht põhineb MeshCore'i püsivaral 1.19.0. Sisesta käsud
[jadakonsoolis](/firmware/console/) USB kaudu või kaugsisselogimisega oma
companionist. Leht [CLI käsud](/guides/cli/) selgitab iga käsku.

## 1. Kontrolli, mida repiiter kuuleb {#check}

`neighbors` loetleb repiitrid, mida sinu repiiter kuulis otse, nende viimase 8 kuulutuse põhjal.
`stats-radio` töötab ainult USB kaudu. See näitab mürataset, viimase signaali tugevust
ja vastuvõtuvigu.

## 2. Eelseadistus vastab sinu piirkonnale {#preset}

```
get radio
```

4 väärtust on sagedus, ribalaius, laotustegur ja kodeerimiskiirus. Need peavad
vastama eelseadistusele [sinu piirkonna seadetes](/guides/settings/). Kui üks
neist erineb, ei kuule repiiter midagi.

## 3. Võimendatud vastuvõtt on sees {#rxgain}

```
get radio.rxgain
```

Vastus peaks olema `on`. Kui uuendasid repiitri versioonile 1.14.1 või uuemale
välkmälu kustutamata, võib see olla `off`. Lülita see sisse käsuga `set radio.rxgain on`.

## 4. Antenn {#antenna}

Kontrolli, et antenn on kindlalt kinni keeratud ja sobib 868 MHz jaoks. Vaata ka,
et selle kaabel pole muljutud ega märg. [Antennijuhend](/guides/antenna/) käsitleb
pistikuid ja kaablikadusid.

## 5. Loe mürataset {#noise}

`stats-radio` näitab mürataset dBm-des. See on raadiomüra, mida sinu repiiter
kuuleb, kui keegi ei saada. Mida madalam, seda vaiksem. 2. detsembril 2026 näitas
pool [MeshCore Analyzeri](https://meshcore-analyzer.eu/#observers) 1,543 vaatlejast
-109 dBm või vähem. Vaikseim veerand näitas -115 või vähem, mürarikkaim kümnendik
-91 või rohkem.

- **-110 või vähem:** vaikne asukoht. Kui repiiter ikka midagi ei kuule, on
  põhjus sammudes 2 kuni 4.
- **Üle -100:** sinu repiiter on poolkurt. Iga dB üle -110 tähendab, et sõlm
  vajab repiitrini jõudmiseks ühe dB võrra tugevamat signaali. Nii jäävad sellel
  kuulmata nõrgad sõlmed, mida vaikne repiiter kuuleb. Otsi antenni lähedalt
  tugevat saatjat, näiteks mobiilsidemasti samal katusel. Seejärel proovi sammu 6
  ja kui see ei aita, siis filtrit.

**Vali filter.** Raadio ja antenni vahel olev filter laseb sinu sagedusala läbi
ja blokeerib ülejäänu. Väikese võimsusega sõlmele piisab väikesest SAW-filtrist.
Mobiilsideantennidega mastis või SAW-filtri nimivõimsusest suurema võimsuse
korral kasuta õõnsusfiltrit: sellel on väiksemad kaod ja see talub mitut vatti.
[Antennijuhend](/guides/antenna/#filters) võrdleb neid kahte ja ütleb, mida
andmelehelt kontrollida.

Kui sinu repiiter on ka vaatleja, näitab selle leht MeshCore Analyzeris
mürataset tunni kaupa graafikul. Kui müratase hüppab kindlatel kellaaegadel,
viitab see saatjale, mis on neil kellaaegadel sees.

## 6. Häired teevad raadio kurdiks {#agc}

Tugev saatja sinu repiitri sageduse lähedal võib teha selle raadio nõrkade
signaalide suhtes kurdiks. Aitab, kui lähtestad raadio võimenduse juhtimise
iga paari sekundi järel:

```
set agc.reset.interval 4
```

Väärtus on sekundites ja see ümardatakse alla 4 kordseks. `0` lülitab selle välja,
see on ka vaikeväärtus.

**Ikka ei õnnestu?** Küsi oma [kohalikult grupilt](/community/) või vaata teisi
[probleeme](/support/).
