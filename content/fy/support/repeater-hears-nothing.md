---
title: Dyn repeater heart neat
lead: Dyn repeater draait, mar gjin inkelde node yn 'e buert stiet yn syn list. Kontrolearje de preset, de ûntfangstfersterking, de antenne, de rûsflier en steuring, yn dy folchoarder.
description: Heart dyn MeshCore-repeater neat? Kontrolearje de radiopreset, de fersterke ûntfangstfersterking, de antenne, de rûsflier en steuring by de frekwinsje, mei de kommando's foar elke stap. Kontrolearre mei firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Dizze side giet út fan MeshCore-firmware 1.19.0. Typ de kommando's yn de
[seriële konsole](/firmware/console/) oer USB, of fia in remote login fan dyn
companion út. Op de side [CLI-kommando's](/guides/cli/) stiet útlein wat elk
kommando docht.

## 1. Sjoch wat er heart {#check}

`neighbors` lit de repeaters sjen dy't dyn repeater streekrjocht heard hat,
op grûn fan harren lêste 8 adverts. `stats-radio` wurket allinne oer USB. It
lit de rûsflier, de lêste sinjaalsterkte en de ûntfangstflaters sjen.

## 2. De preset past by dyn regio {#preset}

```
get radio
```

De 4 wearden moatte oerienkomme mei de preset yn de
[ynstellings foar dyn regio](/guides/settings/): frekwinsje, bânbreedte,
spreading factor en coding rate. Wykt der ien ôf, dan heart de repeater neat.

## 3. De ekstra ûntfangstfersterking stiet oan {#rxgain}

```
get radio.rxgain
```

Dêr moat `on` stean. In repeater dy't sûnder de flash te wiskjen bywurke is
nei 1.14.1 of letter, kin dêr `off` hawwe. Set it oan mei `set radio.rxgain on`.

## 4. De antenne {#antenna}

Kontrolearje oft de antenne stevich fêstdraaid is en by 868 MHz past.
Kontrolearje ek oft de kabel net plet of wiet is. Yn de
[antennegids](/guides/antenna/) stiet mear oer konnektors en kabelferlies.

## 5. Lês de rûsflier ôf {#noise}

`stats-radio` lit de rûsflier yn dBm sjen: de radiorûs dy't dyn repeater
heart as nimmen útstjoert. Leger is stiller. Op 2 desimber 2026 hie de helte
fan de 1.543 observers op de [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
in wearde fan -109 dBm of leger. It stilste kwart siet op -115 of leger, it
lûdste tsiende part op -91 of heger.

- **-110 of leger:** in stil plak. Heart er dan dochs neat, dan sit de
  oarsaak yn stap 2 oant 4.
- **Boppe -100:** dyn repeater is heal dôf. Eltse dB boppe -110 betsjut dat
  in node in dB mear sinjaal nedich hat om him te berikken. Sa mist er de
  swakke nodes dy't in stille repeater wol heart. Sykje nei in sterke
  stjoerder by de antenne, lykas in mast foar mobile telefony op itselde dak.
  Besykje dan stap 6, en in filter as dat net helpt.

**Kies it filter.** In filter tusken de radio en de antenne lit dyn bân troch
en hâldt de rest tsjin. Foar in node op leech fermogen is in lyts SAW-filter
genôch. Sit de node op in mast mei antennes foar mobile telefony, of boppe it
fermogen dat it SAW-filter oankin, brûk dan in cavity-filter: dat ferliest
minder en kin ferskate watt ferneare. Yn de
[antennegids](/guides/antenna/#filters) wurde de twa fergelike, en dêr stiet
wat do yn it datasheet neigean moatst.

As dyn repeater ek in observer is, dan lit syn side op de MeshCore Analyzer de
rûsflier per oere yn in grafyk sjen. Springt de flier op fêste oeren omheech,
dan wiist dat op in stjoerder dy't op dy oeren oan stiet.

## 6. Steuring makket de radio dôf {#agc}

In sterke stjoerder by de frekwinsje fan dyn repeater kin de radio dôf meitsje
foar swakke sinjalen. It helpt om de fersterkingsregeling fan de radio elke
pear sekonden te resetten:

```
set agc.reset.interval 4
```

De wearde is yn sekonden en wurdt nei ûnderen ôfrûne op in mearfâld fan 4.
`0` set it út, en dat is de standertynstelling.

**Komsto der noch net út?** Freegje it oan dyn [lokale groep](/community/), of
sjoch by de oare [problemen](/support/).
