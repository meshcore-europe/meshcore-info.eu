---
title: Lähetä yksityisviesti
lead: 'Avaa yhteystieto ja kirjoita. Vain vastaanottaja voi lukea viestin: se on salattu päästä päähän, ja sovellus näyttää, milloin se tuli perille.'
description: 'Lähetä yksityinen MeshCore-viesti (yksityisviesti): avaa yhteystieto ja kirjoita, katso milloin viesti tuli perille ja mitä teet, jos se ei tule. Tarkistettu laiteohjelmistoa 1.19.0 vasten.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-13'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Tämä sivu perustuu MeshCore-laiteohjelmistoon 1.19.0. Valikoiden nimet voivat
vaihdella hieman sovelluksen versiosta toiseen.

Yksityisviesti menee yhdelle yhteystiedolle. Kanavaviestin saavat kaikki,
joilla on kyseinen kanava.

## Lähetä viesti {#send}

1. Sinulla ja vastaanottajalla on oltava toisenne yhteystietona. Katso
   [lisää yhteystieto](/support/add-contact/).
2. Avaa yhteystieto sovelluksessa ja kirjoita viestisi.
3. Lähetä viesti. Sovellus merkitsee viestin, kun vastaanottaja vahvistaa saaneensa sen.

Vain tämä yhteystieto voi lukea viestin: se on salattu päästä päähän.
Matkan varrella olevat toistimet välittävät sen eteenpäin lukematta sitä.

## Miten viesti löytää perille {#route}

Ensimmäinen viestisi yhteystiedolle lähtee floodina: jokainen sen kuuleva
toistin välittää sen eteenpäin. Vahvistus tuo takaisin reitin, jota viesti
kulki. Seuraavat viestisi kulkevat tätä reittiä, ja vain sen varrella olevat
toistimet lähettävät.

Kun reitti katkeaa, sovellus lähettää viestin uudelleen. Viimeisen yrityksen
se lähettää oletuksena floodina. Uusi reitti korvaa sitten vanhan. Voit myös
itse nollata sovelluksessa reitin tähän yhteystietoon.

## Viesti ei tule perille {#fails}

Jos viesti jää ilman vahvistusta, se ei päässyt perille tai vahvistus
katosi paluumatkalla. Sivulla
[viestit eivät tule perille](/support/messages/#direct) on syyt, todennäköisin ensin.

Seuraavaksi: [tavoita toistin](/support/reach-repeater/).
