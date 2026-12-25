---
title: Aplicația nu găsește nodul sau pierde legătura cu el
lead: 'Aplicația MeshCore nu vede nodul prin Bluetooth, asocierea eșuează sau conexiunea se tot întrerupe. Verifică întâi firmware-ul: aceasta este cauza cea mai frecventă.'
description: Aplicația MeshCore nu găsește nodul prin Bluetooth? Verifică firmware-ul instalat, codul de asociere, asocierea veche din telefon și modul de recuperare. Verificat cu firmware-ul 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Pagina aceasta se bazează pe firmware-ul MeshCore 1.19.0.

## 1. Verifică dacă ai flashat companion Bluetooth {#firmware}

Doar firmware-ul companion pentru Bluetooth comunică cu aplicația prin Bluetooth.

- **Companion USB** funcționează doar prin cablu.
- **Repetorul și room server-ul** nu au deloc Bluetooth. Te conectezi la ele
  prin mesh, de pe companionul tău, sau prin USB în
  [consola serială](/firmware/console/).

Instalează din nou firmware-ul cu [flasher-ul](/firmware/flasher/) și alege
companionul pentru Bluetooth.

## 2. Codul de asociere {#pin}

Aplicația îți cere un PIN. Pe o placă cu ecran, îl vezi afișat. Fără ecran,
codul implicit este `123456`.

## 3. Asocierea eșuează mereu {#pairing}

Poate telefonul tău mai păstrează o asociere veche, de exemplu după ce ai
reinstalat firmware-ul pe placă. Șterge nodul din setările Bluetooth ale
telefonului, oprește Bluetooth-ul și pornește-l din nou, apoi asociază-l din nou.

## 4. Conexiunea se tot întrerupe {#drops}

Ține telefonul aproape de nod. Pe Heltec V3, antena Bluetooth integrată este
mică și are o rază de doar câțiva metri.

## 5. Nimic nu ajută {#rescue}

**Unele plăci au un buton de utilizator**, de exemplu unele plăci RAK și
Heltec T114. Ține-l apăsat în primele 8 secunde după pornirea plăcii, iar
companionul deschide o consolă de recuperare prin USB. În consola de pe
[flasher.meshcore.io](https://flasher.meshcore.io), cu `set pin <pin>` setezi
un PIN Bluetooth nou, iar cu `erase` ștergi complet dispozitivul.

**Ia-o de la capăt.** În flasher, șterge memoria flash și instalează din nou
companionul pentru Bluetooth. Astfel se șterg și cheia ta, și contactele tale.
Dacă aplicația se mai conectează, exportă-ți întâi setările și importă-le
după aceea.

**Tot nu merge?** Întreabă [grupul tău local](/community/) sau vezi celelalte
[probleme](/support/).
