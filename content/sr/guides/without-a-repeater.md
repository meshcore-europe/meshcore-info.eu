---
title: Poruke u grupi bez repetitora
lead: Na planinarenju, na brodu ili na festivalu možda te nijedan repetitor ne dohvata. Tvoji čvorovi se i dalje čuju u direktnom dometu, a repetitor koji poneseš vodi te dalje.
description: 'Koristi MeshCore u grupi tamo gde te nijedan repetitor ne dohvata: šalji poruke u direktnom dometu, ponesi svoj repetitor ili koristi Repeat Mode na 869.495 MHz. Provereno na firmveru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Ova stranica prati MeshCore firmver 1.19.0.

## U direktnom dometu {#direct}

Companion uređaji su čvorovi sa kojih šalješ poruke. Kada su u direktnom dometu, čuju se
međusobno bez repetitora. Ne treba ti ništa dodatno.

- Svi u grupi podese isti preset.
- Za direktne poruke oboje morate imati jedno drugo kao kontakt. Pošalji
  advert. U dometu je dovoljan advert sa nula hopova.
- Za celu grupu koristi privatni kanal sa zajedničkim ključem ili hashtag
  kanal.

Zidovi, brda i ljudska tela smanjuju domet.

## Ponesi repetitor {#repeater}

Repetitor je čvor koji prosleđuje poruke. Repetitor koji sam poneseš je
najbolji način da stigneš dalje. Flešuj ploču kao repetitor u
[flešeru](/firmware/flasher/). Zatim mu podesi svoj preset, ime i novu
administratorsku lozinku. Korake nalaziš u [vodiču za repetitor](/repeater-guide/#config).

Postavi ga što je više moguće: na motku šatora, na jarbol ili na brdo. Napajaš ga
iz power banka ili baterije.

Tvoji čvorovi zadržavaju uobičajena podešavanja. Čim ti je neki repetitor
iz mesh mreže blizu, opet si na njoj.

- **Region.** Novi repetitor prosleđuje poruke bez regiona. Šalje li nečija
  aplikacija poruke sa regionom, kao podrazumevani region ili na kanalu? Dodaj
  taj region repetitoru ili ga obriši u aplikaciji.
- **Vreme emitovanja.** Ukucaj `set dutycycle 10`. Repetitor počinje sa 50%,
  a evropsko ograničenje u ovom opsegu je 10%.

Repetitor koji se pomera remeti rute koje su tvoji čvorovi naučili. U aplikaciji
resetuj putanju do kontakta ili koristi kanal.

[Room server](/guides/room-server/) čuva poslednje 32 objave za ljude koji
su bili van dometa. Podrazumevano ne prosleđuje poruke.

## Repeat Mode {#repeat-mode}

Kada uključiš Repeat Mode, i companion prosleđuje poruke. Ova opcija postoji od
firmvera 1.13 i radi samo na 3 frekvencije: 433.000, 869.495 i
918.000 MHz. U Evropi odgovara samo 869.495 MHz. 433.000 je malo ispod
opsega bez licence, a za 918 u većem delu Evrope važi veoma strogo ograničenje.

Zbog njegovih ograničenja koristi ga samo kao poslednje rešenje:

- **Napuštaš mesh mrežu.** Nijedan evropski preset ne koristi 869.495 MHz. Svi
  u grupi prelaze na iste 4 radio vrednosti, a posle se vraćaju.
- **Koristi propusni opseg od 62.5 ili 125 kHz.** Sa 250 kHz prelaziš ivicu
  opsega, koji ide od 869.4 do 869.65 MHz.
- **Bar jedan čvor ima uključen Repeat Mode.**
- **Neka grupa bude mala.** Firmver ne ograničava koliko daleko se poruka
  prosleđuje.
- **Šalji malo.** Zakonsko ograničenje je 10% vremena, a companion te ne
  zaustavlja pre 50%.

## Testiraj kod kuće {#test}

Podesi sve pre polaska. Udalji se od ostalih i vidi gde poruke
prestaju da stižu. Napuni svaki čvor i spakuj rezervnu bateriju.

## Hitni slučajevi {#emergencies}

Ne oslanjaj se na MeshCore za pozivanje pomoći: možda niko nije u
dometu, a niko ne mora da sluša. U planinama nosi lični lokatorski
predajnik (PLB). Na moru nosi PLB i VHF radio.
