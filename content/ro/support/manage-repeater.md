---
title: Administrează un repetor
lead: Te autentifici ca admin din aplicație și schimbi setările repetorului prin radio, fără să urci până la el. Câteva comenzi au nevoie de cablul USB.
description: 'Configurează de la distanță un repetor MeshCore: te autentifici ca admin din aplicație, îi schimbi setările prin mesh, îi potrivești ceasul și afli ce are nevoie de USB. Verificat cu firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-13'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Pagina aceasta se bazează pe firmware-ul MeshCore 1.19.0. Numele meniurilor pot
diferi puțin de la o versiune a aplicației la alta.

Un repetor nou îl configurezi mai întâi prin USB: presetarea, numele și parolele.
[Ghidul pentru repetor](/repeater-guide/#config) îți arată cum. După ce intră în
mesh, îl administrezi de oriunde ajunge mesh-ul.

## Autentificarea ca admin {#login}

1. Caută repetorul în contactele tale și deschide-l.
2. Autentifică-te cu parola de admin. Dacă nu răspunde, citește
   [cum ajungi la un repetor](/support/reach-repeater/).
3. Deschide-i setările sau linia de comandă, ca să scrii comenzi.

Pe Android și iOS, aplicația te pune să aștepți între cereri. Scapi de așteptare
dacă deblochezi administrarea de la distanță printr-o achiziție în aplicație.
Aplicațiile pentru Windows și macOS o au deja deblocată. Vezi
[aplicațiile MeshCore](/apps/#cost).

## Ce poți schimba {#settings}

Prin radio folosești aceleași comenzi ca prin USB. Acestea sunt cele de care ai
nevoie cel mai des:

| Ce | Comandă |
| --- | --- |
| Numele lui | `set name <name>` |
| Poziția lui | `set lat <degrees>` și `set lon <degrees>` |
| Ceasul lui, după ora de pe telefon | `clock sync` |
| Orele dintre anunțurile flood | `set flood.advert.interval <hours>` |
| Anunță-l acum | `advert` |
| Repornire | `reboot` |

**Folosește valorile din zona ta.** Zona ta poate avea alte valori decât cele
implicite, de exemplu orele dintre anunțuri. Pagina
[Setări recomandate](/guides/settings/) le dă pentru fiecare zonă, cu comenzile
gata de copiat. Partea ei despre [cum reduci traficul](/guides/settings/#traffic)
e valabilă pentru orice zonă.

**Potrivește ceasul din când în când.** Fără un modul de ceas, repetorul pierde
ora la fiecare pană de curent. Cu `clock sync` o iei de pe telefon.

**Actualizează-l prin radio.** Cu `start ota` pornești o actualizare de firmware
pe plăcile care o permit. Pașii sunt în [ghidul pentru repetor](/repeater-guide/#update).

## Ce necesită USB {#usb}

Unele comenzi merg doar prin USB, de exemplu `set freq` și resetarea la setările
din fabrică, `erase`. Dacă schimbi presetarea prin radio, poți pierde legătura:
repetorul nu mai aude atunci companionul tău. Schimbă presetarea prin USB.

Toate comenzile, cu ce face fiecare și valoarea implicită, sunt în
[comenzile CLI](/guides/cli/).
