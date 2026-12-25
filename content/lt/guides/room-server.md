---
title: Kambario serverio nustatymas
lead: Kambario serveris yra tavo vietovės skelbimų lenta. Žmonės, kurie buvo už ryšio ribų, prisijungia vėliau ir gauna praleistus įrašus.
description: 'Kaip nustatyti MeshCore kambario serverį: įrašyk programinę įrangą, nustatyk profilį, pavadinimą ir slaptažodžius, pastatyk ten, kur jį pasiekia mesh tinklas, ir prisijunk per programėlę. Patikrinta su programine įranga 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Šis puslapis aprašo MeshCore programinę įrangą 1.19.0.

Kanalo žinutę gauna tik tie, kurie tuo metu yra ryšio zonoje. Kambario
serveris įrašus saugo. Kai prisijungi, jis atsiunčia tau praleistus įrašus,
daugiausia 32 paskutinius. Vietinė grupė jį naudoja pranešimams ir susitikimų
užrašams.

## Ką žinoti iš anksto {#limits}

- **Įrašus laiko tik atmintyje.** Paleidimas iš naujo arba elektros dingimas juos ištrina. Užtikrink jam stabilų maitinimą.
- **Pagal numatytuosius nustatymus neretransliuoja.** Tam dėk [retransliatorių](/repeater-guide/) į atskirą plokštę.
- **Įraše telpa iki 151 baito**, šiek tiek mažiau nei tekstinėje žinutėje.

## 1. Įrašyk programinę įrangą {#flash}

Tinka bet kuri plokštė iš [įrenginių puslapio](/devices/), prie kurios
nurodytas kambario serveris. Atidaryk [įrašymo įrankį](/firmware/flasher/),
pasirink savo plokštę ir **Room server**.

MeshCore programinė įranga veikia LoRa plokštėse, o ne Raspberry Pi
kompiuteryje. Jos išeities kode yra kambario serverio versija Raspberry Pi
Pico W, nedidelei mikrovaldiklio plokštei.

## 2. Nustatyk jį per USB {#setup}

Palik plokštę prijungtą USB kabeliu. Atidaryk [nuosekliąją konsolę](/firmware/console/) naršyklėje Chrome, Edge arba Opera ir įvesk šias komandas:

| Kas | Komanda |
| --- | --- |
| Tavo vietovės preset | `set radio <freq>,<bw>,<sf>,<cr>` |
| Jo pavadinimas | `set name <name>` |
| Administratoriaus slaptažodis | `password <new password>` |
| Prisijungimo slaptažodis | `set guest.password <password>` |
| Jo padėtis, neprivaloma | `set lat <lat>` ir `set lon <lon>` |
| Paleisk iš naujo | `reboot` |

Puslapyje [Rekomenduojami nustatymai](/guides/settings/) rasi kiekvienos vietovės preset reikšmes.
Be tinkamo preset kambario serveris negirdi mesh.

**Pakeisk administratoriaus slaptažodį.** Iš pradžių jis yra `password`, ir kiekvienas, kas
su juo prisijungia, tampa administratoriumi. Nuo 1.19 jis turi skirtis nuo prisijungimo
slaptažodžio.

**Pasirink prisijungimo slaptažodį.** Dauguma versijų prasideda nuo `hello`; `get
guest.password` parodo tavąjį. Kiekvienas, kas jį žino, gali skaityti ir rašyti. Duok jį
žmonėms, kuriuos nori matyti kambaryje.

**Leisk kitiems skaityti be slaptažodžio**, jei nori: su `set allow.read.only on`
kiekvienas gali užeiti skaityti, bet ne rašyti. Pagal numatymą tai išjungta, ir tada neteisingas slaptažodis
negauna atsakymo.

## 3. Pastatyk jį {#place}

Pastatyk jį ten, kur jį girdi mesh tinklo retransliatorius. Kas 47 valandas jis
siunčia flood skelbimą, kad kiti galėtų jį pridėti. Pastatęs vieną kartą įvesk
`advert`, kad niekam nereikėtų laukti taip ilgai.

## 4. Prisijunk per programėlę {#login}

1. Surask kambario serverį tarp savo kontaktų. Jis atsiranda, kai tave pasiekia
   jo skelbimas.
2. Atidaryk jį ir prisijunk su prisijungimo slaptažodžiu.
3. Praleisti įrašai ateina po vieną. Įrašą rašyk kaip žinutę pokalbyje.

Su administratoriaus slaptažodžiu pasieksi ir jo nustatymus. Tada jį valdai
per radiją, tomis pačiomis komandomis kaip per USB. Kai kurios komandos veikia
tik per USB, pavyzdžiui, `set freq` ir `erase`.

Su `room.post <text>` paskelbsi žinutę paties kambario serverio vardu,
pavyzdžiui, pranešimą.

Visas komandas, ką jos daro ir kokia jų pradinė reikšmė, rasi puslapyje
[CLI komandos](/guides/cli/).
