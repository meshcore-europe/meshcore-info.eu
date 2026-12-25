---
title: Poruke ne stižu
lead: Pošalješ poruku, a druga strana je nikad ne primi. Utvrdi je li riječ o izravnoj poruci ili o kanalu, pa provjeri uzroke za tu vrstu.
description: Poruke u MeshCoreu ne stižu? Provjeri kontakte na obje strane, regije na repetitorima, naziv i ključ kanala te domet svog čvora. Provjereno na firmwareu 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '8c894a90'
  seeded: '2026-12-25'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '31284f58', '48dd029a']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', 'a94f9826', 'da9cd91a', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', '3bafa587', '13ac74c7', '203ae516', '9f6efd17']
---

Ova stranica opisuje MeshCore firmware 1.19.0. Najprije provjeri vidi li tvoj
čvor uopće druge čvorove. Ako ih ne vidi, kreni od stranice
[nema čvorova ni kontakata](/support/no-nodes/).

## Izravna poruka ne stiže {#direct}

**Oboje morate imati jedno drugo kao kontakt.** Čvor odbacuje poruku od nekoga
koga ne poznaje, a pošiljatelju to ne javlja. Pošalji flood advert i zamoli
drugu osobu da i ona pošalje jedan. Tada se oboje pojavite na popisu onog
drugog.

**Stari kontakti rade, novi nikad.** Prva poruka ide kao flood. Ako nosi
regiju, repetitor je prosljeđuje samo ako ima tu regiju. Poruka bez regije
prolazi, osim ako repetitor takve blokira. Kasnije poruke idu naučenom rutom,
a nju provjera regije ne zaustavlja. Pitaj svoju
[lokalnu grupu](/community/) koje regije imaju repetitori oko tebe i provjeri
[postavke za svoje područje](/guides/settings/#traffic).

**Poruka stiže, a potvrda ne.** Druga osoba je pročitala tvoju poruku, a tvoja
aplikacija i dalje čeka. Put natrag može biti slabiji od puta tamo. Kod prve
poruke aplikacija primatelja šalje potvrdu kao flood u svojoj regiji. Ako se tvoja regija
i regija primatelja razlikuju i nijedan repetitor nema obje, potvrda do tebe nikad ne
stigne. Dogovori se sa svojim kontaktom oko jedne regije ili pitaj svoju
[lokalnu grupu](/community/) koju koristiti.

**Prije je radilo, a sad više ne.** Poruka poznatom kontaktu ide rutom koju je
naučila. Ako repetitor na toj ruti nestane, poruka se izgubi usput. U
aplikaciji resetiraj put do tog kontakta. Tako sljedeća poruka ide kao flood i
nađe novu rutu.

## Poruka na kanalu ne stiže {#channel}

**Provjeri je li kanal isti na oba čvora.** Kanal je naziv i ključ. Kod hashtag kanala poput `#nl` ključ proizlazi iz naziva, pa isti naziv daje isti kanal. Provjeri kako je napisan, zajedno s `#`. Kod privatnog kanala svaki od dvoje treba isti ključ. [Pronađi kanale](/guides/channels/) prikazuje kanale koji se čuju u tvojoj zemlji, s njihovim ključevima.

**Provjeri regiju kanala.** Poruka na kanalu uvijek ide kao flood. Kad nosi regiju, repetitor koji nema tu regiju ne prosljeđuje je, baš kao kod prve izravne poruke iznad. Bez regije prolazi, osim ako repetitor blokira takve poruke.

## Tvoja poruka ne izlazi {#reach}

Čitaš što drugi pišu, a nitko ti ne odgovara. Dakle, preset ti je ispravan: s
pogrešnim ne bi čuo baš ništa.

**Pogledaj je li te repetitor čuo.** Aplikacija može brojati koliko je puta tvoj
čvor čuo da repetitor prosljeđuje tvoju poruku. Ako jest, tvoju poruku ima
repetitor u tvojoj blizini. To ništa ne govori o primatelju. Za izravnu poruku
dobiješ potvrdu od primatelja, a za poruku na kanalu nikad.

**Repetitor doseže tebe, a ti ne dosežeš njega.** Visoko postavljen repetitor
s dobrom antenom doseže mali čvor. Signal tog čvora pak je preslab da bi se
ondje čuo iznad šuma. Repetitor s tvog popisa kontakata nije uvijek u dometu:
repetitori prosljeđuju adverte, standardno do 8 skokova. Na [kartama](/map/)
vidiš gdje su repetitori. Iznesi čvor van ili do visokog prozora i provjeri je
li antena zavijena. Graditelji javljaju da se prodaju antene označene za 868 MHz
koje su napravljene za 915 MHz. Pogledaj [vodič za antene](/guides/antenna/).
[Prati rutu](/support/reach-repeater/#ping) da vidiš koji je skok slab.

**Provjeri nose li tvoje poruke regiju.** Novi companion nema postavljenu regiju. U mnogim područjima repetitori odbacuju poruku bez regije, odmah ili nakon nekoliko skokova. Tvoj čvor ne filtrira po regiji ono što prima, pa i dalje čitaš druge. Pitaj svoju [lokalnu grupu](/community/) koju regiju postaviti.

**Provjeri veličinu hasha puta.** Repetitori s firmwareom 1.13 ili starijim odbacuju poruke s hashom puta od 2 ili 3 bajta. Vrati ga na 1 bajt u eksperimentalnim postavkama aplikacije i pošalji ponovno.

**Aplikacija pokazuje 10 dBm na uređaju Heltec V4.** To je ispravno, zato
vrijednost ne povećavaj: pojačalo na pločici to pretvara u oko 22 dBm.

**I dalje ne ide?** Pitaj svoju [lokalnu grupu](/community/) ili pogledaj
ostale [probleme](/support/).
