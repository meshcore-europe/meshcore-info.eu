---
title: Dekningskart
layout: map
lead: Se hvor meshet når, hvor nodene står og hvordan meldinger går. Miljøer over hele Europa drifter disse kartene.
description: 'Live MeshCore-kart, dekningskart og pakkeanalysatorer for Europa og per land: se nodene nær deg og hvor langt meshet når.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6063c41f'
  seeded: '2026-12-12'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['6063c41f']
  blocks: ['dd5f039e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

En node dukker opp på disse kartene når eieren publiserer den, eller når en
*observer* hører den. En observer er en node som sender videre det den hører over MQTT. Derfor er
ingen kart komplette. Analysatorene viser trafikken som observerne deres tar imot: pakker,
ruter og aktivitet i kanalene. Direktemeldinger forblir krypterte, så ingen analysator
viser hva de inneholder.

En node står på kartet der eieren plasserte den. Plasseringen kan være feil eller
utdatert. En flood-melding går langs flere stier samtidig. En rute på kartet er stien
til kopien som kom fram først. De andre blir ikke registrert.

Ser en rute på et kart usannsynlig ut? Sjekk 2 av nodene på ruten med Line of Sight i
MeshCore-appen. [Repeater-guiden](/repeater-guide/#check-site) viser hvordan.

Disse kartene trenger internett, men meshen gjør ikke det. [Nettverket](/network/) forklarer hvorfor.

Driver du en repeater, altså en node som sender meldinger videre? Sett posisjonen med `set lat` og `set lon`, så
kan kartene plassere den. [Repeater-guiden](/repeater-guide/#config) viser hvordan.
