---
title: Schimbă-ți cheia
lead: Cheia publică este identitatea nodului tău. Dă-i unui repetor o cheie cu un prefix liber sau mută cheia companionului tău pe o placă nouă.
description: 'Schimbă cheia publică a unui nod MeshCore: setezi o cheie nouă pe un repetor prin USB sau imporți o cheie în companion din aplicație. Află și ce se schimbă pentru contactele tale. Verificat cu firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-13'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Această pagină se bazează pe firmware-ul MeshCore 1.19.0. Numele meniurilor
pot diferi puțin de la o versiune a aplicației la alta.

Fiecare nod are o cheie privată și o cheie publică. Ele se generează aleatoriu
când îl flashezi prima dată. Cheia publică este identitatea lui: contactele îl
recunosc după această cheie. O rută identifică un repetor prin primii octeți ai
cheii, adică *prefixul*.

**Pentru toți ceilalți, o cheie nouă înseamnă un nod nou.** Contactele care
știau cheia veche nu te mai pot contacta. După schimbare, trimite un anunț
flood, ca să te poată adăuga din nou.

## Generează o cheie {#make}

Cu [Generează o cheie](/guides/keygen/) creezi o cheie în browser, cu un
prefix ales de tine. Alege unul pe care nu-l folosește niciun repetor din
apropiere.

## Pe un repetor sau room server {#repeater}

Prin USB, în [consola serială](/firmware/console/):

1. Cu `get prv.key` vezi cheia privată actuală. Păstreaz-o într-un loc sigur.
2. Cu `set prv.key <key>` setezi cheia nouă.
3. Cu `reboot` aplici cheia nouă.

## Pe companion {#companion}

Înainte să schimbi ceva, exportă din aplicație cheia privată a companionului.
Apoi importă cheia nouă din setările aplicației.

Cu aceiași pași îți muți identitatea pe o placă nouă: exporți cheia din
companionul vechi și o imporți în cel nou. Contactele tale te pot contacta
apoi ca înainte.

## Păstrează-ți cheia în siguranță {#safe}

Oricine are cheia ta privată poate trimite mesaje în numele tău. Nu o
împărtăși nimănui și nu o lăsa să apară într-o captură de ecran.
