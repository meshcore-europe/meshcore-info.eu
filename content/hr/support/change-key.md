---
title: Promijeni svoj ključ
lead: Tvoj javni ključ je identitet tvog čvora. Daj repetitoru ključ sa slobodnim prefiksom ili prebaci ključ svog companiona na novu pločicu.
description: 'Promjena javnog ključa MeshCore čvora: postavi novi ključ na repetitoru preko USB-a ili uvezi ključ u companion iz aplikacije. Saznaj i što se mijenja za tvoje kontakte. Provjereno s firmwareom 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Ova stranica prati MeshCore firmware 1.19.0. Nazivi izbornika mogu se malo
razlikovati između verzija aplikacije.

Svaki čvor ima privatni ključ i javni ključ. Oba nastaju nasumično kad prvi
put flashaš čvor. Javni ključ je njegov identitet: kontakti ga prepoznaju po tom
ključu, a put označava repetitor po njegovim prvim bajtovima, *prefiksu*.

**Za sve ostale novi ključ znači novi čvor.** Kontakti koji su znali stari ključ
više ne dopiru do tebe. Nakon toga pošalji flood advert da te mogu ponovno
dodati.

## Napravi ključ {#make}

Alatom [Generiraj ključ](/guides/keygen/) napraviš ključ u pregledniku, s
prefiksom koji sam odabereš. Odaberi prefiks koji ne koristi nijedan repetitor
u tvojoj blizini.

## Na repetitoru ili room serveru {#repeater}

Preko USB-a, u [serijskoj konzoli](/firmware/console/):

1. Naredbom `get prv.key` prikažeš trenutačni privatni ključ. Spremi ga na sigurno mjesto.
2. Naredbom `set prv.key <key>` postaviš novi ključ.
3. Naredbom `reboot` aktiviraš novi ključ.

## Na tvom companionu {#companion}

Prije bilo kakve promjene izvezi privatni ključ svog companiona u aplikaciji.
Zatim uvezi novi ključ u postavkama aplikacije.

Istim koracima prebacuješ svoj identitet na novu pločicu: izvezi ključ sa
starog companiona i uvezi ga na novi. Kontakti tada dopiru do tebe kao i
prije.

## Čuvaj svoj ključ {#safe}

Svatko tko ima tvoj privatni ključ može slati poruke u tvoje ime. Ne dijeli ga
ni s kim i ne stavljaj ga na snimku zaslona.
