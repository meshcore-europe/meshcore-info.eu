---
title: Serijska konzola
layout: console
lead: Upisuj naredbe svom repetitoru iz preglednika, preko USB-a.
description: Postavi MeshCore repetitor, room server ili senzor preko USB-a iz Chromea, Edgea ili Opere, pomoću serijske konzole u pregledniku i bez instalacije.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

Repetitor prosljeđuje poruke, room server sprema objave jedne grupe, a senzor javlja očitanja. Nemaju aplikaciju, pa ih postavljaš upisivanjem naredbi preko USB-a. Spoji čvor na računalo, otvori ovu stranicu u pregledniku Chrome, Edge ili Opera na računalu i odaberi priključak svog čvora. Konzola najprije šalje `get role` i `ver` kako bi znala što je tvoj čvor. Obje samo čitaju. Zatim prikazuje što tvoj čvor kaže; upiši naredbu poput `get name` i pritisni Enter. Dok tipkaš, predlaže naredbe koje tvoj čvor razumije, a Tab upisuje prvu.

Companion, čvor s kojeg šalješ poruke, umjesto toga preko USB-a komunicira s aplikacijom. Njegov naredbeni redak je u aplikaciji
MeshCore, u verziji 1.50 ili novijoj.
