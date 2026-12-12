---
title: Privatnost
lead: Sajt ne koristi analitiku ni alate za praćenje i nema naloge. Postavlja jedan kolačić, i to samo kada izabereš temu.
description: Šta meshcore-info.eu čuva o tebi, šta traži od drugih servera i šta naš hosting vidi kada posetiš sajt.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '418650f5'
  seeded: '2026-12-12'
  fields: {title: '54a57c31', lead: '167044e4', description: '43c66faf'}
  sections: ['e3b0c442', '84b04987', 'bbeb0ecd', '02934c92', '98256f33', 'fce0b0e5', 'ccb2e4b3']
  blocks: ['e3b0c442', '91a1b25a', '59663c2c', '7bc756ee', '06869261', '0f2a12b5', '02547ce1', 'cc58079c', '118f5506', 'd9b6c20b', 'fd1a0c4d', '9ec51846', '6a41f393', 'aee4e1b7', 'a8f45d40', '61e3b1e8', '4641422b', 'a2ffe488', '6f70988f']
---

## Šta ovaj sajt ne radi {#not}

- Ne pokreće analitiku, statistiku niti skripte za praćenje, ni naše ni tuđe.
- Fontove, stilove i skripte učitava samo sa ovog sajta. Nema ugrađenih
  video snimaka sa drugih sajtova, nema dugmadi društvenih mreža i nema reklama.
- Nema naloga ni komentara. Generator ključeva, serijska konzola i
  pretraga po poštanskom broju na stranici Lokalne grupe rade u tvom pregledaču:
  ono što tamo ukucaš ostaje na tvom uređaju.
- Formular na stranici Sastanci nam ništa ne šalje. Otvara GitHub issue u koji su
  već upisani tvoji odgovori, a GitHub ih dobija tek kada pošalješ taj issue.

## Šta ostaje u tvom pregledaču {#browser}

Kada u meniju teme izabereš praćenje sistema, tamnu ili svetlu temu, tvoj pregledač
čuva taj izbor 1 godinu u kolačiću `dmc-mode`. Kolačić važi za meshcore-info.eu i
njegove poddomene, pa se svaka stranica otvara onako kako si izabrao.
Kolačić sadrži samo tu reč. Ako nikad ne izabereš temu, sajt ne postavlja kolačić.
Da ga ukloniš, obriši podatke sajta u pregledaču.

Početna stranica takođe pamti, samo za ovu karticu, da si video njen uvodni film, pa te
druga poseta u istoj kartici vodi pravo na sadržaj. Ta beleška nestaje kada
zatvoriš karticu.

Na stranici sa listom za proveru, kao što je
[lista za proveru repetitora](/guides/repeater-checklist/), tvoj pregledač pamti
koje stavke si označio, pa su i dalje označene kad se vratiš. Ostaju na
tvom uređaju dok ih ne odznačiš.

Naslovna stranica čita željene jezike tvog pregledača i otvara odgovarajuću jezičku
verziju sajta. Ta provera se odvija u tvom pregledaču i ništa ne šalje. Kada ona
izabere jezik, ili ti izabereš jezik u meniju jezika, tvoj pregledač čuva taj jezik na
tvom uređaju. Naslovna stranica se sledeći put otvara na tom jeziku, bez napomene
o jeziku. Da ga ukloniš, obriši podatke sajta u pregledaču.

## Šta sajt traži od drugih servera {#requests}

Početna stranica i stranica Mreža prikazuju brojke uživo sa
[meshcore-analyzer.eu](https://meshcore-analyzer.eu), koji vodi ista grupa
volontera. Stranica Pronađi kanale traži od tog servera kanale za
zemlju koju izabereš. Svaki zahtev sadrži tvoju IP adresu i ime i verziju tvog pregledača
(user agent). Na stranici Pronađi kanale sadrži i zemlju koju si izabrao. Nijedna
druga stranica se ne povezuje sa drugim serverom.

## Šta vidi naš hosting {#host}

Cloudflare, hosting kompanija, šalje ti svaku stranicu. Da bi ti poslali stranicu,
serveri kompanije Cloudflare obrađuju tvoj zahtev. Taj zahtev sadrži tvoju IP adresu,
adresu stranice i user agent tvog pregledača, kao kod svakog veb servera.
[Politika privatnosti](https://www.cloudflare.com/privacypolicy/) kompanije Cloudflare
opisuje kako ona postupa sa tim podacima. Cloudflare takođe traži od tvog pregledača
da mu prijavi neuspelu vezu, kako bi video prekide u radu.

Neke stranice postoje i na regionalnom jeziku. Na tim stranicama
sajt pita našeg hosting provajdera iz koje zemlje i regiona dolazi tvoj zahtev, da bi
ti ponudio taj jezik. Provajder to utvrđuje na osnovu tvoje IP adrese.
Ništa se ne čuva niti beleži. Kada izabereš jezik, sajt više
ne pita.

Alat za flešovanje preuzima fajl firmvera za tvoju ploču preko ovog sajta, iz
MeshCore izdanja na GitHub-u. GitHub vidi naš server, a ne tebe.

Volonteri koji vode ovaj sajt ne uključuju veb analitiku kompanije Cloudflare i nemaju
pristup logovima pojedinačnih posetilaca.

## Linkovi ka drugim sajtovima {#links}

Linkovi na ovom sajtu vode ka lokalnim grupama, mapama, projektima, proizvođačima i
na GitHub. Kada otvoriš neki od njih, važi politika privatnosti tog sajta. Linkovi
"Edit this page on GitHub" vode te na GitHub.

## Pitanja {#questions}

Otvori issue na [GitHub-u](https://github.com/meshcore-europe/meshcore-info.eu/issues) ako
ti nešto na ovoj stranici nije jasno ili više nije tačno.
