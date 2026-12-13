---
title: Nodul tău nu apare pe hartă
lead: Nodul tău funcționează, dar o hartă nu îl arată. Fiecare hartă află de noduri în felul ei, așa că verifică întâi la ce hartă te uiți.
description: Nodul MeshCore nu apare pe hartă? Pe harta MeshCore trebuie să îți adaugi singur nodul, iar MeshCore Analyzer are nevoie ca un observator să îi audă anunțul. Ambele au nevoie de o locație. Verificat pentru firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-13'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Pagina aceasta se bazează pe firmware-ul MeshCore 1.19.0. Pe [pagina cu hărți](/map/)
găsești hărțile pentru Europa și pentru fiecare țară.

## Harta MeshCore {#meshcore-map}

[Harta MeshCore](https://map.meshcore.io) arată doar nodurile adăugate de
proprietarii lor. Niciun nod nu apare de la sine.

- **Companionul tău:** în aplicație, deschide meniul din dreapta sus, apoi
  `Internet Map` și alege `Add me to the Map`.
- **Repetorul sau room server-ul tău:** în lista de contacte, deschide meniul
  de lângă el, apoi `Share` și alege `Upload to Internet Map`.

Folosește același companion ca să le scoți de pe hartă.

## MeshCore Analyzer și alte hărți live {#live}

O hartă live arată un nod după ce un observator i-a auzit anunțul. Un
observator este un repetor care raportează prin MQTT ce aude.

- **Trimite un anunț.** Implicit, un repetor trimite un anunț flood doar o dată
  la 47 de ore. După ce instalezi unul, trimite o dată `advert`, prin login de
  la distanță sau prin USB, ca harta să afle de el imediat.
- **Un observator trebuie să îl audă.** Dacă nu ai niciun observator în
  apropiere, anunțurile tale nu ajung niciodată pe hartă. Pe pagina
  [Rețeaua](/network/) vezi unde sunt observatori. Ghidul
  [MQTT pe observatorul tău](/guides/mqtt/) îți arată cum faci din repetorul
  tău un observator.

## Orice hartă are nevoie de o locație {#location}

Un nod fără locație nu are loc pe nicio hartă. Pe un companion, o setezi în
aplicație. Pe un repetor sau un room server, o setezi cu:

```
set lat 52.0907
set lon 5.1214
```

Folosește latitudinea și longitudinea locului unde stă repetorul, nu pe cele
ale casei tale.

**Tot nu merge?** Întreabă [grupul tău local](/community/) sau vezi celelalte
[probleme](/support/).
