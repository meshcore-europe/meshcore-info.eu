---
title: El teu repetidor no sent res
lead: El teu repetidor funciona, però a la seva llista no hi surt cap node proper. Revisa el preset, el guany de recepció, l'antena, el soroll de fons i les interferències, en aquest ordre.
description: El teu repetidor MeshCore no sent res? Revisa el preset de ràdio, el guany de recepció reforçat, l'antena, el soroll de fons i les interferències a prop de la freqüència, amb les ordres per a cada cas. Comprovat amb el firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Aquesta pàgina segueix el firmware 1.19.0 de MeshCore. Escriu les ordres a la
[consola sèrie](/firmware/console/) per USB, o amb un inici de sessió remot des del
teu companion. A la pàgina d'[ordres CLI](/guides/cli/) trobaràs què fa cadascuna.

## 1. Comprova què sent {#check}

`neighbors` mostra els repetidors que ha sentit directament, a partir dels seus 8 últims anuncis.
`stats-radio`, només per USB, mostra el soroll de fons, la intensitat de l'últim senyal
i els errors de recepció.

## 2. El preset coincideix amb la teva zona {#preset}

```
get radio
```

Els 4 valors (freqüència, amplada de banda, factor de dispersió i taxa de codificació) han de
coincidir amb el preset de la [configuració per a la teva zona](/guides/settings/). Si n'hi ha
un de diferent, el repetidor no sent res.

## 3. El guany de recepció reforçat està activat {#rxgain}

```
get radio.rxgain
```

Hauria de dir `on`. Si has actualitzat un repetidor a la 1.14.1 o posterior sense esborrar la
flash, potser el té a `off`. Activa'l amb `set radio.rxgain on`.

## 4. L'antena {#antenna}

Comprova que l'antena està ben cargolada i que és per a 868 MHz. Mira també que el cable
no estigui aixafat ni mullat. La [guia d'antenes](/guides/antenna/) parla dels connectors i
de les pèrdues del cable.

## 5. Llegeix el soroll de fons {#noise}

`stats-radio` mostra el soroll de fons en dBm: el soroll de ràdio que sent el teu repetidor
quan ningú no transmet. Com més baix, més silenci. El 2 de desembre de 2026, la meitat dels
1.543 observadors del [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
marcaven -109 dBm o menys. El quart més silenciós marcava -115 o menys, i la desena part més sorollosa
-91 o més.

- **-110 o menys:** un lloc silenciós. Si tot i així no sent res, la
  causa és als passos 2 a 4.
- **Per sobre de -100:** el teu repetidor està mig sord. Cada dB per sobre de -110 vol dir que
  un node necessita un dB més de senyal per arribar-hi. Per això perd els nodes febles que
  sent un repetidor en un lloc silenciós. Busca un transmissor potent a prop de
  l'antena, com ara una antena de telefonia mòbil al mateix terrat. Després prova el pas 6,
  i un filtre si això no ho resol.

**Tria el filtre.** Un filtre entre la ràdio i l'antena deixa passar la teva
banda i bloqueja la resta. Per a un node de poca potència n'hi ha prou amb un petit filtre SAW.
En un pal amb antenes de telefonia mòbil, o per sobre de la potència nominal del filtre SAW,
fes servir un filtre de cavitat: perd menys i aguanta diversos watts.
La [guia d'antenes](/guides/antenna/#filters) compara tots dos i explica
què has de mirar al full de dades.

Si el teu repetidor també és observador, la seva pàgina al MeshCore Analyzer
mostra un gràfic del seu soroll de fons per hores. Si el soroll fa salts a hores fixes, indica
un transmissor que funciona en aquestes hores.

## 6. Les interferències ensordeixen la ràdio {#agc}

Un transmissor potent a prop de la freqüència del teu repetidor pot deixar-ne la ràdio sorda als
senyals febles. Reiniciar el control de guany de la ràdio cada pocs segons ajuda:

```
set agc.reset.interval 4
```

El valor és en segons, arrodonit a la baixa a un múltiple de 4. El valor `0` el desactiva,
i és el valor per defecte.

**Encara no ho has resolt?** Pregunta al teu [grup local](/community/) o consulta els altres
[problemes](/support/).
