---
title: Poruke ne stižu
lead: Pošalješ poruku, a druga strana je nikad ne dobije. Prvo utvrdi da li je u pitanju direktna poruka ili kanal, pa proveri uzroke za tu vrstu.
description: Poruke u MeshCore mreži ne stižu? Proveri kontakte na obe strane, regione na repetitorima, ime i ključ kanala i domet svog čvora. Provereno na firmveru 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '8c894a90'
  seeded: '2026-12-25'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '31284f58', '48dd029a']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', 'a94f9826', 'da9cd91a', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', '3bafa587', '13ac74c7', '203ae516', '9f6efd17']
---

Ova stranica prati MeshCore firmver 1.19.0. Prvo proveri da li tvoj čvor uopšte
vidi druge čvorove. Ako ih ne vidi, kreni od stranice
[nema čvorova ni kontakata](/support/no-nodes/).

## Direktna poruka ne stiže {#direct}

**Morate imati jedno drugo kao kontakt.** Čvor odbacuje poruku od nekoga koga
ne poznaje i o tome ne obaveštava pošiljaoca. Pošalji flood advert i zamoli
drugu osobu da i ona pošalje jedan. Tada se oboje pojavljujete na listi onog
drugog.

**Stari kontakti rade, novi nikad.** Prva poruka ide kao flood. Kada nosi
region, repetitor je prosleđuje samo ako ima taj region. Poruka bez regiona
prolazi, osim ako repetitor takve poruke blokira. Kasnije poruke idu naučenom
rutom, a nju provera regiona ne zaustavlja. Pitaj svoju
[lokalnu grupu](/community/) koje regione imaju repetitori oko tebe i proveri
[podešavanja za svoje područje](/guides/settings/#traffic).

**Poruka stiže, ali potvrda ne.** Druga osoba je pročitala tvoju poruku, a tvoja
aplikacija i dalje čeka. Put nazad može biti slabiji od puta tamo. Kod prve
poruke aplikacija primaoca šalje potvrdu kao flood u svom regionu. Ako su tvoj region i region primaoca različiti i nijedan repetitor nema oba, potvrda ti nikad ne stigne.
Dogovori jedan region sa svojim kontaktom ili pitaj svoju
[lokalnu grupu](/community/) koji da koristite.

**Ranije je radilo, a sad više ne.** Poruka poznatom kontaktu ide rutom koju je
čvor naučio. Kada repetitor na toj ruti nestane, poruka se izgubi usput.
Resetuj putanju do tog kontakta u aplikaciji. Tako sledeća poruka ide kao flood
i pronalazi novu rutu.

## Poruka u kanalu ne stiže {#channel}

**Proveri da li je kanal isti na oba čvora.** Kanal je naziv i ključ. Kod hešteg kanala kao što je `#nl` ključ proizlazi iz naziva, pa isti naziv daje isti kanal. Proveri kako je napisan, zajedno sa `#`. Kod privatnog kanala svakom od dvoje treba isti ključ. [Pronađi kanale](/guides/channels/) prikazuje kanale koji se čuju u tvojoj zemlji, sa njihovim ključevima.

**Proveri region kanala.** Poruka na kanalu uvek ide kao flood. Kada nosi region, repetitor koji nema taj region je ne prosleđuje, baš kao kod prve direktne poruke iznad. Bez regiona prolazi, osim ako repetitor blokira takve poruke.

## Tvoja poruka ne izlazi {#reach}

Čitaš šta drugi pišu, a niko ti ne odgovara. Znači da ti je preset dobar: sa
pogrešnim ne bi čuo ništa.

**Proveri da li te je neki repetitor čuo.** Aplikacija može da broji koliko je
puta tvoj čvor čuo repetitor kako prosleđuje tvoju poruku. Ako se to desilo,
repetitor u tvojoj blizini ima tvoju poruku. To ništa ne govori o primaocu.
Za direktnu poruku dobijaš potvrdu od primaoca, za poruku u kanalu nikad.

**Repetitor dopire do tebe, a ti ne dopireš do njega.** Visoko postavljen
repetitor sa dobrom antenom dopire do malog čvora. Signal tog čvora je pak
preslab da bi se tamo čuo iznad šuma. Repetitor sa tvoje liste kontakata nije
uvek u dometu: repetitori prosleđuju adverte, podrazumevano do 8 hopova. Na
[mapama](/map/) vidiš gde su repetitori. Iznesi čvor napolje ili do visokog
prozora i proveri da li je antena zavrnuta. Graditelji javljaju za antene koje
se prodaju kao 868 MHz, a napravljene su za 915 MHz. Pogledaj
[vodič za antene](/guides/antenna/).
[Isprati rutu](/support/reach-repeater/#ping) da vidiš koji hop je slab.

**Proveri da li tvoje poruke nose region.** Novi companion nema podešen region. U mnogim krajevima repetitori odbacuju poruku bez regiona, odmah ili posle nekoliko hopova. Tvoj čvor ne filtrira po regionu ono što prima, pa i dalje čitaš druge. Pitaj svoju [lokalnu grupu](/community/) koji region da podesiš.

**Proveri veličinu heša putanje.** Repetitori sa firmverom 1.13 ili starijim odbacuju poruke sa hešom putanje od 2 ili 3 bajta. Vrati ga na 1 bajt u eksperimentalnim podešavanjima aplikacije i pošalji ponovo.

**Aplikacija pokazuje 10 dBm na Heltec V4.** To je ispravno, zato ne povećavaj
vrednost: pojačavač na ploči to pretvara u oko 22 dBm.

**I dalje ne ide?** Pitaj svoju [lokalnu grupu](/community/) ili pogledaj
ostale [probleme](/support/).
