---
title: Aplikacija ne najde vozlišča ali ne ohrani povezave z njim
lead: 'Aplikacija MeshCore tvojega vozlišča ne vidi prek Bluetootha, seznanjanje ne uspe ali pa se povezava ves čas prekinja. Najprej preveri vdelano programsko opremo: to je najpogostejši vzrok.'
description: Aplikacija MeshCore ne najde tvojega vozlišča prek Bluetootha? Preveri naloženo vdelano programsko opremo, kodo za seznanjanje, staro seznanitev v telefonu in reševalni način. Preverjeno z vdelano programsko opremo 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Ta stran velja za vdelano programsko opremo MeshCore 1.19.0.

## 1. Preveri, ali je na plošči Bluetooth companion {#firmware}

Z aplikacijo prek Bluetootha komunicira samo vdelana programska oprema companion za Bluetooth.

- **Companion USB** deluje samo prek kabla.
- **Repetitor in sobni strežnik** Bluetootha sploh nimata. Do njiju dostopaš prek
  mreže s svojim companionom ali prek USB v
  [serijski konzoli](/firmware/console/).

Vdelano programsko opremo znova naloži s [programom za nalaganje](/firmware/flasher/) in izberi
companion za Bluetooth.

## 2. Koda za seznanjanje {#pin}

Aplikacija te vpraša za PIN. Če ima plošča zaslon, ga prikaže na njem. Brez
zaslona je privzeta koda `123456`.

## 3. Seznanjanje vedno znova ne uspe {#pairing}

V telefonu je morda shranjeno še staro seznanjanje, na primer potem ko si na ploščo znova
naložil vdelano programsko opremo. Odstrani vozlišče iz nastavitev Bluetootha v telefonu, izklopi in
vklopi Bluetooth ter ponovi seznanjanje.

## 4. Povezava se ves čas prekinja {#drops}

Telefon imej blizu vozlišča. Heltec V3 ima majhno vgrajeno anteno za Bluetooth,
ki seže le nekaj metrov.

## 5. Nič ne pomaga {#rescue}

**Nekatere plošče imajo uporabniški gumb**, na primer nekatere plošče RAK in Heltec T114.
Če ga pridržiš v prvih 8 sekundah po zagonu plošče, companion odpre reševalno
konzolo prek USB. V konzoli na
[flasher.meshcore.io](https://flasher.meshcore.io) z `set pin <pin>` nastaviš nov
PIN za Bluetooth, z `erase` pa napravo izbrišeš.

**Začni znova.** V programu za nalaganje izbriši pomnilnik flash in znova naloži
companion za Bluetooth. S tem izbrišeš tudi svoj ključ in svoje stike: če se aplikacija
še poveže, najprej izvozi nastavitve in jih potem uvozi.

**Še vedno ne gre?** Vprašaj svojo [lokalno skupino](/community/) ali si oglej druge
[težave](/support/).
