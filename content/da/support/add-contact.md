---
title: Tilføj en kontakt
lead: En person dukker op blandt dine kontakter, når personens advert når frem til dig, eller når du scanner personens QR-kode. Send dit eget advert, så personen også kan tilføje dig.
description: 'Tilføj en MeshCore-kontakt: fra et advert, med en QR-kode eller ved at dele dit eget. Hvorfor en kontakt ikke dukker op, og hvad du skal tjekke. Kontrolleret mod firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-12'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Denne side følger MeshCore firmware 1.19.0. Menunavnene kan variere lidt
fra appversion til appversion.

En kontakt er en node, som din companion kender: en person, en repeater eller
en room server. I skal have hinanden som kontakter for at sende direkte beskeder.

## Fra et advert {#advert}

Et *advert* er den korte pakke, hvor en node annoncerer sit navn og sin nøgle.

1. Bed den anden person om at sende et flood-advert fra sin app.
2. Personens navn dukker op blandt dine kontakter, når advertet når frem til dig.
3. Send selv et flood-advert, så personen også får dig med.

Et flood-advert bevæger sig gennem repeaterne. Et zero-hop-advert når kun
de radioer, der hører dig direkte.

**Din companion tilføjer nye noder automatisk**, medmindre du har slået det fra.
I appens indstillinger kan du se, hvilke typer den tilføjer: personer, repeatere,
room servere og sensorer. Er funktionen slået fra, tilføjer du selv en node fra
listen over modtagne adverts.

## Med en QR-kode {#qr}

Åbn din egen kontakt i appen, og vis dens QR-kode. Den anden person scanner
koden, og så er du blandt personens kontakter. Det virker uden radioen, for
eksempel på et [møde](/meetings/).

## Kontakten dukker ikke op {#missing}

- **Personens advert nåede ikke frem til dig.** Uden en repeater inden for
  rækkevidde hører du kun radioer tæt på. Se [ingen noder eller kontakter](/support/no-nodes/).
- **Din kontaktliste er fuld.** Appen kan erstatte den ældste kontakt, der
  ikke er en favorit. Fjern kontakter, du ikke længere bruger.

Næste trin: [send en privat besked](/support/private-message/).
