---
title: Adaugă un contact
lead: Cineva apare în contactele tale după ce anunțul lui ajunge la tine sau după ce îi scanezi codul QR. Trimite și tu anunțul tău, ca să te poată adăuga și el.
description: 'Adaugă un contact MeshCore: dintr-un anunț, cu un cod QR sau trimițându-l pe al tău. De ce nu apare un contact și ce trebuie să verifici. Verificat cu firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-13'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Pagina aceasta urmează firmware-ul MeshCore 1.19.0. Numele meniurilor pot
diferi puțin de la o versiune de aplicație la alta.

Un contact este un nod pe care companionul tău îl cunoaște: o persoană, un
repetor sau un room server. Fiecare trebuie să-l aibă pe celălalt la contacte, ca să-și trimită mesaje directe.

## Dintr-un anunț {#advert}

Un *anunț* este pachetul scurt prin care un nod își face cunoscute numele și
cheia.

1. Roagă-l pe celălalt să trimită un anunț flood din aplicația lui.
2. Numele lui apare în contactele tale după ce anunțul ajunge la tine.
3. Trimite și tu un anunț flood, ca să te primească și el.

Un anunț flood trece prin repetoare. Un anunț cu zero salturi ajunge doar la
radiourile care te aud direct.

**Companionul tău adaugă automat nodurile noi**, dacă nu ai dezactivat asta.
În setările aplicației vezi ce tipuri adaugă: persoane, repetoare, room
servere, senzori. Dacă funcția e dezactivată, adaugi tu nodul din lista
anunțurilor auzite.

## Cu un cod QR {#qr}

Deschide în aplicație propriul tău contact și arată codul QR. Celălalt îl
scanează, iar tu apari în contactele lui. Asta merge și fără radio, de
exemplu la o [întâlnire](/meetings/).

## Contactul nu apare {#missing}

- **Anunțul lui nu a ajuns la tine.** Fără un repetor în raza ta, auzi doar
  radiourile din apropiere. Vezi [niciun nod sau contact](/support/no-nodes/).
- **Lista ta de contacte e plină.** Aplicația poate înlocui cel mai vechi
  contact care nu e favorit. Șterge contactele pe care nu le mai folosești.

Mai departe: [trimite un mesaj privat](/support/private-message/).
