---
title: Poruke u grupi bez repetitora
lead: Na planinarenju, na brodu ili na festivalskoj livadi možda te ne doseže nijedan repetitor. Tvoji se čvorovi i dalje čuju u izravnom dometu, a repetitor koji poneseš vodi te dalje.
description: 'Koristi MeshCore u grupi tamo gdje te ne doseže nijedan repetitor: šalji poruke u izravnom dometu, ponesi vlastiti repetitor ili uključi Repeat Mode na 869.495 MHz. Provjereno na firmwareu 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Ova stranica opisuje MeshCore firmware 1.19.0.

## U izravnom dometu {#direct}

Companioni su čvorovi s kojih šalješ poruke. Kad su u izravnom dometu,
čuju se i bez repetitora. Ne treba ti ništa dodatno.

- Svima postavi isti preset.
- Za izravne poruke svaka strana mora imati drugu kao kontakt.
  Pošalji advert; u dometu je dovoljan advert bez skokova (zero-hop).
- Za cijelu grupu koristi privatni kanal sa zajedničkim ključem ili
  hashtag kanal.

Zidovi, brda i ljudska tijela smanjuju domet.

## Ponesi repetitor {#repeater}

Repetitor je čvor koji prosljeđuje poruke. Repetitor koji sam poneseš
najbolji je način da dosegneš dalje. U [flasheru](/firmware/flasher/) flashaj
pločicu kao repetitor. Zatim mu postavi svoj preset, ime i novu
administratorsku lozinku. Korake ćeš naći u [vodiču za repetitor](/repeater-guide/#config).

Postavi ga što više možeš: na šatorski stup, jarbol ili brdo. Napajaš ga
power bankom ili baterijom.

Na svojim čvorovima ne mijenjaš uobičajene postavke. Čim je neki od
repetitora mesha u blizini, ponovno si na meshu.

- **Regija.** Novi repetitor prosljeđuje poruke bez regije. Šalje li nečija
  aplikacija poruke s regijom, kao zadanom regijom ili na kanalu? Dodaj tu regiju
  repetitoru ili je obriši u aplikaciji.
- **Vrijeme emitiranja.** Upiši `set dutycycle 10`. Repetitor počinje s 50%,
  a europsko ograničenje u ovom pojasu je 10%.

Repetitor koji se pomiče ruši rute koje su naučili tvoji čvorovi. U
aplikaciji resetiraj put do kontakta ili koristi kanal.

[Room server](/guides/room-server/) čuva zadnje 32 objave za one koji su
bili izvan dometa. Prema zadanim postavkama ne prosljeđuje poruke.

## Repeat Mode {#repeat-mode}

Kad uključiš Repeat Mode, i companion prosljeđuje poruke. Postoji od
firmwarea 1.13 i radi samo na 3 frekvencije: 433.000, 869.495 i
918.000 MHz. U Europi odgovara samo 869.495 MHz. 433.000 leži malo ispod
pojasa bez licence, a 918 u velikom dijelu Europe ima vrlo strogo ograničenje.

Zbog njegovih ograničenja koristi ga tek u krajnjoj nuždi:

- **Napuštaš mesh.** Nijedan europski preset ne koristi 869.495 MHz. Svi u
  grupi prebacuju se na iste 4 radijske vrijednosti, a poslije natrag.
- **Koristi širinu pojasa 62.5 ili 125 kHz.** S 250 kHz izlaziš preko ruba
  pojasa, koji se proteže od 869.4 do 869.65 MHz.
- **Barem jedan čvor ima uključen Repeat Mode.**
- **Neka grupa bude mala.** Firmware ne ograničava koliko se daleko poruka
  prosljeđuje.
- **Šalji malo.** Zakonsko ograničenje je 10% vremena, a companion te ne
  zaustavlja prije 50%.

## Testiraj kod kuće {#test}

Sve postavi prije polaska. Udalji se od ostalih i provjeri gdje
poruke prestaju stizati. Napuni svaki čvor i spakiraj rezervnu bateriju.

## Hitni slučajevi {#emergencies}

Ne oslanjaj se na MeshCore za poziv u pomoć: možda nitko nije u
dometu, a nitko ni ne mora slušati. U planinama nosi osobni lokacijski
odašiljač (PLB). Na moru nosi PLB i VHF radiostanicu.
