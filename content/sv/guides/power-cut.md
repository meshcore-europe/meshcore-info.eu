---
title: När strömmen är borta i flera dagar
lead: MeshCore behöver varken internet eller elnätet, men bara om du förbereder det innan strömmen går. Här är vad du ordnar nu och hur du använder meshen medan strömmen är borta.
description: 'Förbered MeshCore för ett långt strömavbrott: ladda och testa din companion, ta reda på din lokala grupps kanal, håll din repeater igång på batteri eller sol och skicka mindre medan strömmen är borta.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

En companion och en repeater på batteri fortsätter att skicka vidare meddelanden när
strömmen och internet är borta. Det fungerar bara om du har förberett allt i
förväg. Under ett strömavbrott kan du inte ladda ner en app, leta upp en
kanal eller köpa ett kort. Den här sidan gäller MeshCore firmware 1.19.0.

{{< callout type="warning" >}}
MeshCore är ingen larmtjänst. Ring 112 om du är i fara. Ingen vet
om meshen nära dig för fram ett meddelande i en kris: det beror på
repeatrarna runt dig, deras batterier och trafiken.
{{< /callout >}}

## Innan strömmen går {#before}

- **Gör i ordning din companion nu.** En companion är noden du skickar meddelanden från,
  parkopplad med din telefon. MeshCore-appen pratar med den via Bluetooth, utan
  internet. Flasha den, parkoppla den och välj förinställningen för ditt
  [område](/guides/settings/) redan i dag.
- **Spara dina kontakter och kanaler.** Lägg till de personer du vill nå som
  kontakter och gå med i dina lokala kanaler. Under strömavbrottet finns ingen
  webbplats där du kan leta upp dem.
- **Kom överens om en kanal med ditt hushåll.** Välj en kanal och en tid att
  kolla den, till exempel varje hel timme. Skriv ner det på papper.
- **Lär känna din lokala grupp.** Din [lokala grupp](/community/) vet vilka
  repeatrar som har batterier och kanske har en kanal för det här. Fråga nu.
- **Ladda och håll laddat.** Ha en powerbank till din telefon och din
  companion, och ladda båda varje månad. Kontrollera hur länge din companion
  går på en laddning.
- **Testa.** Skicka ett meddelande till någon några kvarter bort en gång i månaden.
  Då vet du att det fungerar innan du behöver det.

## Din repeater {#repeater}

En repeater skickar vidare meddelanden åt alla. Går den på elnätet stannar den när
strömmen går. Så håller du den igång:

- **Ge den ett batteri.** Räkna med minst 5 till 7 dagar utan sol.
  [Repeaterguiden](/repeater-guide/#power) visar hur du mäter förbrukningen
  och dimensionerar batteriet och panelen.
- **Slå på strömsparläget.** Med `powersaving on` sover repeatern
  mellan paketen.
- **Se till att klockan klarar sig.** En repeater utan klockmodul tappar
  tiden vid varje strömavbrott. Med `clock sync` från telefonen ställer du in den igen.

## Medan strömmen är borta {#during}

- **Skicka mindre.** Varje repeater som hör ditt meddelande sänder det igen, och
  alla delar på sändningstiden. Håll meddelandena korta och upprepa inte ett
  meddelande som ingen har svarat på än.
- **Håll dig i din region.** Skicka till den minsta
  [regionen](/guides/settings/#traffic) som når dem du skriver till.
- **Spara på batterierna.** Sänk ljusstyrkan på telefonens skärm och
  kolla meshen vid de överenskomna tiderna i stället för hela dagen.
- **Räkna med luckor.** [Täckningskartorna](/map/) och analysverktygen behöver
  internet, så de slutar fungera. En repeater vars batteri tar slut faller bort ur
  meshen, och meddelanden kan då ta en annan väg eller inte komma fram.

## Vad mer du behöver {#else}

MeshCore för fram korta textmeddelanden. Det ersätter inte en radio för
nyheter eller en telefonlinje till räddningstjänsten. Myndigheterna i ditt land talar om vad
mer du ska ha hemma, till exempel
[Denk vooruit](https://www.denkvooruit.nl) i Nederländerna och
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
i Tyskland.

Europeiska kommissionens
[riktlinjer om befolkningens beredskap](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
från november 2026 föreslår att en hushållsplan beskriver hur du når familj
och vänner när mobilnäten ligger nere. Meshen kan vara ett sätt, när
du har testat den hemifrån. Riktlinjerna nämner ingen meshradio.
