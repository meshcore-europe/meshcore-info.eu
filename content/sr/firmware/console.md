---
title: Serijska konzola
layout: console
lead: Kucaj komande za svoj repetitor u pregledaču, preko USB-a.
description: Podesi MeshCore repetitor, room server ili senzor preko USB-a u Chrome-u, Edge-u ili Operi, pomoću serijske konzole u pregledaču, bez instaliranja.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

Repetitor prosleđuje poruke, room server čuva objave jedne grupe, a senzor javlja očitavanja. Nemaju aplikaciju, pa ih podešavaš kucanjem komandi preko USB veze. Poveži čvor sa računarom, otvori ovu stranicu u pregledaču Chrome, Edge ili Opera na računaru i izaberi port svog čvora. Konzola prvo šalje `get role` i `ver` da bi znala šta je tvoj čvor. Obe samo čitaju. Zatim prikazuje šta tvoj čvor kaže; ukucaj komandu kao što je `get name` i pritisni Enter. Dok kucaš, predlaže komande koje tvoj čvor razume, a Tab upisuje prvu.

Companion, čvor s kog šalješ poruke, umesto toga preko USB-a komunicira s aplikacijom. Njegovu komandnu liniju naći ćeš u
aplikaciji MeshCore, u verziji 1.50 ili novijoj.
