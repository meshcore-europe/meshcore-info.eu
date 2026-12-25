---
title: Postavi room server
lead: Room server je oglasna ploča za tvoje područje. Tko je bio izvan dometa, kasnije se prijavi i dobije objave koje je propustio.
description: 'Postavi MeshCore room server: flashaj ga, namjesti preset, ime i lozinke, smjesti ga tamo gdje ga mesh doseže i prijavi se iz aplikacije. Provjereno na firmwareu 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Ova stranica opisuje MeshCore firmware 1.19.0.

Poruka u kanalu stiže samo do onih koji su u tom trenutku u dometu. Room
server čuva objave. Kad se prijaviš, šalje ti one koje si propustio, najviše
zadnje 32. Lokalna grupa ga koristi za obavijesti i bilješke sa sastanaka.

## Što trebaš znati unaprijed {#limits}

- **Objave čuva samo u memoriji.** Ponovno pokretanje ili nestanak struje briše ih. Daj mu stabilno napajanje.
- **Prema zadanim postavkama ne ponavlja.** Za to stavi [repetitor](/repeater-guide/) na zasebnu pločicu.
- **Objava može imati do 151 bajt**, nešto manje od tekstne poruke.

## 1. Flashaj ga {#flash}

Odgovara svaka pločica sa [stranice uređaja](/devices/) uz koju piše room
server. Otvori [flasher](/firmware/flasher/), odaberi svoju pločicu i izaberi
**Room server**.

MeshCore firmware radi na LoRa pločicama, a ne na računalu Raspberry Pi.
Njegov izvorni kod ima room server build za Raspberry Pi Pico W, malu
pločicu s mikrokontrolerom.

## 2. Postavi ga preko USB-a {#setup}

Ostavi pločicu na USB kabelu. Otvori [serijsku konzolu](/firmware/console/) u pregledniku Chrome, Edge ili Opera i upiši ove naredbe:

| Što | Naredba |
| --- | --- |
| Preset za tvoje područje | `set radio <freq>,<bw>,<sf>,<cr>` |
| Njegovo ime | `set name <name>` |
| Administratorska lozinka | `password <new password>` |
| Lozinka za pridruživanje | `set guest.password <password>` |
| Njegov položaj, po želji | `set lat <lat>` i `set lon <lon>` |
| Ponovno pokretanje | `reboot` |

Na stranici [Preporučene postavke](/guides/settings/) su vrijednosti preseta po područjima.
Bez ispravnog preseta room server ne čuje mesh.

**Promijeni administratorsku lozinku.** Početna je `password`, a svatko tko se
prijavi njome postaje administrator. Od verzije 1.19 mora se razlikovati od
lozinke za pridruživanje.

**Odaberi lozinku za pridruživanje.** Većina buildova počinje s `hello`; `get
guest.password` pokazuje tvoju. Svatko tko je zna može čitati i objavljivati.
Podijeli je s ljudima koje želiš u sobi.

**Dopusti drugima čitanje bez lozinke**, ako želiš: `set allow.read.only on`
pušta svakoga unutra da čita, ali ne i da objavljuje. Zadano je isključeno,
pa pogrešna lozinka ne dobiva odgovor.

## 3. Smjesti ga {#place}

Postavi ga tamo gdje ga čuje neki repetitor u meshu. Svakih 47 sati šalje
flood advert kako bi ga drugi mogli dodati. Nakon postavljanja jednom upiši
`advert` da nitko ne mora čekati toliko dugo.

## 4. Prijavi se iz aplikacije {#login}

1. Pronađi room server među svojim kontaktima. Pojavi se nakon što do tebe
   stigne njegov advert.
2. Otvori ga i prijavi se lozinkom za pridruživanje.
3. Propuštene objave stižu jedna po jedna. Objavu napiši kao poruku u chatu.

Administratorskom lozinkom dobivaš i pristup njegovim postavkama. Tada njime
upravljaš preko radija, istim naredbama kao preko USB-a. Neke naredbe rade
samo preko USB-a, npr. `set freq` i `erase`.

Naredbom `room.post <text>` objavljuješ poruku u ime samog room servera,
primjerice obavijest.

Sve naredbe, s opisom i početnom vrijednošću, naći ćeš na stranici
[CLI naredbe](/guides/cli/).
