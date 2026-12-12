---
title: Tvůj repeater nic neslyší
lead: Tvůj repeater běží, ale v jeho seznamu se neobjevuje žádný uzel z okolí. Zkontroluj předvolbu, zesílený příjem, anténu, šumové pozadí a rušení, a to v tomto pořadí.
description: Tvůj MeshCore repeater nic neslyší? Zkontroluj jeho rádiovou předvolbu, zesílený příjem, anténu, šumové pozadí a rušení poblíž jeho frekvence. U každého kroku najdeš příslušné příkazy. Ověřeno na firmwaru 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Tato stránka vychází z firmwaru MeshCore 1.19.0. Příkazy zadáváš v
[sériové konzoli](/firmware/console/) přes USB, nebo přes vzdálené přihlášení ze
svého companionu. Každý z nich popisuje stránka [Příkazy CLI](/guides/cli/).

## 1. Zjisti, co repeater slyší {#check}

Příkaz `neighbors` vypíše repeatery, které tvůj repeater slyšel přímo, podle jejich posledních 8 advertů.
Příkaz `stats-radio` funguje jen přes USB. Ukáže šumové pozadí, sílu posledního signálu
a chyby při příjmu.

## 2. Předvolba odpovídá tvé oblasti {#preset}

```
get radio
```

Všechny 4 hodnoty, tedy frekvence, šířka pásma, spreading factor a coding rate, musí
odpovídat předvolbě v [nastavení pro tvou oblast](/guides/settings/). Pokud se
jedna liší, repeater nic neuslyší.

## 3. Zesílení příjmu je zapnuté {#rxgain}

```
get radio.rxgain
```

Výstup má být `on`. Pokud jsi repeater aktualizoval na 1.14.1 nebo novější bez smazání
flash paměti, může tam být `off`. Zapneš ho příkazem `set radio.rxgain on`.

## 4. Anténa {#antenna}

Zkontroluj, že je anténa pevně přišroubovaná a je určená pro 868 MHz. Ověř také, že její kabel
není přiskřípnutý ani mokrý. Konektory a ztráty v kabelu popisuje
[průvodce anténami](/guides/antenna/).

## 5. Odečti šumové pozadí {#noise}

Příkaz `stats-radio` ukáže šumové pozadí v dBm. Je to rádiový šum, který tvůj repeater
slyší, když nikdo nevysílá. Čím nižší hodnota, tím větší klid. Dne 2. prosince 2026 měla polovina
z 1543 observerů na [MeshCore Analyzeru](https://meshcore-analyzer.eu/#observers)
hodnotu -109 dBm nebo nižší. Nejtišší čtvrtina měla -115 nebo méně, nejhlučnější
desetina -91 nebo více.

- **-110 nebo nižší:** tiché stanoviště. Pokud repeater přesto nic neslyší,
  příčina je v krocích 2 až 4.
- **Nad -100:** tvůj repeater je napůl hluchý. Každý dB nad -110 znamená, že
  uzel potřebuje o dB silnější signál, aby se k repeateru dostal. Repeater proto nezachytí slabé uzly, které tichý repeater slyší. Hledej silný vysílač blízko
  antény, třeba stožár mobilního operátora na stejné střeše. Pak zkus krok 6,
  a pokud nepomůže, i filtr.

**Vyber filtr.** Filtr mezi rádiem a anténou propustí tvé pásmo a zbytek
zablokuje. Pro uzel s nízkým výkonem stačí malý SAW filtr. Na stožáru s anténami
mobilních operátorů, nebo nad jmenovitým výkonem SAW filtru, použij dutinový filtr:
má menší ztráty a snese několik wattů.
[Průvodce anténami](/guides/antenna/#filters) oba typy porovnává a uvádí,
co zkontrolovat v datasheetu.

Pokud je tvůj repeater zároveň observer, jeho stránka na MeshCore Analyzeru
zobrazuje graf šumového pozadí po hodinách. Když pozadí skáče v pevně daných hodinách, ukazuje to
na vysílač, který je v tu dobu zapnutý.

## 6. Rušení ohluší rádio {#agc}

Silný vysílač blízko frekvence tvého repeateru může jeho rádio ohlušit vůči
slabým signálům. Pomůže, když necháš řízení zisku rádia resetovat každých pár sekund:

```
set agc.reset.interval 4
```

Hodnota je v sekundách a zaokrouhlí se dolů na násobek 4. Hodnota `0` funkci vypne
a je výchozí.

**Pořád si nevíš rady?** Zeptej se své [místní skupiny](/community/), nebo se podívej na další
[problémy](/support/).
