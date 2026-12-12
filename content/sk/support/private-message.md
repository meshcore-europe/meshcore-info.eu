---
title: Pošli súkromnú správu
lead: 'Otvor kontakt a napíš správu. Prečíta ju iba ten človek: správa je šifrovaná end-to-end a aplikácia ti ukáže, kedy dorazila.'
description: 'Pošli súkromnú (priamu) správu v MeshCore: otvor kontakt a napíš, pozri sa, kedy dorazila, a čo robiť, keď nedorazí. Overené na firmvéri 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Táto stránka vychádza z firmvéru MeshCore 1.19.0. Názvy menu sa môžu
v rôznych verziách aplikácie mierne líšiť.

Súkromná správa, čiže priama správa, putuje k jednému kontaktu. Správu v kanáli
dostane každý, kto má daný kanál.

## Pošli ju {#send}

1. Obaja sa musíte mať navzájom ako kontakt. Pozri
   [pridanie kontaktu](/support/add-contact/).
2. V aplikácii otvor kontakt a napíš správu.
3. Odošli ju. Keď druhá strana potvrdí doručenie, aplikácia správu označí.

Prečítať ju môže iba tento kontakt: správa je šifrovaná end-to-end. Repeatery
na ceste ju posielajú ďalej bez toho, aby ju čítali.

## Ako správa nájde cestu {#route}

Tvoja prvá správa kontaktu ide ako flood: každý repeater, ktorý ju zachytí,
ju pošle ďalej. Potvrdenie prinesie späť cestu, ktorou správa prešla. Ďalšie
správy idú touto cestou a vysielajú iba repeatery na nej.

Keď sa cesta preruší, aplikácia pošle správu znova a posledný pokus štandardne
pošle ako flood. Starú cestu potom nahradí nová. Cestu k tomuto kontaktu
môžeš v aplikácii vynulovať aj sám.

## Správa nedorazí {#fails}

Správa bez potvrdenia sa k druhej strane nedostala, alebo sa potvrdenie
stratilo na ceste späť. Príčiny, od najpravdepodobnejšej, nájdeš v časti
[správy nedorazia](/support/messages/#direct).

Ďalej: [spojenie s repeaterom](/support/reach-repeater/).
