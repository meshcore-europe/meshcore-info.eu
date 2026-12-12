---
title: Din repeater hör ingenting
lead: Din repeater är igång, men ingen nod i närheten syns i dess lista. Kontrollera förinställningen, mottagningsförstärkningen, antennen, brusgolvet och störningar, i den ordningen.
description: Hör din MeshCore-repeater ingenting? Kontrollera radioförinställningen, den förstärkta mottagningen, antennen, brusgolvet och störningar nära frekvensen, med kommandona för varje steg. Kontrollerat mot firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Den här sidan utgår från MeshCore firmware 1.19.0. Skriv kommandona i
[seriekonsolen](/firmware/console/) via USB, eller via en fjärrinloggning från din
companion. Sidan [CLI-kommandon](/guides/cli/) förklarar vart och ett.

## 1. Kontrollera vad den hör {#check}

`neighbors` listar de repeatrar som den hört direkt, utifrån deras senaste 8 adverts.
`stats-radio` fungerar bara via USB. Kommandot visar brusgolvet, den senaste
signalstyrkan och mottagningsfelen.

## 2. Förinställningen stämmer med ditt område {#preset}

```
get radio
```

De 4 värdena är frekvens, bandbredd, spridningsfaktor och kodningshastighet. De
måste stämma med förinställningen i [inställningarna för ditt område](/guides/settings/).
Om ett värde skiljer sig hör repeatern ingenting.

## 3. Den förstärkta mottagningen är på {#rxgain}

```
get radio.rxgain
```

Svaret ska vara `on`. Om du uppdaterade repeatern till 1.14.1 eller senare utan att
radera flashminnet kan den stå på `off`. Slå på den med `set radio.rxgain on`.

## 4. Antennen {#antenna}

Kontrollera att antennen sitter ordentligt fastskruvad och passar för 868 MHz.
Kontrollera också att kabeln inte är klämd eller blöt. [Antennguiden](/guides/antenna/)
tar upp kontakter och kabelförluster.

## 5. Läs av brusgolvet {#noise}

`stats-radio` visar brusgolvet i dBm: det radiobrus din repeater hör när ingen
sänder. Ett lägre värde betyder tystare. Den 2 december 2026 visade hälften av
de 1 543 observers på [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
-109 dBm eller lägre. Den tystaste fjärdedelen låg på -115 eller lägre, den
brusigaste tiondelen på -91 eller högre.

- **-110 eller lägre:** en tyst plats. Hör repeatern ändå ingenting, ligger
  orsaken i steg 2 till 4.
- **Över -100:** din repeater är halvdöv. Varje dB över -110 betyder att en
  nod behöver en dB starkare signal för att nå den. Därför missar den svaga
  noder som en tyst repeater hör. Leta efter en stark sändare nära antennen,
  till exempel en mobilmast på samma tak. Prova sedan steg 6, och ett filter
  om det inte hjälper.

**Välj filter.** Ett filter mellan radion och antennen släpper igenom ditt band
och blockerar resten. Ett litet SAW-filter räcker för en nod med låg effekt.
Sitter noden i en mast med mobilantenner, eller sänder den över SAW-filtrets
märkeffekt, använder du ett kavitetsfilter: det har lägre förluster och tål flera watt.
[Antennguiden](/guides/antenna/#filters) jämför de två och beskriver vad du ska
kontrollera i databladet.

Om din repeater också är en observer visar dess sida på MeshCore Analyzer
brusgolvet per timme. Ett brusgolv som hoppar vid fasta klockslag tyder på en
sändare som är på vid just de tiderna.

## 6. Störningar gör radion döv {#agc}

En stark sändare nära din repeaters frekvens kan göra radion döv för svaga
signaler. Det hjälper att nollställa radions förstärkningsreglering med några
sekunders mellanrum:

```
set agc.reset.interval 4
```

Värdet anges i sekunder och avrundas nedåt till en multipel av 4. `0` stänger av
funktionen, och det är standardvärdet.

**Kommer du ändå inte vidare?** Fråga din [lokala grupp](/community/), eller se de
andra [problemen](/support/).
