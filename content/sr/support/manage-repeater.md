---
title: Upravljanje repetitorom
lead: Prijavi se kao admin iz aplikacije i menjaj podešavanja repetitora preko radija, bez penjanja do njega. Za nekoliko komandi ti treba USB kabl.
description: 'Podešavanje MeshCore repetitora na daljinu: prijavi se kao admin iz aplikacije, menjaj podešavanja preko mesh mreže, podesi sat i saznaj šta traži USB. Provereno na firmveru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Ova stranica prati MeshCore firmver 1.19.0. Nazivi menija se mogu malo
razlikovati između verzija aplikacije.

Novi repetitor prvo podešavaš preko USB-a: preset, ime i lozinke. Kako se to
radi, piše u [vodiču za repetitor](/repeater-guide/#config). Kad je repetitor na
mesh mreži, njime upravljaš odakle god mreža doseže.

## Prijava kao admin {#login}

1. Pronađi repetitor među kontaktima i otvori ga.
2. Prijavi se admin lozinkom. Ako repetitor ne odgovara, pogledaj
   [kako doći do repetitora](/support/reach-repeater/).
3. Otvori njegova podešavanja ili komandnu liniju za kucanje komandi.

Na Androidu i iOS-u aplikacija te tera da čekaš između zahteva. To prestaje kad
otključaš upravljanje na daljinu kupovinom u aplikaciji. U aplikacijama za
Windows i macOS ta opcija je već otključana. Pogledaj [MeshCore aplikacije](/apps/#cost).

## Šta možeš da menjaš {#settings}

Preko radija koristiš iste komande kao preko USB-a. Ovo su one koje ti najčešće
trebaju:

| Šta | Komanda |
| --- | --- |
| Ime | `set name <name>` |
| Položaj | `set lat <degrees>` i `set lon <degrees>` |
| Sat, prema vremenu na tvom telefonu | `clock sync` |
| Broj sati između flood adverta | `set flood.advert.interval <hours>` |
| Odmah ga oglasi | `advert` |
| Ponovno pokretanje | `reboot` |

**Koristi vrednosti za svoje područje.** U tvom području su možda promenili neke
podrazumevane vrednosti, recimo broj sati između adverta.
[Preporučena podešavanja](/guides/settings/) ih navode po područjima, sa
komandama za kopiranje. Njihov deo [smanji saobraćaj](/guides/settings/#traffic)
važi za svako područje.

**Povremeno podesi sat.** Bez modula za sat repetitor gubi vreme pri svakom
nestanku struje. Komandom `clock sync` ga podešavaš prema telefonu.

**Ažuriraj ga bežično.** Komandom `start ota` pokrećeš ažuriranje firmvera na
pločama koje to podržavaju. Koraci su u [vodiču za repetitor](/repeater-guide/#update).

## Za šta ti treba USB {#usb}

Neke komande rade samo preko USB-a, na primer `set freq` i fabrički reset
`erase`. Ako menjaš preset preko radija, možeš i da izgubiš vezu: repetitor
onda više ne čuje tvoj companion. Preset menjaj preko USB-a.

Sve komande, sa opisom i početnom vrednošću, nalaze se u
[CLI komandama](/guides/cli/).
