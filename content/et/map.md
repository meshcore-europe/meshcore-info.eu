---
title: Levialakaardid
layout: map
lead: Vaata, kuhu mesh ulatub, kus sõlmed asuvad ja kuidas sõnumid liiguvad. Neid kaarte haldavad kogukonnad üle Euroopa.
description: 'MeshCore''i reaalajas kaardid, levikaardid ja pakettide analüsaatorid Euroopa ja iga riigi kohta: vaata oma lähedal olevaid sõlmi ja kuhu võrk ulatub.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e0c67ce5'
  seeded: '2026-12-25'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['e0c67ce5']
  blocks: ['e867bc5e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Sõlm ilmub neile kaartidele siis, kui omanik selle avaldab või kui seda kuuleb *vaatleja*: sõlm, mis teatab kuuldust interneti kaudu. Seepärast ei ole ükski kaart täielik. Analüsaatorid näitavad liiklust, mida nende vaatlejad vastu võtavad: pakette, teekondi ja kanalite aktiivsust. Otsesõnumid jäävad krüptituks, nii et ükski analüsaator ei näita, mis neis kirjas on.

Sõlm asub kaardil seal, kuhu omanik selle paigutas, ja see koht võib olla vale või aegunud. Flood-sõnum liigub korraga mitut teed pidi. Kaardil näidatud marsruut on selle koopia tee, mis jõudis kohale esimesena. Muid marsruute ei salvestata.

Kas mõni kaardil olev marsruut tundub ebatõenäoline? Kontrolli selle 2 sõlme MeshCore'i rakenduses funktsiooniga Line of Sight. Kuidas seda teha, näitab [repiiteri juhend](/repeater-guide/#check-site).

Need kaardid vajavad internetti; mesh-võrk mitte. [Võrk](/network/) selgitab, miks.

Kas haldad repeaterit ehk sõlme, mis sõnumeid edasi saadab? Määra selle asukoht käskudega `set lat` ja `set lon`, siis saavad kaardid selle paika panna. Kuidas seda teha, näitab [repeateri juhend](/repeater-guide/#config).
