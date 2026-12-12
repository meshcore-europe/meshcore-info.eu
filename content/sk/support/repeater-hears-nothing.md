---
title: Tvoj repeater nič nepočuje
lead: Tvoj repeater beží, no v jeho zozname sa neukáže žiadny uzol v okolí. Skontroluj predvoľbu, zosilnenie príjmu, anténu, šumové pozadie a rušenie, v tomto poradí.
description: Tvoj MeshCore repeater nič nepočuje? Skontroluj jeho rádiovú predvoľbu, zosilnenie príjmu, anténu, šumové pozadie a rušenie blízko jeho frekvencie, s príkazmi pre každý krok. Overené na firmvéri 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Táto stránka vychádza z firmvéru MeshCore 1.19.0. Príkazy zadávaš v
[sériovej konzole](/firmware/console/) cez USB alebo cez vzdialené prihlásenie z
tvojho companionu. Každý z nich vysvetľuje stránka [Príkazy CLI](/guides/cli/).

## 1. Zisti, čo repeater počuje {#check}

`neighbors` vypíše repeatery, ktoré počul priamo, podľa ich posledných 8 advertov.
`stats-radio` (len cez USB) ukáže šumové pozadie, poslednú silu signálu
a chyby príjmu.

## 2. Predvoľba zodpovedá tvojej oblasti {#preset}

```
get radio
```

Všetky 4 hodnoty (frekvencia, šírka pásma, spreading factor a coding rate) sa
musia zhodovať s predvoľbou v [nastaveniach pre tvoju oblasť](/guides/settings/).
Ak sa jedna líši, repeater nič nepočuje.

## 3. Zosilnenie príjmu je zapnuté {#rxgain}

```
get radio.rxgain
```

Výsledok má byť `on`. Ak si repeater aktualizoval na 1.14.1 alebo novší bez
vymazania flash pamäte, môže tam byť `off`. Zapneš ho príkazom `set radio.rxgain on`.

## 4. Anténa {#antenna}

Skontroluj, či je anténa pevne priskrutkovaná a je určená pre 868 MHz.
Over aj to, že jej kábel nie je pricviknutý ani mokrý. Konektory a straty v
kábli rozoberá [návod k anténam](/guides/antenna/).

## 5. Odčítaj šumové pozadie {#noise}

`stats-radio` ukáže šumové pozadie v dBm. Je to rádiový šum, ktorý tvoj
repeater počuje, keď nikto nevysiela. Nižšia hodnota znamená väčšie ticho.
Dňa 2. decembra 2026 namerala polovica z 1 543 observerov na
[MeshCore Analyzer](https://meshcore-analyzer.eu/#observers) -109 dBm alebo menej.
Najtichšia štvrtina mala -115 alebo menej, najhlučnejšia desatina -91 alebo viac.

- **-110 alebo menej:** tiché miesto. Ak repeater aj tak nič nepočuje,
  príčina je v krokoch 2 až 4.
- **Nad -100:** tvoj repeater je napoly hluchý. Každý dB nad -110 znamená,
  že uzol potrebuje o dB silnejší signál, aby sa k nemu dostal. Preto mu uniknú
  slabé uzly, ktoré tichý repeater počuje. Hľadaj silný vysielač blízko
  antény, napríklad stožiar mobilného operátora na tej istej streche. Potom
  vyskúšaj krok 6, a ak to nepomôže, filter.

**Vyber filter.** Filter medzi rádiom a anténou prepustí tvoje pásmo a zvyšok
zablokuje. Pre uzol s nízkym výkonom stačí malý SAW filter. Na stožiari s
anténami mobilných operátorov alebo nad menovitým výkonom SAW filtra použi
dutinový filter: má menšie straty a znesie niekoľko wattov. Oba typy porovnáva
[návod k anténam](/guides/antenna/#filters), ktorý uvádza aj to, čo si
overiť v datasheete.

Ak je tvoj repeater zároveň observer, na jeho stránke v MeshCore Analyzer
uvidíš graf šumového pozadia po hodinách. Pozadie, ktoré skáče v pevných hodinách,
ukazuje na vysielač, ktorý je v tých hodinách zapnutý.

## 6. Rušenie ohluší rádio {#agc}

Silný vysielač blízko frekvencie tvojho repeatera môže jeho rádio urobiť hluchým
voči slabým signálom. Pomôže, keď riadenie zosilnenia rádia resetuješ každých
pár sekúnd:

```
set agc.reset.interval 4
```

Hodnota je v sekundách a zaokrúhli sa nadol na násobok 4. `0` funkciu vypne,
čo je predvolené nastavenie.

**Stále si nevieš rady?** Opýtaj sa svojej [miestnej skupiny](/community/) alebo
pozri ďalšie [problémy](/support/).
