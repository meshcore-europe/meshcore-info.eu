---
title: Tvoj repetitor ništa ne čuje
lead: Tvoj repetitor radi, ali nijedan čvor u blizini se ne pojavljuje na njegovoj listi. Proveri preset, pojačanje prijema, antenu, nivo šuma i smetnje, tim redosledom.
description: MeshCore repetitor ništa ne čuje? Proveri njegov radio preset, pojačano pojačanje prijema, antenu, nivo šuma i smetnje blizu njegove frekvencije, uz komande za svaku stavku. Provereno na firmveru 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Ova stranica prati MeshCore firmver 1.19.0. Komande kucaš u
[serijskoj konzoli](/firmware/console/) preko USB-a ili preko udaljene prijave sa svog
companion uređaja. Stranica [CLI komande](/guides/cli/) objašnjava svaku od njih.

## 1. Proveri šta repetitor čuje {#check}

`neighbors` prikazuje repetitore koje je čuo direktno, na osnovu njihovih poslednjih 8 adverta.
`stats-radio`, samo preko USB-a, prikazuje nivo šuma, poslednju jačinu signala
i greške pri prijemu.

## 2. Preset odgovara tvojoj oblasti {#preset}

```
get radio
```

Sve 4 vrednosti (frekvencija, širina opsega, spreading factor i coding rate) moraju
da se poklapaju sa presetom u [podešavanjima za tvoju oblast](/guides/settings/). Ako se
neka razlikuje, repetitor ništa ne čuje.

## 3. Povećano pojačanje prijema je uključeno {#rxgain}

```
get radio.rxgain
```

Odgovor treba da bude `on`. Repetitor koji je ažuriran na 1.14.1 ili noviji bez brisanja
flash memorije može da ima vrednost `off`. Uključi ga komandom `set radio.rxgain on`.

## 4. Antena {#antenna}

Proveri da li je antena čvrsto zavrnuta i da li je za 868 MHz. Proveri i da njen kabl
nije zgnječen ili mokar. [Vodič za antene](/guides/antenna/) piše o konektorima i
gubicima u kablu.

## 5. Očitaj nivo šuma {#noise}

`stats-radio` prikazuje nivo šuma u dBm: radio šum koji tvoj repetitor
čuje kad niko ne emituje. Što je vrednost niža, to je tiše. Dana 2. decembra 2026. polovina
od 1.543 observera na [MeshCore Analyzeru](https://meshcore-analyzer.eu/#observers)
imala je -109 dBm ili niže. Najtiša četvrtina imala je -115 ili niže, najbučnija
desetina -91 ili više.

- **-110 ili niže:** tiha lokacija. Ako repetitor i dalje ništa ne čuje,
  uzrok je u koracima od 2 do 4.
- **Iznad -100:** tvoj repetitor je napola gluv. Svaki dB iznad -110 znači da
  čvoru treba signal jači za jedan dB da bi do njega stigao. Zato ne čuje slabe čvorove koje
  tihi repetitor čuje. Potraži jak predajnik blizu
  antene, na primer baznu stanicu mobilne mreže na istom krovu. Zatim probaj korak 6,
  a ako to ne pomogne, filter.

**Izaberi filter.** Filter između radija i antene propušta tvoj
opseg i blokira ostalo. Mali SAW filter je dovoljan za čvor male
snage. Na stubu sa antenama mobilne mreže, ili kad snaga prelazi nazivnu snagu SAW filtera,
koristi cavity filter: ima manje gubitke i podnosi nekoliko vati.
[Vodič za antene](/guides/antenna/#filters) poredi ta dva filtera i kaže
šta da proveriš u datasheetu.

Ako je tvoj repetitor i observer, njegova stranica na MeshCore Analyzeru
prikazuje grafikon nivoa šuma po satu. Ako nivo skače u tačno određenim satima, to ukazuje na
predajnik koji radi baš tada.

## 6. Smetnje zaglušuju radio {#agc}

Jak predajnik blizu frekvencije tvog repetitora može da zagluši njegov radio, pa ne čuje
slabe signale. Pomaže ako na svakih nekoliko sekundi resetuješ kontrolu pojačanja radija:

```
set agc.reset.interval 4
```

Vrednost je u sekundama i zaokružuje se naniže na umnožak broja 4. Vrednost `0` je isključuje,
i to je podrazumevano podešavanje.

**I dalje ne ide?** Pitaj svoju [lokalnu grupu](/community/) ili pogledaj ostale
[probleme](/support/).
