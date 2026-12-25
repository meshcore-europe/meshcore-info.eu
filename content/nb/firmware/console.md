---
title: Seriekonsoll
layout: console
lead: Skriv kommandoer til repeateren din fra nettleseren, over USB.
description: Sett opp en MeshCore-repeater, en romserver eller en sensor over USB fra Chrome, Edge eller Opera. Seriekonsollen kjører i nettleseren, og du trenger ikke installere noe.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

En repeater sender meldinger videre, en room server lagrer innlegg for en gruppe, og en sensor rapporterer målinger. De har ingen app, så du setter dem opp ved å skrive kommandoer over USB. Koble noden til datamaskinen, åpne denne siden i Chrome, Edge eller Opera på en datamaskin, og velg porten til noden. Konsollen sender først `get role` og `ver`, så den vet hva noden din er. Begge bare leser. Deretter viser den hva noden din sier; skriv en kommando som `get name`, og trykk Enter. Mens du skriver, foreslår den kommandoene noden din forstår, og Tab fyller inn den første.

En companion, noden du sender meldinger fra, snakker i stedet med appen over USB. Kommandolinjen for den finner du i MeshCore-appen, versjon 1.50 eller nyere.
