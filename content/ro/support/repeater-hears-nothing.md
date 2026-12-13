---
title: Repetorul tău nu aude nimic
lead: Repetorul tău pornește și funcționează, dar niciun nod din apropiere nu apare în lista lui. Verifică presetarea, amplificarea la recepție, antena, zgomotul de fond și interferențele, în această ordine.
description: Repetorul MeshCore nu aude nimic? Verifică presetarea radio, amplificarea mărită la recepție, antena, zgomotul de fond și interferențele din jurul frecvenței, cu comenzile pentru fiecare pas. Verificat cu firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-13'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Pagina aceasta descrie firmware-ul MeshCore 1.19.0. Scrie comenzile în
[consola serială](/firmware/console/) prin USB sau printr-o conectare de la
distanță din companion-ul tău. Pagina [Comenzi CLI](/guides/cli/) explică
fiecare comandă.

## 1. Vezi ce aude {#check}

`neighbors` afișează repetoarele pe care le-a auzit direct, din ultimele 8 anunțuri.
`stats-radio`, doar prin USB, afișează zgomotul de fond, puterea ultimului
semnal și erorile de recepție.

## 2. Presetarea se potrivește cu zona ta {#preset}

```
get radio
```

Cele 4 valori trebuie să fie identice cu presetarea din
[setările pentru zona ta](/guides/settings/): frecvența, lățimea de bandă,
factorul de împrăștiere și rata de codare. Dacă una diferă, repetorul nu aude nimic.

## 3. Amplificarea mărită la recepție e pornită {#rxgain}

```
get radio.rxgain
```

Răspunsul trebuie să fie `on`. Dacă ai actualizat repetorul la 1.14.1 sau mai nou
fără să ștergi memoria flash, valoarea poate fi `off`. O pornești cu `set radio.rxgain on`.

## 4. Antena {#antenna}

Verifică dacă antena e bine înșurubată și potrivită pentru 868 MHz. Verifică și
dacă cablul ei nu e strivit sau ud. [Ghidul despre antene](/guides/antenna/)
tratează conectorii și pierderile din cablu.

## 5. Citește zgomotul de fond {#noise}

`stats-radio` afișează zgomotul de fond în dBm: zgomotul radio pe care repetorul
tău îl aude când nu transmite nimeni. O valoare mai mică înseamnă mai multă liniște.
Pe 2 decembrie 2026, jumătate dintre cei 1.543 de observatori din
[MeshCore Analyzer](https://meshcore-analyzer.eu/#observers) indicau -109 dBm sau mai puțin.
Sfertul cel mai liniștit indica -115 sau mai puțin, iar zecimea cea mai zgomotoasă -91 sau mai mult.

- **-110 sau mai puțin:** un loc liniștit. Dacă repetorul tot nu aude nimic,
  cauza e la pașii 2-4.
- **Peste -100:** repetorul tău e pe jumătate surd. Fiecare dB peste -110
  înseamnă că un nod are nevoie de un dB de semnal în plus ca să ajungă la el.
  De aceea ratează nodurile slabe pe care un repetor dintr-un loc liniștit le aude.
  Caută un emițător puternic lângă antenă, de exemplu un releu de telefonie
  mobilă pe același acoperiș. Apoi încearcă pasul 6, iar dacă nu ajută, un filtru.

**Alege filtrul.** Un filtru pus între radio și antenă lasă să treacă banda ta
și blochează restul. Pentru un nod de putere mică ajunge un filtru SAW mic.
Pe un stâlp cu antene de telefonie mobilă sau peste puterea nominală a filtrului
SAW, folosește un filtru cu cavitate: are pierderi mai mici și suportă câțiva wați.
[Ghidul despre antene](/guides/antenna/#filters) le compară pe cele două și îți
spune ce să verifici în fișa tehnică.

Dacă repetorul tău e și observator, pagina lui din MeshCore Analyzer îi arată
zgomotul de fond pe ore într-un grafic. Dacă zgomotul sare la ore fixe, asta indică
un emițător care funcționează la acele ore.

## 6. Interferențele asurzesc radioul {#agc}

Un emițător puternic aproape de frecvența repetorului tău poate face radioul
surd la semnalele slabe. Ajută dacă resetezi controlul amplificării la fiecare câteva secunde:

```
set agc.reset.interval 4
```

Valoarea e în secunde, rotunjită în jos la un multiplu de 4. `0` dezactivează resetarea,
iar aceasta e setarea implicită.

**Tot nu merge?** Întreabă [grupul tău local](/community/) sau vezi celelalte
[probleme](/support/).
