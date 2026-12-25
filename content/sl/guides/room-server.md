---
title: Postavi sobni strežnik
lead: Sobni strežnik je oglasna deska za tvoje območje. Kdor je bil izven dosega, se prijavi pozneje in dobi objave, ki jih je zamudil.
description: 'Postavi sobni strežnik za MeshCore: naloži vdelano programsko opremo, nastavi prednastavitev, ime in gesla, ga postavi tam, kjer ga mreža doseže, in se prijavi iz aplikacije. Preverjeno z vdelano programsko opremo 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Ta stran velja za vdelano programsko opremo MeshCore 1.19.0.

Sporočilo v kanalu doseže le tiste, ki so v tistem trenutku v dosegu. Sobni
strežnik objave shrani. Ko se prijaviš, ti pošlje tiste, ki si jih zamudil,
do zadnjih 32. Lokalna skupina ga uporablja za obvestila in zapiske s srečanj.

## Kaj moraš vedeti najprej {#limits}

- **Objave hrani samo v pomnilniku.** Ponovni zagon ali izpad elektrike jih izbriše. Zagotovi mu stabilno napajanje.
- **Privzeto ne ponavlja.** Za to daj [repetitor](/repeater-guide/) na ločeno ploščo.
- **Objava sprejme do 151 bajtov**, nekoliko manj kot besedilno sporočilo.

## 1. Naloži vdelano programsko opremo {#flash}

Deluje vsaka plošča s [strani z napravami](/devices/), pri kateri je naveden
sobni strežnik. Odpri [orodje za nalaganje](/firmware/flasher/), izberi svojo
ploščo in nato **Room server**.

Vdelana programska oprema MeshCore teče na ploščah LoRa, ne na računalniku
Raspberry Pi. V njeni izvorni kodi je različica sobnega strežnika za Raspberry
Pi Pico W, majhno ploščo z mikrokrmilnikom.

## 2. Nastavi ga prek USB {#setup}

Ploščo pusti na kablu USB. Odpri [serijsko konzolo](/firmware/console/) v brskalniku Chrome, Edge ali Opera in vnesi te ukaze:

| Kaj | Ukaz |
| --- | --- |
| Prednastavitev tvojega območja | `set radio <freq>,<bw>,<sf>,<cr>` |
| Njegovo ime | `set name <name>` |
| Skrbniško geslo | `password <new password>` |
| Geslo za vstop | `set guest.password <password>` |
| Njegov položaj, neobvezno | `set lat <lat>` in `set lon <lon>` |
| Ponovni zagon | `reboot` |

V [Priporočenih nastavitvah](/guides/settings/) so vrednosti prednastavitve za vsako območje.
Brez prave prednastavitve sobni strežnik ne sliši mesha.

**Spremeni skrbniško geslo.** Na začetku je `password`, in kdor se prijavi
z njim, postane skrbnik. Od različice 1.19 se mora razlikovati od gesla za
vstop.

**Izberi geslo za vstop.** Večina različic se začne s `hello`; `get
guest.password` pokaže tvoje. Kdor ga pozna, lahko bere in objavlja. Daj ga
ljudem, ki jih želiš imeti v sobi.

**Dovoli drugim branje brez gesla**, če želiš: po `set allow.read.only on`
lahko vsak vstopi in bere, objavljati pa ne more. Privzeto je to izklopljeno, in takrat napačno geslo
ne dobi odgovora.

## 3. Postavi ga {#place}

Postavi ga tja, kjer ga sliši repetitor mreže. Vsakih 47 ur pošlje najavo s
poplavljanjem, da ga drugi lahko dodajo. Ko ga postaviš, enkrat vpiši
`advert`, da nihče ne čaka tako dolgo.

## 4. Prijavi se iz aplikacije {#login}

1. Poišči sobni strežnik med svojimi stiki. Pojavi se, ko te doseže njegova
   najava.
2. Odpri ga in se prijavi z geslom za vstop.
3. Zamujene objave prihajajo ena za drugo. Objavo napišeš kot sporočilo v
   klepetu.

S skrbniškim geslom dobiš dostop tudi do njegovih nastavitev. Takrat ga
upravljaš prek radia, z istimi ukazi kot prek USB. Nekateri ukazi delujejo
samo prek USB, na primer `set freq` in `erase`.

Z ukazom `room.post <text>` objaviš sporočilo v imenu sobnega strežnika, na
primer obvestilo.

Vse ukaze, z opisom delovanja in privzeto vrednostjo, najdeš v
[ukazih CLI](/guides/cli/).
