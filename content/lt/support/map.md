---
title: Tavo mazgo nėra žemėlapyje
lead: Tavo mazgas veikia, bet žemėlapyje jo nesimato. Kiekvienas žemėlapis apie mazgus sužino savaip, todėl pirmiausia išsiaiškink, į kurį žemėlapį žiūri.
description: MeshCore mazgo nėra žemėlapyje? Į MeshCore žemėlapį mazgą turi įtraukti pats, MeshCore Analyzer reikia, kad stebėtojas išgirstų jo skelbimą, o abiem reikia vietos. Patikrinta su programine įranga 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Šis puslapis parašytas pagal MeshCore programinę įrangą 1.19.0. [Žemėlapių puslapyje](/map/)
rasi Europos ir kiekvienos šalies žemėlapius.

## MeshCore žemėlapis {#meshcore-map}

[MeshCore žemėlapyje](https://map.meshcore.io) matyti tik tie mazgai, kuriuos įtraukė jų savininkas.
Savaime ten niekas neatsiranda.

- **Tavo kompanionas:** programėlėje atidaryk meniu viršuje dešinėje, tada
  `Internet Map` ir pasirink `Add me to the Map`.
- **Tavo retransliatorius ar kambario serveris:** kontaktų sąraše atidaryk meniu
  šalia jo, tada `Share` ir pasirink `Upload to Internet Map`.

Pašalinti juos vėl gali tuo pačiu kompanionu.

## MeshCore Analyzer ir kiti tiesioginiai žemėlapiai {#live}

Tiesioginiame žemėlapyje mazgas atsiranda, kai stebėtojas išgirsta jo skelbimą. Stebėtojas
yra retransliatorius, kuris per MQTT praneša, ką girdi.

- **Išsiųsk skelbimą.** Pagal numatytuosius nustatymus retransliatorius siunčia flood
  skelbimą tik kas 47 valandas. Įrengęs retransliatorių, vieną kartą išsiųsk `advert`
  per nuotolinį prisijungimą arba per USB. Tada žemėlapis apie jį sužinos iš karto.
- **Stebėtojas turi jį išgirsti.** Jei šalia tavęs nėra stebėtojo, tavo skelbimai
  niekada nepasieks žemėlapio. Puslapyje [Tinklas](/network/) matyti, kur yra stebėtojai.
  Puslapyje [MQTT tavo stebėtojui](/guides/mqtt/) rasi, kaip savo retransliatorių
  paversti stebėtoju.

## Kiekvienam žemėlapiui reikia vietos {#location}

Mazgo be vietos negali parodyti joks žemėlapis. Kompanionui vietą nustatyk
programėlėje. Retransliatoriui ar kambario serveriui ją nustatyk taip:

```
set lat 52.0907
set lon 5.1214
```

Naudok retransliatoriaus vietos platumą ir ilgumą, o ne savo namų.

**Vis tiek nepavyksta?** Paklausk savo [vietinės grupės](/community/) arba peržiūrėk kitas
[problemas](/support/).
