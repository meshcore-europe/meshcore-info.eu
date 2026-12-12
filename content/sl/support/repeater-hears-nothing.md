---
title: Tvoj repetitor ne sliši ničesar
lead: Tvoj repetitor deluje, a na njegovem seznamu se ne pokaže nobeno vozlišče v bližini. Po vrsti preveri prednastavitev, ojačanje sprejema, anteno, raven šuma in motnje.
description: Tvoj MeshCore repetitor ne sliši ničesar? Preveri radijsko prednastavitev, povečano ojačanje sprejema, anteno, raven šuma in motnje blizu njegove frekvence, z ukazi za vsak korak. Preverjeno z vdelano programsko opremo 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Ta stran velja za vdelano programsko opremo MeshCore 1.19.0. Ukaze vtipkaj v
[serijsko konzolo](/firmware/console/) prek USB ali prek oddaljene prijave iz
svoje naprave companion. Na strani [Ukazi CLI](/guides/cli/) je razložen vsak ukaz.

## 1. Preveri, kaj sliši {#check}

`neighbors` izpiše repetitorje, ki jih je repetitor slišal neposredno, iz njihovih zadnjih 8 najav.
`stats-radio` deluje samo prek USB. Pokaže raven šuma, zadnjo moč signala
in napake pri sprejemu.

## 2. Prednastavitev ustreza tvojemu območju {#preset}

```
get radio
```

Vse 4 vrednosti, torej frekvenca, pasovna širina, faktor razširjanja in kodno razmerje, se morajo
ujemati s prednastavitvijo v [nastavitvah za tvoje območje](/guides/settings/). Če se
ena razlikuje, repetitor ne sliši ničesar.

## 3. Povečano ojačanje sprejema je vklopljeno {#rxgain}

```
get radio.rxgain
```

Izpis mora biti `on`. Če si repetitor posodobil na različico 1.14.1 ali novejšo brez brisanja
pomnilnika flash, je lahko nastavitev `off`. Vklopi jo z `set radio.rxgain on`.

## 4. Antena {#antenna}

Preveri, ali je antena trdno privita in ali je primerna za 868 MHz. Preveri tudi, da kabel
ni stisnjen ali moker. [Vodnik po antenah](/guides/antenna/) opisuje priključke in
izgube v kablu.

## 5. Odčitaj raven šuma {#noise}

`stats-radio` pokaže raven šuma v dBm. To je radijski šum, ki ga tvoj repetitor
sliši, ko nihče ne oddaja. Nižja vrednost pomeni manj šuma. 2. decembra 2026 je polovica
od 1.543 opazovalcev v orodju [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
izmerila -109 dBm ali manj. Najtišja četrtina je izmerila -115 ali manj, najglasnejša
desetina -91 ali več.

- **-110 ali manj:** tiha lokacija. Če repetitor kljub temu ne sliši ničesar, je
  vzrok v korakih od 2 do 4.
- **Nad -100:** tvoj repetitor je napol gluh. Vsak dB nad -110 pomeni, da
  vozlišče potrebuje za en dB močnejši signal, da ga doseže. Zato zgreši šibka vozlišča, ki jih tihi
  repetitor sliši. Poišči močan oddajnik blizu
  antene, na primer bazno postajo mobilne telefonije na isti strehi. Nato poskusi korak 6
  in, če to ne pomaga, filter.

**Izberi filter.** Filter med radiem in anteno prepušča tvoj
pas in blokira vse drugo. Za vozlišče z nizko močjo zadošča majhen filter SAW. Na
antenskem drogu z antenami mobilne telefonije ali nad nazivno močjo filtra SAW
uporabi votlinski filter: ima manjše izgube in prenese več vatov.
[Vodnik po antenah](/guides/antenna/#filters) primerja oba in pove,
kaj preveriti v podatkovnem listu.

Če je tvoj repetitor tudi opazovalec, njegova stran v orodju MeshCore Analyzer
prikazuje raven šuma po urah. Če raven skoči ob stalnih urah, to kaže na
oddajnik, ki je vklopljen ob teh urah.

## 6. Motnje oglušijo radio {#agc}

Močan oddajnik blizu frekvence tvojega repetitorja lahko povzroči, da njegov radio ne sliši
šibkih signalov. Pomaga, če krmiljenje ojačanja radia ponastaviš vsakih nekaj sekund:

```
set agc.reset.interval 4
```

Vrednost je v sekundah in se zaokroži navzdol na večkratnik 4. `0` funkcijo izklopi,
to je privzeta nastavitev.

**Še vedno ne gre?** Vprašaj svojo [lokalno skupino](/community/) ali si oglej druge
[težave](/support/).
