---
title: No apareixen nodes ni contactes
lead: El teu companion està encès, l'app hi està connectada i la llista de contactes continua buida. Revisa aquestes 4 coses, començant per la més probable.
description: MeshCore no et mostra cap node ni contacte? Revisa el preset de ràdio, envia un anunci d'inundació, busca un repetidor a l'abast i comprova el rellotge. Comprovat amb el firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'df4a3078'
  seeded: '2026-12-12'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'b9e83500', '6685312e', 'e5022857', '6c90aa03', 'eb515a45']
  blocks: ['83a99ea7', 'b94e1928', '581cdc25', 'b48d4393', 'ffb1cdc7', '2b8e3c89', '2290e84b', 'b762c6c1', '51486804', 'c545c4d1', '13154768', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Aquesta pàgina segueix el firmware 1.19.0 de MeshCore.

## 1. El teu preset coincideix amb el de la teva zona {#preset}

Dos nodes només es senten entre ells si fan servir la mateixa freqüència, amplada de banda,
factor de dispersió i taxa de codificació. Aquests valors junts formen el preset de ràdio.
Si un d'ells és diferent, el teu node no sent res, per a prop que siguin els altres.

Consulta quin preset es fa servir a la teva zona a la [configuració per a la teva zona](/guides/settings/)
i posa el mateix a l'app. Amb el nom del preset no n'hi ha prou: comprova
els 4 valors.

## 2. Has enviat un anunci {#advert}

Amb un anunci, un node fa saber a la malla el seu nom i la seva clau. Un companion,
el node des del qual envies missatges, només n'envia un quan prems el botó d'anunci a l'app.
Tria l'anunci d'inundació: els repetidors el reenvien, així els nodes més llunyans et coneixen,
i les seves respostes tornen fins a tu.

Els repetidors envien un anunci d'inundació pel seu compte, però per defecte només cada 47 hores.
Una malla tranquil·la pot semblar buida durant un dia després d'unir-t'hi. Per veure
un repetidor abans, demana al seu propietari, o al teu [grup local](/community/), que enviï un anunci.

## 3. Tens un repetidor a l'abast {#reach}

El teu companion no reenvia missatges. Sense cap repetidor a l'abast, només sents
les ràdios que tens a prop. A dins d'un edifici, les parets redueixen l'abast.

- Porta el node a fora o al costat d'una finestra alta i torna a enviar un anunci d'inundació.
- Busca repetidors a prop teu als [mapes](/map/), o pregunta al teu
  [grup local](/community/) on és el repetidor més proper.
- Comprova que l'antena estigui cargolada. Si una ràdio emet sense l'antena,
  es pot espatllar.

## 4. L'app afegeix els contactes nous {#auto-add}

L'app té una opció per afegir contactes nous automàticament. Si la tens desactivada,
els nodes que sents no arriben a la teva llista. A més, l'app només afegeix nodes dins del seu límit de salts.
Revisa totes dues coses a la configuració de l'app.

## Revisa també {#also}

**Un contacte mostra "vist per última vegada" fa dies, tot i que està actiu.** Un dels 2
nodes té l'hora malament. Un companion agafa l'hora del teu telèfon. A un
repetidor o un room server, l'hora l'hi posa el seu propietari: amb `clock sync` des d'un
inici de sessió remot, o amb `time` per USB.

**Encara res?** Pregunta al teu [grup local](/community/), o consulta els altres
[problemes](/support/).
