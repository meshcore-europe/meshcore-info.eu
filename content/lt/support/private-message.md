---
title: Siųsk asmeninę žinutę
lead: 'Atsidaryk kontaktą ir rašyk. Žinutę gali perskaityti tik tas žmogus: ji užšifruota nuo galo iki galo, o programėlė parodo, kada ji pasiekė gavėją.'
description: 'Kaip siųsti asmeninę (tiesioginę) MeshCore žinutę: atsidaryk kontaktą ir rašyk, pažiūrėk, kada ji pasiekė gavėją, ir ką daryti, jei nepasiekė. Patikrinta su programine įranga 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Šis puslapis remiasi MeshCore programine įranga 1.19.0. Skirtingose programėlės
versijose meniu pavadinimai gali šiek tiek skirtis.

Asmeninė žinutė, arba tiesioginė žinutė, keliauja vienam kontaktui. Kanalo
žinutę gauna visi, kurie turi tą kanalą.

## Kaip išsiųsti {#send}

1. Abu turite būti vienas kito kontaktuose. Žr.
   [pridėti kontaktą](/support/add-contact/).
2. Programėlėje atsidaryk kontaktą ir parašyk žinutę.
3. Išsiųsk ją. Kai kita pusė patvirtina, kad žinutė atėjo, programėlė ją pažymi.

Žinutę gali perskaityti tik tas kontaktas: ji užšifruota nuo galo iki galo.
Retransliatoriai pakeliui ją perduoda toliau, bet neskaito.

## Kaip žinutė randa kelią {#route}

Pirmąją žinutę kontaktui tu siunti flood būdu: kiekvienas ją išgirdęs
retransliatorius perduoda ją toliau. Patvirtinimas grįžta su maršrutu, kuriuo
žinutė keliavo. Kitos tavo žinutės eina tuo maršrutu, ir siunčia tik jame
esantys retransliatoriai.

Kai maršrutas nutrūksta, programėlė siunčia žinutę dar kartą. Paskutinį
bandymą ji pagal numatytuosius nustatymus siunčia flood būdu. Tada naujas
maršrutas pakeičia senąjį. Maršrutą iki to kontakto programėlėje gali
iš naujo nustatyti ir pats.

## Žinutė neateina {#fails}

Jei žinutė negavo patvirtinimo, ji nepasiekė kitos pusės arba patvirtinimas
pasimetė pakeliui atgal. Priežastis, pradedant labiausiai tikėtina, rasi puslapyje
[žinutės neateina](/support/messages/#direct).

Toliau: [susisiek su retransliatoriumi](/support/reach-repeater/).
