---
title: Je sleutel wijzigen
lead: Je publieke sleutel is de identiteit van je node. Geef een repeater een sleutel met een vrije prefix, of zet de sleutel van je companion over naar een nieuw board.
description: 'Wijzig de publieke sleutel van een MeshCore-node: stel via USB een nieuwe sleutel in op een repeater, of importeer een sleutel in je companion vanuit de app. Met wat er verandert voor je contacten. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0. Menunamen kunnen per appversie
iets verschillen.

Elke node heeft een privésleutel en een publieke sleutel. Die worden willekeurig
gemaakt als je de node voor het eerst flasht. De publieke sleutel is de
identiteit van de node: contacten herkennen de node aan die sleutel. In een pad
staat een repeater aangeduid met de eerste bytes van die sleutel, de *prefix*.

**Met een nieuwe sleutel ben je voor iedereen een nieuwe node.** Contacten die
de oude sleutel kenden, bereiken je niet meer. Stuur daarna een flood-advert,
zodat ze je opnieuw kunnen toevoegen.

## Een sleutel maken {#make}

Met [Een sleutel maken](/guides/keygen/) maak je een sleutel in je browser, met
een prefix naar keuze. Kies een prefix die geen repeater bij jou in de buurt
gebruikt.

## Op een repeater of room server {#repeater}

Via USB, in de [seriële console](/firmware/console/):

1. `get prv.key` toont de huidige privésleutel. Bewaar die op een veilige plek.
2. `set prv.key <key>` stelt de nieuwe in.
3. `reboot` activeert de nieuwe sleutel.

## Op je companion {#companion}

Exporteer in de app de privésleutel van je companion voordat je iets
wijzigt. Importeer daarna de nieuwe sleutel in de instellingen van de app.

Met dezelfde stappen zet je je identiteit over naar een nieuw board: exporteer
de sleutel van de oude companion en importeer hem op de nieuwe. Je contacten
bereiken je daarna zoals voorheen.

## Bewaar je sleutel veilig {#safe}

Iedereen met je privésleutel kan berichten sturen uit jouw naam. Deel hem
niet en zet hem niet in een screenshot.
