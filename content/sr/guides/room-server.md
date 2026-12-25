---
title: Postavi room server
lead: Room server je oglasna tabla za tvoje područje. Ljudi koji su bili van dometa prijave se kasnije i dobiju objave koje su propustili.
description: 'Postavi MeshCore room server: flešuj ga, podesi preset, ime i lozinke, postavi ga tamo gde ga mesh dohvata i prijavi se iz aplikacije. Provereno na firmveru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Ova stranica prati MeshCore firmver 1.19.0.

Poruka na kanalu stiže samo do ljudi koji su u tom trenutku u dometu. Room
server čuva objave. Kad se prijaviš, on ti pošalje one koje si propustio, a
najviše poslednje 32. Lokalna grupa ga koristi za obaveštenja i beleške sa
sastanaka.

## Šta prvo treba da znaš {#limits}

- **Objave čuva samo u memoriji.** Ponovno pokretanje ili nestanak struje ih briše. Obezbedi mu stabilno napajanje.
- **Podrazumevano ne ponavlja.** Za to stavi [repetitor](/repeater-guide/) na zasebnu pločicu.
- **Objava može da ima do 151 bajt**, nešto manje od tekstualne poruke.

## 1. Flešuj ga {#flash}

Odgovara svaka ploča sa [stranice uređaja](/devices/) uz koju piše room server.
Otvori [flešer](/firmware/flasher/), izaberi svoju ploču, pa izaberi
**Room server**.

MeshCore firmver radi na LoRa pločama, a ne na računaru Raspberry Pi.
U izvornom kodu postoji room server verzija za Raspberry Pi Pico W, malu
mikrokontrolersku ploču.

## 2. Podesi ga preko USB-a {#setup}

Ostavi pločicu na USB kablu. Otvori [serijsku konzolu](/firmware/console/) u pregledaču Chrome, Edge ili Opera i ukucaj ove komande:

| Šta | Komanda |
| --- | --- |
| Preset tvog područja | `set radio <freq>,<bw>,<sf>,<cr>` |
| Njegovo ime | `set name <name>` |
| Administratorska lozinka | `password <new password>` |
| Lozinka za ulazak | `set guest.password <password>` |
| Njegova pozicija, opciono | `set lat <lat>` i `set lon <lon>` |
| Restart | `reboot` |

U [Preporučenim podešavanjima](/guides/settings/) su vrednosti preseta za svako područje.
Bez pravog preseta room server ne čuje mesh.

**Promeni administratorsku lozinku.** Na početku je `password`, i svako ko se
prijavi njome postaje administrator. Od verzije 1.19 mora da se razlikuje od lozinke za
ulazak.

**Izaberi lozinku za ulazak.** Većina verzija počinje sa `hello`; `get
guest.password` prikazuje tvoju. Svako ko je zna može da čita i objavljuje. Daj je
ljudima koje želiš u sobi.

**Pusti druge da čitaju bez lozinke**, ako želiš: posle `set allow.read.only on`
svako može da uđe i čita, ali ne i da objavljuje. Podrazumevano je isključeno, i tada pogrešna lozinka
ne dobija odgovor.

## 3. Postavi ga {#place}

Postavi ga tamo gde ga čuje neki repetitor iz mesh mreže. On šalje flood advert
na svakih 47 sati, da bi ga drugi mogli da dodaju. Kad ga postaviš, jednom
unesi `advert`, da niko ne bi morao toliko da čeka.

## 4. Prijavi se iz aplikacije {#login}

1. Pronađi room server među kontaktima. Pojavljuje se kad do tebe stigne
   njegov advert.
2. Otvori ga i prijavi se lozinkom za ulazak.
3. Propuštene objave stižu jedna po jedna. Objavu pišeš kao poruku u
   četu.

Sa administratorskom lozinkom dobijaš i pristup njegovim podešavanjima. Tada
njime upravljaš preko radija, istim komandama kao preko USB-a. Neke komande
rade samo preko USB-a, na primer `set freq` i `erase`.

Komandom `room.post <text>` objavljuješ poruku u ime samog room servera, na
primer obaveštenje.

Sve komande, sa opisom i početnom vrednošću, naći ćeš na stranici
[CLI komande](/guides/cli/).
