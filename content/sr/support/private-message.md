---
title: Pošalji privatnu poruku
lead: 'Otvori kontakt i piši. Poruku može da pročita samo ta osoba: šifrovana je s kraja na kraj, a aplikacija ti pokazuje kada je stigla.'
description: 'Pošalji privatnu (direktnu) MeshCore poruku: otvori kontakt i piši, vidi kada je stigla i šta da radiš kada ne stigne. Provereno na firmveru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Ova stranica prati MeshCore firmver 1.19.0. Nazivi menija mogu malo da se
razlikuju od jedne verzije aplikacije do druge.

Privatna poruka, ili direktna poruka, ide jednom kontaktu. Poruka na kanalu
ide svima koji imaju taj kanal.

## Slanje {#send}

1. Ti i druga osoba morate da imate jedno drugo među kontaktima. Pogledaj
   [dodavanje kontakta](/support/add-contact/).
2. Otvori kontakt u aplikaciji i ukucaj poruku.
3. Pošalji je. Aplikacija je označava kada druga strana potvrdi da je stigla.

Samo taj kontakt može da je pročita: šifrovana je od kraja do kraja. Repetitori
na putu je prosleđuju dalje, a ne čitaju je.

## Kako poruka nalazi put {#route}

Tvoja prva poruka nekom kontaktu ide kao flood: svaki repetitor koji je čuje
prosleđuje je dalje. Potvrda vraća putanju kojom je poruka prošla.
Tvoje sledeće poruke idu tom putanjom i šalju ih samo repetitori na njoj.

Kada se putanja prekine, aplikacija ponovo šalje poruku. Poslednji pokušaj
podrazumevano šalje kao flood. Nova putanja tada zamenjuje staru. Putanju do
tog kontakta možeš i sam da resetuješ u aplikaciji.

## Poruka ne stiže {#fails}

Ako poruka nema potvrdu, nije stigla do druge strane ili se potvrda izgubila
na povratku. Na stranici [poruke ne stižu](/support/messages/#direct) naći ćeš
uzroke, prvo one najverovatnije.

Dalje: [kako da dođeš do repetitora](/support/reach-repeater/).
