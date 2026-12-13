---
title: Pristup repetitoru
lead: 'Repetitoru pristupaš preko mesha, sa svog companiona: prijaviš se njegovom lozinkom i čitaš njegov status. Bluetooth se ne spaja na repetitor.'
description: 'Spoji se na MeshCore repetitor: prijavi se preko mesha iz aplikacije kao gost ili admin, provjeri odgovara li i prati put do njega. Provjereno na firmwareu 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Ova stranica odnosi se na MeshCore firmware 1.19.0. Nazivi izbornika mogu se malo
razlikovati između verzija aplikacije.

Repetitor nema Bluetooth. Pristupaš mu preko mesha ili kabelom:

- **Preko mesha**, iz aplikacije na svom companionu. To radi sa svakog mjesta
  do kojeg mesh doseže.
- **Preko USB-a**, kabelom, u [serijskoj konzoli](/firmware/console/).

## Prijava preko mesha {#login}

1. Pronađi repetitor u svojim kontaktima. Pojavi se kad do tebe stigne njegov
   advert. Repetitori ga šalju svakih 47 sati.
2. Otvori ga i prijavi se.
   - Kao **gost**, gostujućom lozinkom ili bez lozinke ako je nema.
     Čitaš njegov status i njegove susjede.
   - **Lozinkom samo za čitanje**, ako ju je vlasnik postavio. Čitaš i
     njegove senzore. Repetitori imaju tu lozinku od verzije 1.19.
   - Kao **admin**, admin lozinkom. Mijenjaš i njegove postavke.
     Pogledaj [upravljanje repetitorom](/support/manage-repeater/).
3. Kad se prijaviš, zatraži njegov status: bateriju, koliko dugo radi
   te koliko je paketa poslao i čuo.

Svaki zahtjev stvara promet na meshu. Prijavi se kad ti treba, a ne po rasporedu.

## Provjeri odgovara li {#ping}

Odgovor na tvoju prijavu je provjera: repetitor je čuo tebe, a ti njega.
Ako odgovora nema, jedna od te dvije poruke nije prošla. Pokušaj ponovno s
višeg mjesta ili provjeri put kako je opisano dolje.

**Prati put.** Iz aplikacije možeš poslati trace duž puta do kontakta.
Svaki repetitor na putu dodaje koliko je dobro čuo prethodni. Tako vidiš
koji je skok slab.

## Ne odgovara {#fails}

- **Lozinka je pogrešna.** Repetitor uopće ne odgovara na pogrešnu lozinku.
  Zato izgleda kao da je izvan dometa.
- **Izvan je dometa.** Kako pronaći repetitor u dometu, pročitaj u
  [nema čvorova ni kontakata](/support/no-nodes/#reach).
- **Put do njega je prekinut.** Resetiraj put do repetitora u aplikaciji,
  pa će sljedeća prijava ići floodom.

Dalje: [upravljanje repetitorom](/support/manage-repeater/).
