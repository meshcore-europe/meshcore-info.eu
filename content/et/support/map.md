---
title: Sinu sõlm ei ole kaardil
lead: Sinu sõlm töötab, kuid kaart seda ei näita. Iga kaart saab sõlmedest teada omal moel. Seepärast selgita kõigepealt välja, millist kaarti sa vaatad.
description: MeshCore'i sõlm ei ole kaardil? MeshCore'i kaardile pead sõlme ise lisama. MeshCore Analyzeris peab vaatleja selle kuulutust kuulma. Mõlemad vajavad asukohta. Kontrollitud püsivara 1.19.0 järgi.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

See leht põhineb MeshCore'i püsivaral 1.19.0. [Kaartide lehel](/map/) on
kaardid kogu Euroopa ja iga riigi kohta.

## MeshCore'i kaart {#meshcore-map}

[MeshCore'i kaart](https://map.meshcore.io) näitab ainult sõlmi, mille omanik
on sinna lisanud. Iseenesest ei ilmu sinna midagi.

- **Sinu companion:** ava rakenduses paremas ülanurgas menüü, seejärel
  `Internet Map` ja vali `Add me to the Map`.
- **Sinu repiiter või room server:** ava kontaktide loendis selle kõrval olev
  menüü, seejärel `Share` ja vali `Upload to Internet Map`.

Kaardilt eemaldamiseks kasuta sama companioni.

## MeshCore Analyzer ja teised reaalajas kaardid {#live}

Reaalajas kaart näitab sõlme siis, kui vaatleja on selle kuulutust kuulnud.
Vaatleja on repiiter, mis edastab kuuldu MQTT kaudu.

- **Saada kuulutus.** Vaikimisi saadab repiiter üleujutusega kuulutuse ainult
  iga 47 tunni järel. Kui oled repiitri üles pannud, saada kaugsisselogimise
  või USB kaudu üks kord käsk `advert`, et kaart saaks sellest kohe teada.
- **Vaatleja peab seda kuulma.** Kui sinu lähedal vaatlejat pole, ei jõua sinu
  kuulutused kunagi kaardile. [Võrgu lehelt](/network/) näed, kus vaatlejad
  asuvad. Juhend [MQTT sinu vaatlejal](/guides/mqtt/) näitab, kuidas oma
  repiitrist vaatleja teha.

## Iga kaart vajab asukohta {#location}

Ilma asukohata sõlmel pole üheski kaardil kohta. Companionil määra asukoht
rakenduses. Repiitril või room serveril määra see käskudega:

```
set lat 52.0907
set lon 5.1214
```

Kasuta repiitri asukoha laius- ja pikkuskraadi, mitte oma kodu koordinaate.

**Ikka ei õnnestu?** Küsi oma [kohalikult grupilt](/community/) või vaata
teisi [probleeme](/support/).
