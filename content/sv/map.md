---
title: Täckningskartor
layout: map
lead: Se hur långt meshen når, var noderna finns och vilka vägar meddelandena tar. Grupper runt om i Europa driver kartorna.
description: 'Live-kartor för MeshCore, täckningskartor och paketanalysverktyg för Europa och per land: se noderna nära dig och hur långt meshen når.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6063c41f'
  seeded: '2026-12-12'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['6063c41f']
  blocks: ['dd5f039e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

En nod syns på kartorna när ägaren publicerar den, eller när en
*observer* hör den: en nod som skickar vidare det den hör via MQTT. Därför är ingen karta
komplett. Analysverktygen visar trafiken som deras observers tar emot: paket,
rutter och kanalaktivitet. Direktmeddelanden förblir krypterade, så inget analysverktyg
visar vad de innehåller.

En nod står på kartan där ägaren har placerat den. Den platsen kan vara fel eller
inaktuell. Ett flood-meddelande tar flera vägar samtidigt. En rutt på kartan är vägen
för den kopia som kom fram först. De andra sparas inte.

Ser en rutt på en karta osannolik ut? Kontrollera 2 av ruttens noder med Line of Sight i
MeshCore-appen. [Repeaterguiden](/repeater-guide/#check-site) visar hur du gör.

De här kartorna behöver internet, men det gör inte meshen. [Nätverket](/network/) förklarar varför.

Driver du en repeater, alltså en nod som skickar meddelanden vidare? Ange positionen med `set lat` och `set lon`, så kan kartorna
placera ut den. I [repeater-guiden](/repeater-guide/#config) ser du hur du gör.
