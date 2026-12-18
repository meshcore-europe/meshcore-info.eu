---
title: 'Hub and spoke: una columna vertebral per a la malla?'
lead: Uns quants repetidors elevats com a columna vertebral, amb petites cel·les de companions al voltant. Aquí tens què resoldria això, per què MeshCore encara no ho pot fer i què et porta gairebé fins allà ara mateix.
description: 'Hub and spoke per a MeshCore: una xarxa troncal en una freqüència pròpia o a 2.4 GHz, amb cel·les locals. Què resoldria, què ho impedeix al firmware 1.19.0 i què funciona avui.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

La idea sorgeix cada cop que una malla local s'omple. Avui MeshCore no ho pot fer. Les regions, menys repetidors i més companions et donen la major part del que promet, amb el firmware que ja fas servir. Aquesta pàgina es basa en el firmware 1.19.0 de MeshCore.

## La idea {#idea}

El model hub and spoke divideix la malla en dues capes, com els punts d'accés Wi-Fi d'una oficina:

- **La columna vertebral.** Uns quants repetidors en llocs alts porten el trànsit
  d'una zona a una altra, en una freqüència pròpia o a 2.4 GHz.
- **Les cel·les.** Al voltant de cada lloc de la columna vertebral hi ha una cel·la
  d'uns 10 km amb d'1 a 3 repetidors. Les cel·les veïnes fan servir freqüències
  diferents, i així no es resten temps d'emissió l'una a l'altra.

Un repetidor retransmet els missatges per a tothom. Un companion és el node des del qual envies missatges, vinculat al teu telèfon. En una cel·la, els companions es comuniquen a través dels seus propis repetidors, i només el trànsit cap a llocs més llunyans passa per la xarxa troncal.

## Per què agrada {#why}

Tots els nodes que es senten mútuament comparteixen un canal. Només un d'ells pot emetre alhora. Cada repetidor emet com a màxim 360 segons per hora: el [cicle de treball](/repeater-guide/#duty-cycle) del 10%. Amb un preset SF7 com Netherlands, un missatge curt de canal triga uns 0,23 segons, de manera que un repetidor en retransmet uns 1.500 per hora.

Cada inundació costa una emissió per cada repetidor que la sent. Amb 5
repetidors a l'abast l'un de l'altre, un missatge surt 6 vegades. Imagina't
una ciutat on 10.000 persones envien un missatge cadascuna. A 1.500 per hora,
això són més de 6 hores d'emissió per a cada repetidor.

El model hub and spoke actua sobre tots dos números. Cada cel·la té un canal propi, i
un missatge es queda a la seva cel·la llevat que tingui un destí més llunyà.

## Per què MeshCore ara per ara no ho pot fer {#why-not}

**Un node té una sola ràdio en una sola freqüència.** Un repetidor escolta i emet a
la freqüència que configures. Per fer passar el trànsit entre una cel·la i una xarxa
troncal en una altra freqüència, necessites 2 plaques unides per un pont.
MeshCore ho incorpora: amb un cable sèrie o amb ESP-NOW, l'enllaç Wi-Fi d'Espressif
entre plaques ESP32 (`get bridge.type`).

**Un pont ho transmet tot.** El pont envia a l'altre costat tot el que emet el seu
repetidor. L'altre costat ho torna a inundar. Sense
[regions](/guides/settings/#traffic), cada inundació de cada cel·la arriba a
totes les altres cel·les, i la xarxa troncal no estalvia res. Aquí la feina la fan les regions,
no la freqüència separada.

**Els companions no canvien de cel·la.** Un companion fa servir l'única freqüència
que configures a l'app. MeshCore no té cap manera de posar un companion en una cel·la,
ni de passar-lo a la cel·la següent quan viatges. Totes dues coses requeririen
firmware nou a cada companion i una app que hi participi.

**La banda té espai per a 4 canals.** Els presets europeus de MeshCore se situen entre
869.40 i 869.65 MHz, en una amplada de 250 kHz. Hi caben 4 canals de 62.5 kHz.
Cada node de cada canal respecta el cicle de treball del 10%. Dues ràdios en una
mateixa caixa, en canals veïns, també s'eixorden l'una a l'altra: mentre una emet,
l'altra amb prou feines sent res.

**El 2.4 GHz arriba menys lluny.** A la banda de 2.4 GHz, un node pot radiar com a màxim
100 mW e.i.r.p., amb el guany de l'antena inclòs. A 869 MHz, un repetidor pot radiar
500 mW e.r.p., i en una freqüència que arriba més lluny. Per passar de 10 km, un enllaç a
2.4 GHz necessita visió directa i una antena parabòlica a cada extrem: és un enllaç
fix entre 2 màstils, no una xarxa que canvia tota sola.

**Ningú no gestiona la malla.** Qualsevol pot instal·lar un repetidor, a qualsevol teulada, amb
qualsevol configuració. Una xarxa troncal només funciona si els propietaris dels punts elevats es posen d'acord
sobre les freqüències, les regions i qui s'enllaça amb qui. Per a això cal un grup local, no una
funció del firmware.

## El que funciona avui {#today}

Amb el firmware 1.19.0, aquests passos et donen gairebé tot el que promet el model hub and spoke:

- **Menys repetidors, més companions.** Allà on la malla ja t'arriba,
  un companion a la finestra de les golfes no afegeix trànsit. Un repetidor allà
  afegeix una emissió a cada inundació. Mira [en necessites un?](/repeater-guide/#need)
- **Regions com a cel·les.** Posa cada repetidor només a les regions que cobreix.
  Així, un missatge per a `nl-ov-zwo` es queda amb els repetidors d'aquest grup.
  Això és la cel·la, sense freqüència pròpia.
- **Límits de salts.** `set flood.max.unscoped 1` i `set flood.max.advert 3`
  mantenen a prop de casa el trànsit sense regió. La pàgina de
  [configuració recomanada](/guides/settings/#traffic) els indica per zona.
- **Llocs alts, acordats.** Planifica amb el teu [grup local](/community/) els pocs
  repetidors que enllacen zones: on se situen, quines regions tenen i amb
  quanta potència emeten.
- **Deixa fora les inundacions.** [Fes la malla resistent](/guides/resilient/) mostra
  com detectar una inundació i quin paràmetre l'atura.

## Fonts {#sources}

- Referència d'ordres de MeshCore 1.19.0:
  [pont, regions i límits de salts](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- De 869.40 a 869.65 MHz: [Recomanació CEPT ERC 70-03](https://docdb.cept.org/document/845),
  annex 1, banda h1.7. Consulta els [límits legals](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  apartat 4.3.2.2: com a màxim 20 dBm (100 mW) e.i.r.p. Comprovat el 15 de desembre de 2026.
