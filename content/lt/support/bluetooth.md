---
title: Programėlė neranda tavo mazgo arba nepalaiko ryšio
lead: 'MeshCore programėlė nemato tavo mazgo per Bluetooth, susiejimas nepavyksta arba ryšys vis nutrūksta. Pirmiausia patikrink programinę įrangą: dažniausiai problema būna joje.'
description: MeshCore programėlė neranda tavo mazgo per Bluetooth? Patikrink įrašytą programinę įrangą, susiejimo kodą, seną susiejimą telefone ir gelbėjimo režimą. Patikrinta su programine įranga 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Šis puslapis atitinka MeshCore programinę įrangą 1.19.0.

## 1. Patikrink, ar plokštėje yra Bluetooth kompanionas {#firmware}

Su programėle per Bluetooth jungiasi tik Bluetooth kompaniono programinė įranga.

- **USB kompanionas** veikia tik per kabelį.
- **Retransliatorius ir kambario serveris** Bluetooth neturi visai. Juos pasieki
  per mesh tinklą iš savo kompaniono arba per USB
  [nuoseklioje konsolėje](/firmware/console/).

Įrašyk programinę įrangą iš naujo su [diegimo įrankiu](/firmware/flasher/) ir
pasirink Bluetooth kompanioną.

## 2. Susiejimo kodas {#pin}

Programėlė paprašys PIN kodo. Plokštė su ekranu jį parodo. Jei ekrano nėra,
numatytasis kodas yra `123456`.

## 3. Susiejimas vis nepavyksta {#pairing}

Tavo telefone gali būti likęs senas susiejimas, pavyzdžiui, jei iš naujo
įrašei programinę įrangą į plokštę. Pašalink mazgą iš telefono Bluetooth
nustatymų, išjunk ir vėl įjunk Bluetooth, tada susiek iš naujo.

## 4. Ryšys vis nutrūksta {#drops}

Laikyk telefoną arti mazgo. Heltec V3 įmontuota Bluetooth antena yra maža ir
siekia tik kelis metrus.

## 5. Niekas nepadeda {#rescue}

**Kai kurios plokštės turi naudotojo mygtuką**, pavyzdžiui, kai kurios RAK
plokštės ir Heltec T114. Paspausk ir laikyk jį per pirmąsias 8 sekundes po
plokštės paleidimo. Tada kompanionas atidarys gelbėjimo konsolę per USB.
Konsolėje svetainėje [flasher.meshcore.io](https://flasher.meshcore.io)
komanda `set pin <pin>` nustato naują Bluetooth PIN kodą, o `erase` ištrina
visą įrenginį.

**Pradėk iš naujo.** Diegimo įrankyje ištrink flash atmintį ir vėl įrašyk
Bluetooth kompanioną. Taip ištrinsi ir savo raktą bei kontaktus. Jei programėlė
dar prisijungia, pirmiausia eksportuok nustatymus, o paskui juos importuok.

**Vis tiek nepavyksta?** Paklausk savo [vietinės grupės](/community/) arba
peržiūrėk kitas [problemas](/support/).
