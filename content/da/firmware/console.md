---
title: Seriel konsol
layout: console
lead: Skriv kommandoer til din repeater fra din browser via USB.
description: Konfigurer en MeshCore-repeater, en room server eller en sensor via USB fra Chrome, Edge eller Opera med en seriel konsol i browseren. Du skal ikke installere noget.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

En repeater sender beskeder videre, en room server gemmer indlæg for en gruppe, og en sensor rapporterer målinger. De har ingen app, så du sætter dem op ved at skrive kommandoer over USB. Slut din node til computeren, åbn denne side i Chrome, Edge eller Opera på en computer, og vælg din nodes port. Konsollen sender først `get role` og `ver`, så den ved, hvad din node er. Begge læser kun. Derefter viser den, hvad din node siger; skriv en kommando som `get name`, og tryk på Enter. Mens du skriver, foreslår den de kommandoer, din node forstår, og Tab udfylder den første.

En companion er den node, du sender beskeder fra. Den taler i stedet med appen via USB. Dens kommandolinje finder du i MeshCore-appen, version 1.50 eller nyere.
