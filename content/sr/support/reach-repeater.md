---
title: Kako da dođeš do repetitora
lead: 'Do repetitora dolaziš preko mesh mreže, sa svog companion uređaja: prijaviš se njegovom lozinkom i pročitaš njegov status. Preko Bluetooth veze ne možeš da se povežeš sa repetitorom.'
description: 'Poveži se sa MeshCore repetitorom: prijavi se preko mesh mreže iz aplikacije kao gost ili admin, proveri da li odgovara i prati putanju do njega. Provereno na firmveru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Ova stranica prati MeshCore firmver 1.19.0. Nazivi menija mogu malo da se
razlikuju od verzije do verzije aplikacije.

Repetitor nema Bluetooth. Do njega dolaziš preko mesh mreže ili preko kabla:

- **Preko mesh mreže**, iz aplikacije na svom companion uređaju. Ovo radi sa
  svakog mesta do kog mesh mreža stiže.
- **Preko USB-a**, kablom, u [serijskoj konzoli](/firmware/console/).

## Prijava preko mesh mreže {#login}

1. Pronađi repetitor među svojim kontaktima. Pojavljuje se kada njegov advert
   stigne do tebe. Repetitori ga šalju na svakih 47 sati.
2. Otvori ga i prijavi se.
   - Kao **gost**, sa lozinkom za goste, ili bez lozinke ako je nema.
     Tada čitaš njegov status i njegove susede.
   - Sa **lozinkom samo za čitanje**, ako ju je vlasnik podesio. Tada čitaš
     i njegove senzore. Repetitori imaju ovu lozinku od verzije 1.19.
   - Kao **admin**, sa admin lozinkom. Tada menjaš i njegova podešavanja.
     Pogledaj [upravljanje repetitorom](/support/manage-repeater/).
3. Kada se prijaviš, zatraži njegov status: bateriju, koliko dugo radi bez
   prekida i koliko je paketa poslao i čuo.

Svaki zahtev stvara saobraćaj na mesh mreži. Prijavi se kada ti zatreba, a ne
po rasporedu.

## Proveri da li odgovara {#ping}

Odgovor na tvoju prijavu i jeste provera: repetitor je čuo tebe, a ti si čuo
njega. Ako odgovora nema, jedan od ta dva signala nije stigao. Pokušaj ponovo
sa višeg mesta ili proveri putanju, kako je opisano ispod.

**Prati putanju.** U aplikaciji možeš da pošalješ trace duž putanje do
kontakta. Svaki repetitor usput dodaje koliko je dobro čuo prethodni. Tako vidiš
koji hop je slab.

## Ne odgovara {#fails}

- **Lozinka je pogrešna.** Repetitor uopšte ne odgovara na pogrešnu lozinku.
  Zato izgleda kao da je van dometa.
- **Van je dometa.** U delu [nema čvorova ni kontakata](/support/no-nodes/#reach)
  pročitaj kako da pronađeš repetitor u dometu.
- **Putanja do njega je prekinuta.** Resetuj putanju do repetitora u
  aplikaciji, pa će sledeća prijava ići kao flood.

Sledeće: [upravljanje repetitorom](/support/manage-repeater/).
