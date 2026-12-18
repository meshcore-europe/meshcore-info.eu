---
title: Als de stroom dagenlang uitvalt
lead: MeshCore heeft geen internet en geen netstroom nodig, maar alleen als je het instelt voordat de stroom uitvalt. Wat je nu regelt, en hoe je de mesh gebruikt zolang de stroom weg is.
description: 'Bereid MeshCore voor op een lange stroomstoring: laad en test je companion, ken het kanaal van je lokale groep, houd je repeater draaiend op een accu of de zon, en zend minder zolang de stroom weg is.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Een companion en een repeater op een accu blijven berichten doorgeven als
stroom en internet weg zijn. Dat werkt alleen als je alles vooraf instelt.
Tijdens een stroomstoring kun je geen app downloaden, geen kanaal opzoeken en
geen board kopen. Deze pagina gaat uit van MeshCore-firmware 1.19.0.

{{< callout type="warning" >}}
MeshCore is geen hulpdienst. Bel 112 bij gevaar. Niemand weet of de mesh bij
jou in een crisis een bericht overbrengt: dat hangt af van de repeaters om je
heen, hun accu's en de drukte.
{{< /callout >}}

## Voordat de stroom uitvalt {#before}

- **Stel je companion nu in.** Een companion is de node waarmee je berichten
  stuurt, gekoppeld aan je telefoon. De MeshCore-app praat er via Bluetooth
  mee, zonder internet. Flash hem, koppel hem en stel vandaag de
  [preset](/guides/settings/) van je gebied in.
- **Bewaar je contacten en kanalen.** Voeg de mensen die je wilt bereiken toe
  als contact, en neem deel aan je lokale kanalen. Tijdens de storing is er
  geen website om ze op te zoeken.
- **Spreek een kanaal af met je huishouden.** Kies één kanaal en een moment om
  te kijken, zoals elk heel uur. Schrijf het op papier.
- **Ken je lokale groep.** Je [lokale groep](/community/) weet welke repeaters
  een accu hebben, en heeft er misschien een kanaal voor. Vraag het nu.
- **Laad op en houd geladen.** Houd een powerbank klaar voor je telefoon en je
  companion, en laad ze allebei elke maand op. Kijk hoe lang je companion op
  één lading werkt.
- **Test het.** Stuur één keer per maand een bericht naar iemand een paar
  straten verderop. Dan weet je dat het werkt voordat je het nodig hebt.

## Je repeater {#repeater}

Een repeater geeft berichten door voor iedereen. Op netstroom stopt hij als de
stroom stopt. Zo houd je hem draaiend:

- **Geef hem een accu.** Reken op minstens 5 tot 7 dagen zonder zon. De
  [repeatergids](/repeater-guide/#power) laat zien hoe je het verbruik meet en
  de accu en het paneel berekent.
- **Zet energiebesparing aan.** Met `powersaving on` slaapt de repeater tussen
  de pakketten door.
- **Zorg dat de klok het overleeft.** Een repeater zonder klokmodule verliest
  bij elke stroomstoring de tijd. Met `clock sync` vanaf je telefoon zet je
  hem weer goed.

## Zolang de stroom weg is {#during}

- **Zend minder.** Elke repeater die je bericht hoort, zendt het opnieuw uit,
  en ze delen allemaal de zendtijd. Houd berichten kort, en herhaal geen
  bericht waar nog geen antwoord op is.
- **Blijf in je regio.** Stuur naar de kleinste
  [regio](/guides/settings/#traffic) die de mensen bereikt aan wie je schrijft.
- **Spaar je accu's.** Zet de helderheid van je telefoonscherm lager, en kijk
  op de afgesproken tijden in de mesh in plaats van de hele dag.
- **Reken op gaten.** De [dekkingskaarten](/map/) en de analysers hebben
  internet nodig, dus die stoppen. Een repeater met een lege accu valt uit de
  mesh, en berichten nemen dan misschien een ander pad of komen niet aan.

## Wat je verder nodig hebt {#else}

MeshCore brengt korte tekstberichten over. Het vervangt geen radio voor het
nieuws en geen telefoonlijn naar de hulpdiensten. Je overheid zegt wat je
verder in huis haalt, zoals
[Denk vooruit](https://www.denkvooruit.nl) in Nederland en het
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
in Duitsland.

De [richtlijnen voor paraatheid van de bevolking](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
van de Europese Commissie, van november 2026, raden aan dat een noodplan voor je
huishouden zegt hoe je familie en vrienden bereikt als het mobiele netwerk plat
ligt. De mesh kan daar één manier voor zijn, als je hem vanuit huis hebt getest.
De richtlijnen noemen geen meshradio.
