---
title: Byt din nyckel
lead: Din offentliga nyckel är din nods identitet. Ge en repeater en nyckel med ett ledigt prefix, eller flytta din companions nyckel till ett nytt kort.
description: 'Byt den offentliga nyckeln på en MeshCore-nod: sätt en ny nyckel på en repeater via USB eller importera en nyckel till din companion i appen, och se vad som ändras för dina kontakter. Kontrollerat mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Den här sidan utgår från MeshCore firmware 1.19.0. Menynamnen kan skilja sig
något mellan olika versioner av appen.

Varje nod har en privat nyckel och en offentlig nyckel. Båda skapas slumpmässigt
när du flashar noden första gången. Den offentliga nyckeln är nodens identitet:
kontakter känner igen noden på den nyckeln. En väg anger en repeater med de
första byten i dess nyckel, *prefixet*.

**Med en ny nyckel är du en ny nod för alla andra.** Kontakter som kände den
gamla nyckeln når dig inte längre. Skicka en flood-advert efteråt, så att de
kan lägga till dig igen.

## Skapa en nyckel {#make}

Med [Generera en nyckel](/guides/keygen/) skapar du en nyckel i webbläsaren,
med ett prefix som du väljer själv. Välj ett prefix som ingen repeater nära dig
använder.

## På en repeater eller room server {#repeater}

Anslut via USB och använd [seriekonsolen](/firmware/console/):

1. `get prv.key` visar den nuvarande privata nyckeln. Spara den på ett säkert ställe.
2. `set prv.key <key>` sätter den nya nyckeln.
3. `reboot` gör att ändringen träder i kraft.

## På din companion {#companion}

Exportera din companions privata nyckel i appen innan du ändrar något. Importera
sedan den nya nyckeln i appens inställningar.

Med samma steg flyttar du din identitet till ett nytt kort: exportera nyckeln
från den gamla companion-enheten och importera den på den nya. Dina kontakter
når dig sedan som förut.

## Skydda din nyckel {#safe}

Den som har din privata nyckel kan skicka meddelanden i ditt namn. Dela den
inte, och visa den inte i en skärmbild.
