---
title: Upravljanje repetitorom
lead: Prijavi se kao admin iz aplikacije i mijenjaj postavke repetitora preko radija, bez penjanja do njega. Za nekoliko naredbi treba ti USB kabel.
description: 'Udaljeno podešavanje MeshCore repetitora: prijavi se kao admin iz aplikacije, mijenjaj postavke preko mesha, namjesti sat i saznaj što traži USB. Provjereno na firmwareu 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Ova stranica prati MeshCore firmware 1.19.0. Nazivi izbornika mogu se malo
razlikovati među verzijama aplikacije.

Novi repetitor najprije podešavaš preko USB-a: preset, ime i lozinke. Kako se
to radi, piše u [vodiču za repetitor](/repeater-guide/#config). Kad je repetitor
na meshu, njime upravljaš s bilo kojeg mjesta do kojeg mesh doseže.

## Prijava kao admin {#login}

1. Pronađi repetitor među kontaktima i otvori ga.
2. Prijavi se admin lozinkom. Ako se ne javlja, pogledaj
   [kako doći do repetitora](/support/reach-repeater/).
3. Otvori njegove postavke ili naredbeni redak za upisivanje naredbi.

Na Androidu i iOS-u aplikacija te tjera da čekaš između zahtjeva. To prestaje
kad otključaš udaljeno upravljanje kupnjom u aplikaciji. U aplikacijama za
Windows i macOS ono je već otključano. Pogledaj [MeshCore aplikacije](/apps/#cost).

## Što možeš mijenjati {#settings}

Preko radija koristiš iste naredbe kao preko USB-a. Ovo su one koje ti
najčešće trebaju:

| Što | Naredba |
| --- | --- |
| Ime | `set name <name>` |
| Položaj | `set lat <degrees>` i `set lon <degrees>` |
| Sat, prema vremenu na mobitelu | `clock sync` |
| Broj sati između flood adverta | `set flood.advert.interval <hours>` |
| Odmah ga najavi | `advert` |
| Ponovno pokretanje | `reboot` |

**Koristi vrijednosti svog područja.** Tvoje područje možda je promijenilo neke
zadane vrijednosti, npr. broj sati između adverta. U
[preporučenim postavkama](/guides/settings/) navedene su po područjima, s
naredbama za kopiranje. Odjeljak [smanji promet](/guides/settings/#traffic)
vrijedi za svako područje.

**Povremeno namjesti sat.** Repetitor bez modula sata gubi vrijeme pri svakom
nestanku struje. `clock sync` namješta ga prema tvom mobitelu.

**Ažuriraj ga bežično.** Naredbom `start ota` pokrećeš ažuriranje firmwarea na
pločama koje to podržavaju. Koraci su u [vodiču za repetitor](/repeater-guide/#update).

## Što zahtijeva USB {#usb}

Neke naredbe rade samo preko USB-a, npr. `set freq` i vraćanje na tvorničke
postavke `erase`. Promjena preseta preko radija može te i odsjeći: repetitor
tada više ne čuje tvoj companion. Preset mijenjaj preko USB-a.

Sve naredbe, s opisom i početnom vrijednošću, nalaze se u
[CLI naredbama](/guides/cli/).
