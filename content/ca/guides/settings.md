---
title: Paràmetres recomanats
layout: settings
lead: El preset de ràdio de la teva zona i els paràmetres que han canviat els teus veïns. Tria el teu país, configura el preset i copia les ordres.
description: El preset de ràdio de MeshCore per zona d'Europa, les seves regions i la configuració de repetidor i companion que han canviat els grups locals, amb les ordres.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Cada zona d'aquí sota fa servir el seu propi preset de ràdio, o canvia uns quants valors per defecte de MeshCore. Tot el que no surt a la llista es queda amb el valor per defecte. Així, només canvies el que ha canviat la teva zona. Un repetidor retransmet els missatges per a tothom. Un companion és el node des del qual envies missatges: vinculat al teu mòbil o portàtil per Bluetooth o USB, o bé amb pantalla pròpia.

La [guia del repetidor](/repeater-guide/#config) mostra com accedir a la línia d'ordres del teu repetidor. La [consola sèrie](/firmware/console/) d'aquest web és on escrius tu mateix les ordres. Sota cada apartat també pots enviar-ne la configuració per USB. Consulta els [límits legals](/repeater-guide/#legal) a 868 MHz.

**Només tens un companion?** Llavors d'aquesta pàgina et calen 2 coses: el preset de la teva zona i la seva regió, si en fa servir una. La resta és per a la gent que porta un repetidor.

## Mantén el trànsit baix {#traffic}

Aquests ajustos valen per a totes les zones. Cada repetidor retransmet tots els missatges d'inundació que rep. Un missatge teu costa una transmissió, més una per cada repetidor que el rep. Amb el cicle de treball del 10%, un repetidor pot transmetre 360 segons cada hora. Un missatge de canal curt triga uns 0,5 segons amb el preset EU/UK (Narrow). Amb un preset SF7, com Netherlands, en triga 0,23. Així, un repetidor en pot retransmetre unes 650 o 1.500 per hora. Tothom al seu voltant comparteix aquesta xifra. Un missatge que arriba més lluny del que cal en gasta una part.

**Envia a la regió més petita que arribi a les persones a qui escrius.**
Les regions van encaixades l'una dins de l'altra: un país, una província, un
grup local, cadascun amb el seu codi, com ara `nl`, `nl-ov` i `nl-ov-zwo`. Un
missatge per a `nl-ov-zwo` es queda als repetidors d'aquest grup. Un repetidor
només retransmet les regions que té configurades: tenir `nl` no fa que
retransmeti `nl-ov`. Posa cada repetidor a totes les regions on dona servei, i
només en aquestes; el teu [grup local](/community/) sap quines són.

**A prop d'una frontera, acorda les regions amb els teus veïns.** Un repetidor
a prop d'un altre país també pot incloure la regió d'aquell país, com ara `fr` a
la banda alemanya del Rin. Aleshores fa passar els missatges d'aquella regió a
l'altre costat de la frontera. Primer, acorda-ho amb el grup de l'altra banda.

**Limita el que el teu repetidor retransmet.** Aquests ajustos mantenen a prop
de casa el trànsit que no necessita arribar lluny:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: els adverts, que anuncien un node a la xarxa mesh, fan
  3 salts com a màxim.
- `flood.max.unscoped 1`: un missatge sense regió passa per un repetidor com a
  màxim.

**Mira què costen els anuncis.** A la malla de Montreal, més d'1 de cada 6 paquets
era un anunci: 188.927 d'1.051.112 en 30 dies, comptats el 20 de setembre de 2026.
Ara els seus operadors recomanen
[menys anuncis i un límit de salts més baix](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Aquests valors són els de Montreal. Si la teva zona ha canviat aquests ajustos, els
seus valors són a la llista de sota.

## Preset més ràpid o menys trànsit? {#faster}

En una malla amb molt de trànsit, els paquets col·lideixen i es perden missatges. Aleshores, alguns grups passen a un preset més ràpid. Un spreading factor (SF) més baix envia cada paquet en menys temps, però no arriba tan lluny.

La comunitat neerlandesa ho va mesurar del 6 al 8 de març de 2026, amb 138 parells de nodes
de 24 operadors. El seu
[informe de la prova d'SF](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) en va treure aquestes conclusions:

- En els mateixos parells, el 33,5% de les traces van arribar a l'altre extrem
  amb SF8, el 59,6% amb SF7 i el 51,5% amb SF6.
- Segons l'estimació de l'informe, SF7 és 3 dB menys sensible que SF8.
- La congestió va ser la causa principal de les traces fallides. El spreading
  factor va quedar en segon lloc.

En aquella malla, els paquets més curts van compensar els 3 dB. Ara els Països Baixos
fan servir SF7, i [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) n'explica
la configuració pas a pas.

Portugal va triar SF7 per a 868 MHz l'octubre de 2025. L'
[estudi](https://www.meshcore.pt/en/docs/articles/estudo868) calcula el
temps que tarda cada paquet. L'article de
[continuació](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
mostra per què un canal estret a 869.618 MHz es manté lluny de LoRaWAN, una xarxa
que fan servir molts sensors.

Els grups d'Hamburg i Kiel van provar SF7 el 14 de novembre de 2026, i el MeshCore
Analyzer en va fer les mesures. Els observadors que van passar a SF7 van estar menys temps rebent.
La proporció de connexions que es van mantenir va quedar dins la variació dels dies normals.
Els [resultats](https://meshcore-analyzer.eu/#sf7-hamburg-results) són en alemany.
Després, els operadors de repetidors de HanseMesh van votar SF7 per 16 vots a 2. Hamburg i
rodalia
[el fan servir des del 6 de desembre de 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Prova primer de reduir el trànsit.** Els ajustos de l'apartat
[mantén el trànsit baix](#traffic) no et fan perdre abast. Passa a un preset nou
alhora amb tots els nodes de la zona: un node només sent els nodes del seu preset.
Acorda-ho amb el teu [grup local](/community/).
