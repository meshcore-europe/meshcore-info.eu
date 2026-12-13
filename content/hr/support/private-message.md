---
title: Pošalji privatnu poruku
lead: 'Otvori kontakt i napiši poruku. Samo ta osoba može je pročitati: poruka je šifrirana s kraja na kraj, a aplikacija pokazuje kad je stigla.'
description: 'Pošalji privatnu (izravnu) poruku u MeshCoreu: otvori kontakt i napiši poruku, provjeri kad je stigla i saznaj što učiniti kad ne stigne. Provjereno na firmwareu 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Ova stranica opisuje MeshCore firmware 1.19.0. Nazivi izbornika mogu se malo
razlikovati među verzijama aplikacije.

Privatna poruka, odnosno izravna poruka, ide jednom kontaktu. Poruka na kanalu
ide svima koji imaju taj kanal.

## Slanje {#send}

1. Oboje morate imati jedno drugo među kontaktima. Pogledaj
   [dodaj kontakt](/support/add-contact/).
2. Otvori kontakt u aplikaciji i upiši poruku.
3. Pošalji je. Aplikacija je označi kad druga strana potvrdi da je stigla.

Samo je taj kontakt može pročitati: poruka je šifrirana s kraja na kraj.
Repetitori na putu prosljeđuju je dalje, a da je ne čitaju.

## Kako poruka pronalazi put {#route}

Tvoja prva poruka kontaktu šalje se kao flood: svaki repetitor koji je čuje
prosljeđuje je dalje. Potvrda vraća put kojim je poruka prošla. Tvoje sljedeće
poruke idu tim putem i šalju ih samo repetitori na njemu.

Kad se put prekine, aplikacija ponovno šalje poruku, a zadnji pokušaj prema
zadanim postavkama šalje kao flood. Tada novi put zamjenjuje stari. Put do tog
kontakta možeš i sam poništiti u aplikaciji.

## Poruka ne stiže {#fails}

Ako poruka nema potvrdu, nije stigla do druge strane ili se potvrda izgubila na
povratku. Uzroke potraži na stranici
[poruke ne stižu](/support/messages/#direct), poredane od najvjerojatnijeg.

Dalje: [dođi do repetitora](/support/reach-repeater/).
