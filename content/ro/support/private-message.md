---
title: Trimite un mesaj privat
lead: 'Deschide un contact și scrie. Doar persoana respectivă poate citi mesajul: e criptat end-to-end, iar aplicația îți arată când a ajuns.'
description: 'Trimite un mesaj privat (direct) în MeshCore: deschizi un contact și scrii, vezi când a ajuns și afli ce faci când nu ajunge. Verificat pe firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-13'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Pagina aceasta se bazează pe firmware-ul MeshCore 1.19.0. Numele meniurilor pot diferi
puțin între versiunile aplicației.

Un mesaj privat, adică un mesaj direct, ajunge la un singur contact. Un mesaj pe canal
ajunge la toți cei care au canalul respectiv.

## Trimite-l {#send}

1. Trebuie să ai persoana drept contact, iar ea trebuie să te aibă pe tine. Vezi
   [adaugă un contact](/support/add-contact/).
2. Deschide contactul în aplicație și scrie mesajul.
3. Trimite-l. Aplicația îl marchează când cealaltă parte confirmă că a ajuns.

Doar acel contact îl poate citi: e criptat end-to-end. Repetoarele de pe
drum îl transmit mai departe fără să-l citească.

## Cum își găsește drumul {#route}

Primul tău mesaj către un contact pleacă prin flood: fiecare repetor care îl aude
îl transmite mai departe. Confirmarea aduce înapoi ruta pe care a mers mesajul.
Mesajele tale următoare urmează acea rută și doar repetoarele de pe ea transmit.

Când ruta se întrerupe, aplicația trimite mesajul din nou. Implicit, ultima încercare
pleacă prin flood. Apoi o rută nouă o înlocuiește pe cea veche. Poți să resetezi și
singur ruta către acel contact, din aplicație.

## Nu ajunge {#fails}

Dacă un mesaj nu are confirmare, fie nu a ajuns la cealaltă parte, fie confirmarea
s-a pierdut pe drumul înapoi. Vezi
[mesajele nu ajung](/support/messages/#direct) pentru cauze, începând cu cea mai
probabilă.

Pasul următor: [ajungi la un repetor](/support/reach-repeater/).
