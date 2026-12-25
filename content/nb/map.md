---
title: Dekningskart
layout: map
lead: Se hvor meshet når, hvor nodene står og hvordan meldinger går. Miljøer over hele Europa drifter disse kartene.
description: 'Live MeshCore-kart, dekningskart og pakkeanalysatorer for Europa og per land: se nodene nær deg og hvor langt meshet når.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e0c67ce5'
  seeded: '2026-12-25'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['e0c67ce5']
  blocks: ['e867bc5e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

En node vises på disse kartene når eieren publiserer den, eller når en *observatør* hører den: en node som rapporterer det den hører over internett. Derfor er ingen kart komplette. Analysatorer viser trafikken observatørene deres mottar: pakker, ruter og kanalaktivitet. Direktemeldinger forblir krypterte, så ingen analysator viser hva som står i dem.

En node står på kartet der eieren plasserte den. Plasseringen kan være feil eller
utdatert. En flood-melding går langs flere stier samtidig. En rute på kartet er stien
til kopien som kom fram først. De andre blir ikke registrert.

Ser en rute på et kart usannsynlig ut? Sjekk 2 av nodene på ruten med Line of Sight i
MeshCore-appen. [Repeater-guiden](/repeater-guide/#check-site) viser hvordan.

Disse kartene trenger internett, men meshen gjør ikke det. [Nettverket](/network/) forklarer hvorfor.

Driver du en repeater, altså en node som sender meldinger videre? Sett posisjonen med `set lat` og `set lon`, så
kan kartene plassere den. [Repeater-guiden](/repeater-guide/#config) viser hvordan.
