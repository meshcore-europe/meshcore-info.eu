---
title: Ordres de la CLI
layout: cli
lead: Totes les ordres per al teu repetidor, room server, sensor o companion, agrupades segons el que vols fer. Llegeix què fa cada ordre i el valor amb què comença, omple el teu i copia-la.
description: 'Totes les ordres del firmware 1.19.0 de MeshCore per a repetidors, room servers, sensors i companions, agrupades per tasca: què fa cadascuna, el valor amb què arrenca el firmware i quins nodes la tenen.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-12'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Aquestes ordres segueixen el firmware 1.19.0 de MeshCore, segons el codi font del firmware. Una ordre afegida en una versió recent indica quina versió necessita. Un repetidor retransmet els missatges, un room server desa publicacions per a un grup, un sensor envia lectures. Els room servers, els sensors i els companions comparteixen moltes ordres. Cada ordre indica quins nodes la tenen. "Quin node?" mostra només les ordres del teu.

En un repetidor, un room server o un sensor, les escrius des de l'ordinador per USB,
per exemple a la [consola sèrie](/firmware/console/) d'aquest lloc. Amb l'app de MeshCore, les envies per la malla. A la
[guia del repetidor](/repeater-guide/#config) trobaràs totes dues maneres.

Des de la 1.18, un companion (el node des del qual envies missatges, vinculat al mòbil o al portàtil, o
amb pantalla pròpia) també té línia
d'ordres. Obre Command Line a la configuració de l'app de MeshCore, versió 1.50 o
posterior. Un contacte amb el permís Remote CLI pot enviar al teu companion les
mateixes ordres per la malla. Això inclou les ordres de Wi-Fi i de PIN.

El valor inicial que veus a cada ordre és el del repetidor. En un room server, un sensor o un
companion, el valor inicial pot ser un altre. Si l'ordre només existeix al companion, s'hi mostra el valor del companion.
