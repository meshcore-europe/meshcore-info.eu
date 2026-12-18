---
title: Žiniatinklio diegimo įrankis neveikia
lead: Naršyklė nemato tavo plokštės arba diegimas sustoja pusiaukelėje. Patikrink naršyklę, kabelį ir plokštės režimą.
description: Neveikia MeshCore žiniatinklio diegimo įrankis? Naudok Chrome, Edge arba Opera, duomenų kabelį ir tinkamą prievadą. nRF52 plokštę perjunk į DFU režimą, o Linux sistemoje gauk prieigą prie nuosekliojo prievado. Patikrinta su programine įranga 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Šis puslapis parašytas pagal MeshCore programinę įrangą 1.19.0 ir šios svetainės diegimo įrankį.

## 1. Naudok Chrome, Edge arba Opera {#browser}

[Diegimo įrankis](/firmware/flasher/) jungiasi prie plokštės per naršyklės
nuosekliojo prievado palaikymą. Atidaryk jį kompiuteryje, Chrome, Edge arba Opera naršyklėje.

## 2. Naudok duomenų kabelį {#cable}

Kai kurie USB kabeliai tik krauna. Su tokiu kabeliu plokštė gauna maitinimą,
bet naršyklė jos niekada nemato. Pabandyk kitą kabelį ir junk plokštę tiesiai
į kompiuterį, be šakotuvo.

## 3. Pasirink tinkamą prievadą {#port}

Kai naršyklė paprašys pasirinkti prievadą, atjunk plokštę ir pažiūrėk, kuris
įrašas dingsta. Tai ir yra tavo plokštė.

## 4. Perjunk nRF52 plokštę į DFU režimą {#dfu}

Plokštės su nRF52 lustu, pavyzdžiui, RAK ir Seeed T1000-E, naują programinę
įrangą priima DFU režimu. Svetainėje [flasher.meshcore.io](https://flasher.meshcore.io)
pirma paspausk `Enter DFU mode`, tada įdiek programinę įrangą. Taip pat gali
nukopijuoti UF2 failą iš [diegimo įrankio](/firmware/flasher/) į diską, kurį
plokštė rodo DFU režimu.

## 5. Linux sistemoje suteik sau prieigą prie prievado {#linux}

Linux sistemoje diegimo įrankis gali parodyti klaidą `Failed to open serial port`.
Tavo naudotojui reikia prieigos prie prievado:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Plokštės, kurios jungiasi per paties lusto USB, pavyzdžiui, Heltec V4, vietoj to rodomos
kaip `/dev/ttyACM0`. Komandoje naudok šį pavadinimą. Kad rastum savąjį, paleisk
`ls /dev/ttyACM* /dev/ttyUSB*` su prijungta plokšte ir dar kartą be jos.
Pavadinimas, kuris dingsta, ir yra tavo plokštė.

Arba įtrauk save į grupę `dialout` ir prisijunk iš naujo.

## 6. Įdiegta, bet plokštė nepasileidžia {#erase}

Svetainėje [flasher.meshcore.io](https://flasher.meshcore.io) paspausk `Erase Flash`,
tada įdiek programinę įrangą dar kartą. Taip ištrinsi ir mazgo raktą bei kontaktus.

**Vis tiek nepavyksta?** Paklausk savo [vietinės grupės](/community/) arba
peržiūrėk kitas [problemas](/support/).
