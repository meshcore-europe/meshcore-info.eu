---
title: CLI komande
layout: cli
lead: Sve komande za tvoj repetitor, room server, senzor ili companion, grupisane po tome šta želiš da uradiš. Pročitaj šta svaka radi i s kojom vrednošću počinje, upiši svoju i kopiraj je.
description: 'Sve komande MeshCore firmvera 1.19.0 za repetitore, room servere, senzore i companion uređaje, grupisane po zadatku: šta rade, s kojom vrednošću firmver počinje i koji čvorovi ih imaju.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-12'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Ove komande odgovaraju MeshCore firmveru 1.19.0 i preuzete su iz njegovog izvornog koda. Kod komande dodate u novijoj verziji piše koja verzija joj treba. Repetitor prosleđuje poruke, room server čuva objave za grupu, a senzor šalje očitavanja. Room serveri, senzori i companion uređaji dele mnoge komande. Kod svake komande piše koji čvorovi je imaju. "Koji čvor?" prikazuje samo komande za tvoj čvor.

Na repetitoru, room serveru ili senzoru komande kucaš preko USB veze sa računara, na primer u [serijskoj konzoli](/firmware/console/) na ovom sajtu. MeshCore aplikacija ih šalje preko mreže. U
[vodiču za repetitor](/repeater-guide/#config) naći ćeš oba načina.

Od verzije 1.18 i companion ima komandnu liniju. Companion je čvor sa kog šalješ poruke. Uparen je sa tvojim telefonom ili laptopom, ili ima sopstveni ekran. Otvori Command Line u podešavanjima MeshCore aplikacije, u verziji 1.50 ili novijoj. Kontakt sa dozvolom Remote CLI može tvom companionu da pošalje iste komande preko mesh mreže. To važi i za komande za Wi-Fi i PIN.

Početna vrednost uz komandu je ona koju ima repetitor. Room server, senzor ili
companion mogu da krenu od druge vrednosti. Uz komandu koju ima samo companion piše njegova vrednost.
