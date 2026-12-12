---
title: Promeni ključ
lead: Javni ključ je identitet tvog čvora. Daj repetitoru ključ sa slobodnim prefiksom ili prebaci ključ svog companion uređaja na novu ploču.
description: 'Promena javnog ključa MeshCore čvora: postavi novi ključ na repetitoru preko USB-a ili uvezi ključ u svoj companion iz aplikacije, i šta se time menja za tvoje kontakte. Provereno na firmveru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Ova stranica prati MeshCore firmver 1.19.0. Nazivi menija se mogu malo
razlikovati između verzija aplikacije.

Svaki čvor ima privatni ključ i javni ključ, koji nastaju nasumično kada ga
prvi put flešuješ. Javni ključ je identitet čvora: kontakti ga prepoznaju po
tom ključu, a putanja označava repetitor po njegovim prvim bajtovima, odnosno
*prefiksu*.

**Za sve ostale je novi ključ novi čvor.** Kontakti koji su znali stari ključ
više ne mogu da te dobiju. Posle toga pošalji flood advert, da bi te ponovo
dodali.

## Napravi ključ {#make}

Na stranici [Generisanje ključa](/guides/keygen/) praviš ključ u svom
pregledaču, sa prefiksom koji sam biraš. Izaberi prefiks koji ne koristi
nijedan repetitor u tvojoj blizini.

## Na repetitoru ili room serveru {#repeater}

Preko USB-a, u [serijskoj konzoli](/firmware/console/):

1. `get prv.key` prikazuje trenutni privatni ključ. Sačuvaj ga na sigurnom mestu.
2. `set prv.key <key>` postavlja novi ključ.
3. `reboot` primenjuje promenu.

## Na tvom companion uređaju {#companion}

U aplikaciji izvezi privatni ključ svog companion uređaja pre bilo kakve
promene. Zatim uvezi novi ključ u podešavanjima aplikacije.

Istim koracima prebacuješ svoj identitet na novu ploču: izvezi ključ sa
starog companion uređaja i uvezi ga na novi. Tvoji kontakti te onda dobijaju
kao i pre.

## Čuvaj svoj ključ {#safe}

Svako ko ima tvoj privatni ključ može da šalje poruke u tvoje ime. Ne deli ga
ni sa kim i ne pokazuj ga na snimku ekrana.
