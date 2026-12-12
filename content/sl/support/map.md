---
title: Tvojega vozlišča ni na zemljevidu
lead: Tvoje vozlišče deluje, a ga zemljevid ne prikaže. Vsak zemljevid za vozlišča izve na svoj način. Najprej ugotovi, kateri zemljevid gledaš.
description: Vozlišča MeshCore ni na zemljevidu? Na zemljevid MeshCore moraš vozlišče dodati sam, pri MeshCore Analyzer mora opazovalec slišati njegovo najavo, oba pa potrebujeta lokacijo. Preverjeno z vdelano programsko opremo 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Ta stran velja za vdelano programsko opremo MeshCore 1.19.0. Na [strani z
zemljevidi](/map/) najdeš zemljevide za Evropo in za vsako državo.

## Zemljevid MeshCore {#meshcore-map}

[Zemljevid MeshCore](https://map.meshcore.io) prikaže samo vozlišča, ki jih je
dodal njihov lastnik. Nič se ne pojavi samo od sebe.

- **Tvoj companion:** v aplikaciji odpri meni zgoraj desno, nato
  `Internet Map` in izberi `Add me to the Map`.
- **Tvoj repetitor ali sobni strežnik:** na seznamu stikov odpri meni ob
  njem, nato `Share` in izberi `Upload to Internet Map`.

Z istim companionom jih tudi odstraniš.

## MeshCore Analyzer in drugi zemljevidi v živo {#live}

Zemljevid v živo prikaže vozlišče, ko opazovalec sliši njegovo najavo.
Opazovalec je repetitor, ki prek MQTT sporoča, kar sliši.

- **Pošlji najavo.** Repetitor privzeto pošlje najavo s poplavljanjem le vsakih
  47 ur. Ko ga postaviš, enkrat pošlji `advert` prek oddaljene prijave ali
  prek USB, da zemljevid zanj izve takoj.
- **Opazovalec ga mora slišati.** Če v tvoji bližini ni opazovalca, tvoje
  najave nikoli ne pridejo do zemljevida. Na strani [Omrežje](/network/) vidiš,
  kje so opazovalci. V vodiču [MQTT na tvojem opazovalcu](/guides/mqtt/)
  izveš, kako svoj repetitor spremeniš v opazovalca.

## Vsak zemljevid potrebuje lokacijo {#location}

Vozlišče brez lokacije nima mesta na nobenem zemljevidu. Na companionu jo
nastaviš v aplikaciji. Na repetitorju ali sobnem strežniku jo nastaviš s tema
ukazoma:

```
set lat 52.0907
set lon 5.1214
```

Vnesi zemljepisno širino in dolžino mesta, kjer stoji repetitor, ne svoje hiše.

**Še vedno ne gre?** Vprašaj svojo [lokalno skupino](/community/) ali poglej
druge [težave](/support/).
