---
title: Ukazi CLI
layout: cli
lead: Vsi ukazi za tvoj repetitor, sobni strežnik, senzor ali companion, razvrščeni po tem, kaj želiš narediti. Preberi, kaj ukaz naredi in s katero vrednostjo začne, vpiši svojo in jo kopiraj.
description: 'Vsi ukazi vdelane programske opreme MeshCore 1.19.0 za repetitorje, sobne strežnike, senzorje in companione, razvrščeni po nalogah: kaj ukaz naredi, s katero vrednostjo vdelana programska oprema začne in katera vozlišča ga imajo.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-12'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Ti ukazi veljajo za vdelano programsko opremo MeshCore 1.19.0, povzeti so po njeni izvorni kodi. Pri ukazu, ki je prišel v novejši različici, piše, katero različico potrebuje. Repetitor posreduje sporočila naprej, sobni strežnik hrani objave za skupino, senzor sporoča meritve. Sobni strežniki, senzorji in companioni imajo veliko skupnih ukazov. Pri vsakem ukazu piše, katera vozlišča ga imajo. »Katero vozlišče?« ti pokaže samo ukaze za tvoje vozlišče.

Na repetitorju, sobnem strežniku ali senzorju ukaze vtipkaš z računalnika prek USB, na primer v [serijski konzoli](/firmware/console/) na tej strani. Aplikacija MeshCore jih pošlje prek omrežja mesh. [Vodnik za repetitor](/repeater-guide/#config) prikazuje oba načina.

Od različice 1.18 ima ukazno vrstico tudi companion (vozlišče, s katerim pošiljaš sporočila, seznanjeno s telefonom ali prenosnikom ali z lastnim zaslonom). V nastavitvah aplikacije MeshCore (različica 1.50 ali novejša) odpri Command Line. Stik z dovoljenjem Remote CLI lahko tvojemu companionu prek mreže pošlje iste ukaze. Med njimi so tudi ukazi za Wi-Fi in PIN.

Navedena začetna vrednost ukaza velja za repetitor. Sobni strežnik, senzor ali spremljevalna naprava ima lahko drugo začetno vrednost. Pri ukazu, ki ga ima samo spremljevalna naprava, je navedena njena lastna vrednost.
