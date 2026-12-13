---
title: Bytt nøkkel
lead: Den offentlige nøkkelen er identiteten til noden din. Gi en repeater en nøkkel med et ledig prefiks, eller flytt nøkkelen til companion-enheten din over til et nytt kort.
description: 'Bytt den offentlige nøkkelen på en MeshCore-node: sett en ny nøkkel på en repeater over USB, eller importer en nøkkel til companion-enheten din fra appen. Her ser du også hva som endres for kontaktene dine. Kontrollert mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Denne siden følger MeshCore-firmware 1.19.0. Menynavnene kan variere litt
mellom appversjoner.

Hver node har en privat nøkkel og en offentlig nøkkel. Noden lager dem tilfeldig
første gang du flasher den. Den offentlige nøkkelen er identiteten til noden:
kontakter kjenner den igjen på denne nøkkelen. En sti angir en repeater med de
første bytene i nøkkelen, *prefikset*.

**En ny nøkkel betyr en ny node for alle andre.** Kontakter som kjente den
gamle nøkkelen, når deg ikke lenger. Send en flood-advert etterpå, så de kan
legge deg til igjen.

## Lag en nøkkel {#make}

Med [Generer en nøkkel](/guides/keygen/) lager du en nøkkel i nettleseren, med
et prefiks du velger selv. Velg et prefiks som ingen repeater i nærheten bruker.

## På en repeater eller room server {#repeater}

Koble til over USB og bruk [seriekonsollen](/firmware/console/):

1. `get prv.key` viser den nåværende private nøkkelen. Lagre den et trygt sted.
2. `set prv.key <key>` setter den nye nøkkelen.
3. `reboot` starter noden på nytt, og da tas nøkkelen i bruk.

## På companion-enheten din {#companion}

Før du endrer noe, eksporterer du den private nøkkelen til companion-enheten i
appen. Importer deretter den nye nøkkelen i innstillingene i appen.

Med de samme stegene flytter du identiteten din til et nytt kort: eksporter
nøkkelen fra den gamle companion-enheten og importer den på den nye.
Kontaktene dine når deg da som før.

## Pass godt på nøkkelen {#safe}

Alle som har den private nøkkelen din, kan sende meldinger som deg. Ikke del
den, og ikke ta den med i et skjermbilde.
