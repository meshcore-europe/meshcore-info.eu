---
title: CLI naredbe
layout: cli
lead: Sve naredbe za tvoj repetitor, room server, senzor ili companion, grupirane prema onome što želiš napraviti. Pročitaj što naredba radi i s kojom vrijednošću počinje, upiši svoju i kopiraj je.
description: 'Sve naredbe MeshCore firmwarea 1.19.0 za repetitore, room servere, senzore i companione, grupirane po zadatku: što radi, s kojom vrijednošću firmware počinje i koji čvorovi je imaju.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-12'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Ove naredbe odgovaraju MeshCore firmwareu 1.19.0 i preuzete su iz izvornog koda firmwarea. Kod naredbe dodane u novijoj verziji piše koja joj verzija treba. Repetitor prosljeđuje poruke dalje, room server čuva objave za grupu, a senzor javlja očitanja. Room serveri, senzori i companioni dijele mnoge naredbe. Kod svake naredbe piše koji je čvorovi imaju. "Koji čvor?" prikazuje samo naredbe za tvoj čvor.

Na repetitoru, room serveru ili senzoru naredbe upisuješ s računala preko USB-a, na primjer u [serijskoj konzoli](/firmware/console/) na ovoj stranici. Aplikacija MeshCore šalje ih preko mreže. U [vodiču za repetitor](/repeater-guide/#config) naći ćeš oba načina.

Od verzije 1.18 naredbeni redak ima i companion (čvor s kojeg šalješ poruke, uparen s tvojim mobitelom ili laptopom, ili s vlastitim zaslonom). Otvori Command Line u postavkama aplikacije MeshCore, u verziji 1.50 ili novijoj. Kontakt s dozvolom Remote CLI može tvom companionu poslati iste naredbe preko mesha. To uključuje i naredbe za Wi-Fi i PIN.

Navedena početna vrijednost naredbe odnosi se na repetitor. Room server, senzor ili companion mogu imati drugu početnu vrijednost. Naredba koju ima samo companion prikazuje vlastitu početnu vrijednost.
