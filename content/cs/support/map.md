---
title: Tvůj uzel není na mapě
lead: Tvůj uzel funguje, ale mapa ho neukazuje. Každá mapa se o uzlech dozvídá jinak, proto nejdřív zjisti, na kterou mapu se díváš.
description: Uzel MeshCore není na mapě? Na mapu MeshCore ho musíš přidat sám, MeshCore Analyzer potřebuje observer, který zachytí jeho advert, a obě mapy potřebují polohu. Ověřeno s firmwarem 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Tato stránka vychází z firmwaru MeshCore 1.19.0. Na [stránce s mapami](/map/)
najdeš mapy pro Evropu i pro jednotlivé země.

## Mapa MeshCore {#meshcore-map}

[Mapa MeshCore](https://map.meshcore.io) ukazuje jen uzly, které přidal jejich
majitel. Sám od sebe se tam žádný uzel neobjeví.

- **Tvůj companion:** v aplikaci otevři nabídku vpravo nahoře, pak
  `Internet Map` a zvol `Add me to the Map`.
- **Tvůj repeater nebo room server:** v seznamu kontaktů otevři nabídku vedle
  něj, pak `Share` a zvol `Upload to Internet Map`.

Ze stejného companionu je zase odebereš.

## MeshCore Analyzer a další živé mapy {#live}

Živá mapa ukáže uzel, jakmile observer zachytí jeho advert. Observer je
repeater, který přes MQTT hlásí, co slyší.

- **Pošli advert.** Repeater ve výchozím nastavení posílá flood advert jen
  každých 47 hodin. Když nový repeater postavíš, pošli jednou `advert`, přes
  vzdálené přihlášení nebo přes USB. Mapa se o něm tak dozví hned.
- **Musí ho zachytit observer.** Když poblíž nemáš žádný observer, tvoje
  adverty se na mapu nikdy nedostanou. Na stránce [Síť](/network/) uvidíš,
  kde observery jsou. Návod [MQTT na tvém observeru](/guides/mqtt/) ukazuje,
  jak z vlastního repeateru udělat observer.

## Každá mapa potřebuje polohu {#location}

Uzel bez polohy nemá na žádné mapě své místo. U companionu ji nastavíš v aplikaci.
U repeateru nebo room serveru ji nastavíš takto:

```
set lat 52.0907
set lon 5.1214
```

Zadej zeměpisnou šířku a délku místa, kde stojí repeater, ne svého domu.

**Pořád si nevíš rady?** Zeptej se své [místní skupiny](/community/) nebo se
podívej na další [problémy](/support/).
