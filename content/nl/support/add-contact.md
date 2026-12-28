---
title: Een contact toevoegen
lead: Iemand verschijnt in je contacten zodra zijn advert je bereikt, of als je zijn QR-code scant. Stuur zelf een advert, dan kan de ander jou ook toevoegen.
description: 'Een MeshCore-contact toevoegen: via een advert, met een QR-code of door je eigen gegevens te delen. Waarom een contact niet verschijnt en wat je dan controleert. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'fa071656'
  seeded: '2026-12-28'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', 'ca5756eb']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', '0e9671ac', '1f643418']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0. Menunamen kunnen per appversie iets verschillen.

Een contact is een node die je companion kent: een persoon, een repeater of
een room server. Om elkaar directe berichten te sturen, moeten jij en de ander elkaar
allebei als contact hebben.

## Via een advert {#advert}

Een *advert* is het korte pakketje waarmee een node zijn naam en sleutel
bekendmaakt.

1. Vraag de ander om vanuit de app een flood-advert te sturen.
2. Zodra die advert je bereikt, staat de naam van de ander in je contacten.
3. Stuur zelf ook een flood-advert, dan krijgt de ander jou ook binnen.

Een flood-advert gaat via de repeaters verder. Een zero-hop-advert bereikt
alleen de radio's die je rechtstreeks horen.

**Je companion voegt nieuwe nodes automatisch toe**, tenzij je dat hebt
uitgezet. In de instellingen van de app zie je welke soorten hij toevoegt:
personen, repeaters, room servers en sensoren. Staat het uit, dan voeg je
een node zelf toe uit de lijst met ontvangen adverts.

## Met een QR-code {#qr}

Open in de app je eigen contact en laat de QR-code zien. De ander scant die,
en dan sta jij in de contacten van de ander. Dit werkt zonder de radio, bijvoorbeeld op een
[bijeenkomst](/meetings/).

## Het contact verschijnt niet {#missing}

- **Hun advert heeft je niet bereikt.** Zonder repeater binnen bereik hoor je alleen radio's dichtbij. Zie [geen nodes of contacten](/support/no-nodes/).
- **Je contactenlijst is vol.** Op een board passen 350 contacten, op sommige boards 100 tot 300. De app kan het oudste contact vervangen dat geen favoriet is. Verwijder contacten die je niet meer gebruikt, en markeer de mensen die je wilt houden als favoriet.
- **Je lijst loopt vol met repeaters.** Zet in de instellingen van de app het automatisch toevoegen uit voor de soorten die je niet wilt. Die voeg je dan met de hand toe uit de lijst met gehoorde adverts.

Volgende stap: [een privébericht sturen](/support/private-message/).
