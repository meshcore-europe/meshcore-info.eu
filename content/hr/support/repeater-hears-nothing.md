---
title: Tvoj repetitor ne čuje ništa
lead: Tvoj repetitor radi, ali u njegovom popisu ne vidiš nijedan čvor iz blizine. Provjeri preset, pojačanje prijema, antenu, razinu šuma i smetnje, tim redom.
description: Tvoj MeshCore repetitor ne čuje ništa? Provjeri radijski preset, pojačano pojačanje prijema, antenu, razinu šuma i smetnje blizu njegove frekvencije, uz naredbe za svaki korak. Provjereno s firmwareom 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Ova stranica odnosi se na MeshCore firmware 1.19.0. Naredbe upisuješ u
[serijsku konzolu](/firmware/console/) preko USB-a ili preko udaljene prijave sa
svog companiona. Na stranici [CLI naredbe](/guides/cli/) objašnjena je svaka od njih.

## 1. Provjeri što repetitor čuje {#check}

`neighbors` ispisuje repetitore koje je čuo izravno, na temelju njihovih zadnjih 8 adverta.
`stats-radio` radi samo preko USB-a. Prikazuje razinu šuma, zadnju jačinu signala
i greške pri prijemu.

## 2. Preset odgovara tvom području {#preset}

```
get radio
```

Sve 4 vrijednosti (frekvencija, širina pojasa, faktor širenja i stopa kodiranja) moraju
odgovarati presetu u [postavkama za tvoje područje](/guides/settings/). Ako se
ijedna razlikuje, repetitor ne čuje ništa.

## 3. Pojačani prijem je uključen {#rxgain}

```
get radio.rxgain
```

Odgovor treba biti `on`. Ako si repetitor ažurirao na 1.14.1 ili noviji bez brisanja
flasha, postavka može biti `off`. Uključi je naredbom `set radio.rxgain on`.

## 4. Antena {#antenna}

Provjeri je li antena čvrsto zavijena i je li namijenjena za 868 MHz. Provjeri i da kabel
nije zgnječen ili mokar. U [vodiču za antene](/guides/antenna/) opisani su konektori i
gubici u kabelu.

## 5. Očitaj razinu šuma {#noise}

`stats-radio` prikazuje razinu šuma u dBm: radijski šum koji tvoj repetitor
čuje kad nitko ne odašilje. Što je vrijednost niža, to je tiše. Dana 2. prosinca 2026. polovica
od 1543 observera na [MeshCore Analyzeru](https://meshcore-analyzer.eu/#observers)
očitala je -109 dBm ili niže. Najtiša četvrtina očitala je -115 ili niže, najbučnija
desetina -91 ili više.

- **-110 ili niže:** tiha lokacija. Ako repetitor i dalje ništa ne čuje,
  uzrok je u koracima 2 do 4.
- **Iznad -100:** tvoj repetitor je napola gluh. Svaki dB iznad -110 znači da
  čvoru treba dB jači signal da do njega dopre. Zato propušta slabe čvorove koje
  tihi repetitor čuje. Potraži jak odašiljač blizu
  antene, primjerice bazną stanicu mobilne mreže na istom krovu. Zatim isprobaj korak 6,
  a ako to ne pomogne, filtar.

**Odaberi filtar.** Filtar između radija i antene propušta tvoj
pojas, a ostalo blokira. Za čvor male snage dovoljan je mali SAW filtar. Na stupu s
antenama mobilne mreže ili iznad nazivne snage SAW filtra koristi šupljinski filtar:
ima manje gubitke i podnosi nekoliko vata.
[Vodič za antene](/guides/antenna/#filters) uspoređuje ta dva filtra i navodi
što trebaš provjeriti u tehničkom listu.

Ako je tvoj repetitor ujedno i observer, njegova stranica na MeshCore Analyzeru
prikazuje razinu šuma po satu. Ako razina skače uvijek u iste sate, to upućuje
na odašiljač koji radi u tim satima.

## 6. Smetnje zaglušuju radio {#agc}

Jak odašiljač blizu frekvencije tvog repetitora može mu radio učiniti gluhim
za slabe signale. Pomaže ako svakih nekoliko sekundi resetiraš regulaciju pojačanja radija:

```
set agc.reset.interval 4
```

Vrijednost je u sekundama i zaokružuje se naniže na višekratnik broja 4. `0` je isključuje,
i to je zadana postavka.

**I dalje ne ide?** Pitaj svoju [lokalnu grupu](/community/) ili pogledaj ostale
[probleme](/support/).
