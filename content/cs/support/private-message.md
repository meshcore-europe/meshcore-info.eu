---
title: Poslat soukromou zprávu
lead: 'Otevři kontakt a napiš zprávu. Přečíst ji může jen tento člověk: je šifrovaná end-to-end a aplikace ukáže, kdy dorazila.'
description: 'Jak poslat soukromou (přímou) zprávu v MeshCore: otevři kontakt a napiš, zjisti, kdy dorazila, a co dělat, když nedorazí. Ověřeno s firmwarem 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Tato stránka vychází z firmwaru MeshCore 1.19.0. Názvy nabídek se mohou
mezi verzemi aplikace trochu lišit.

Soukromá zpráva, neboli přímá zpráva, jde jednomu kontaktu. Zprávu v kanálu
dostane každý, kdo má tento kanál.

## Odeslání {#send}

1. Oba se musíte mít navzájem v kontaktech. Viz
   [přidat kontakt](/support/add-contact/).
2. Otevři kontakt v aplikaci a napiš zprávu.
3. Odešli ji. Jakmile druhá strana potvrdí doručení, aplikace zprávu označí.

Přečíst ji může jen tento kontakt: je šifrovaná end-to-end. Repeatery po
cestě ji předávají dál, aniž by ji četly.

## Jak zpráva najde cestu {#route}

Tvoje první zpráva pro kontakt se šíří metodou flood: každý repeater, který ji
zachytí, ji pošle dál. Potvrzení přinese zpět cestu, kterou zpráva prošla.
Další zprávy pak jdou touto cestou a vysílají jen repeatery na ní.

Když se cesta přeruší, aplikace zprávu pošle znovu. Poslední pokus ve
výchozím nastavení pošle metodou flood. Starou cestu pak nahradí nová.
Cestu k tomuto kontaktu můžeš v aplikaci vynulovat i sám.

## Zpráva nedorazí {#fails}

Zpráva bez potvrzení se nedostala k druhé straně, nebo se potvrzení
ztratilo cestou zpět. Příčiny, seřazené od té nejpravděpodobnější, najdeš v článku
[zprávy nedorazí](/support/messages/#direct).

Dále: [spojení s repeaterem](/support/reach-repeater/).
