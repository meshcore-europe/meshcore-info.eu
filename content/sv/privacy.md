---
title: Integritet
lead: Webbplatsen har ingen statistik, inga spårare och inga konton. Den sätter en enda cookie, och bara när du väljer ett tema.
description: Vad meshcore-info.eu sparar om dig, vad den hämtar från andra servrar och vad vår webbhotell ser när du besöker oss.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e9508233'
  seeded: '2026-12-25'
  fields: {title: '54a57c31', lead: '167044e4', description: '43c66faf'}
  sections: ['e3b0c442', '84b04987', 'bbeb0ecd', '56802ec6', '98256f33', 'be4643ed', 'fce0b0e5', 'ccb2e4b3']
  blocks: ['e3b0c442', '91a1b25a', '59663c2c', '7bc756ee', '06869261', '0f2a12b5', '02547ce1', 'cc58079c', '118f5506', '363d1082', 'fd1a0c4d', '9ec51846', '6a41f393', 'aee4e1b7', 'a8f45d40', '02f1fe2f', '875afc9c', '61e3b1e8', '4641422b', 'a2ffe488', '6f70988f']
---

## Det här gör sajten inte {#not}

- Sajten kör inga analysverktyg, statistik- eller spårningsskript, varken våra egna eller andras.
- Sajten hämtar typsnitt, stilar och skript enbart härifrån. Det finns
  inga inbäddade videor från andra sajter, inga knappar för sociala medier och inga annonser.
- Sajten har inga konton och inga kommentarer. Nyckelgeneratorn, seriekonsolen och
  postnummersökningen på Lokala grupper körs i din webbläsare: det du skriver
  där stannar på din enhet.
- Formuläret på Träffar skickar ingenting till oss. Det öppnar ett GitHub-ärende med dina
  svar ifyllda, och GitHub får dem först när du skickar in ärendet.

## Det här stannar i din webbläsare {#browser}

När du väljer följ systemet, mörkt eller ljust i temamenyn sparar din webbläsare
valet i en cookie som heter `dmc-mode` i 1 år. Den gäller för
meshcore-info.eu och dess underdomäner, så varje sida öppnas så som du valde.
Cookien innehåller bara det ordet. Om du aldrig gör ett val sätter sajten ingen cookie.
Rensa webbläsarens webbplatsdata för att ta bort den.

Startsidan kommer också ihåg att du har sett introfilmen, men bara i den här fliken. Vid ett andra besök i samma flik kommer du därför direkt till innehållet. Den uppgiften försvinner när du
stänger fliken.

På en sida med en checklista, till exempel
[checklistan för repeatrar](/guides/repeater-checklist/), sparar din webbläsare vilka
punkter du har bockat av, så de är fortfarande avbockade när du kommer tillbaka. De ligger kvar på
din enhet tills du tar bort bockarna.

Startsidan läser av vilka språk din webbläsare föredrar och öppnar
sajtens version på det språket. Den kontrollen körs i din webbläsare och
skickar ingenting. När den har valt ett språk, eller när du väljer ett i
språkmenyn, sparar din webbläsare det språket på din enhet. Startsidan
öppnas sedan på det språket nästa gång, utan meddelandet om språket.
Rensa webbläsarens webbplatsdata för att ta bort det.

## Det här frågar sajten andra servrar om {#requests}

Startsidan och sidan Nätet visar livesiffror från [meshcore-analyzer.eu](https://meshcore-analyzer.eu), som drivs av samma grupp volontärer. Några andra sidor, som Kom igång, visar en rad med de siffrorna under rubriken. Sidan Hitta kanaler frågar den servern efter kanalerna i landet du väljer. Varje förfrågan bär din IP-adress, webbläsarens namn och version (user agent) och, på Hitta kanaler, det valda landet. En sida utan de här siffrorna kontaktar ingen annan server.

## Det här ser vår värd {#host}

Cloudflare, ett hostingföretag, skickar varje sida till dig. För att skicka en sida till dig
hanterar Cloudflares servrar din förfrågan. Den förfrågan innehåller din IP-adress,
sidans adress och din webbläsares user agent, som hos alla
webbservrar. Cloudflares [integritetspolicy](https://www.cloudflare.com/privacypolicy/)
beskriver hur företaget hanterar de uppgifterna. Cloudflare ber också din webbläsare att
rapportera till företaget när en anslutning misslyckas, så att det kan se avbrott.

Vissa sidor finns också på ett regionalt språk. På de sidorna
frågar sajten vår värd vilket land och vilken region din förfrågan kommer från, så
att den kan erbjuda det språket. Värden avgör det utifrån din IP-adress.
Ingenting sparas eller loggas. När du har valt ett språk slutar sajten
fråga.

Flashern hämtar firmwarefilen för ditt kort via den här sajten, från
MeshCores utgåvor på GitHub. GitHub ser vår server, inte dig.

Volontärerna som driver den här sajten aktiverar inte Cloudflares webbanalys
och har ingen tillgång till loggar över enskilda besökare.

## Var datan kommer ifrån {#data}

Sökningen på sidan för [lokala grupper](/community/) letar upp platser i en kopia av de fria listorna över platser och postnummer från [GeoNames](https://www.geonames.org/), licensierade under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Kopian ligger på den här sajten. Din sökning lämnar aldrig din enhet, och ingen förfrågan går till GeoNames.

## Länkar till andra sajter {#links}

Länkarna på den här sajten går till lokala grupper, kartor, projekt, tillverkare och
GitHub. När du följer en länk gäller den sajtens egen integritetspolicy. Länkarna
"Redigera den här sidan på GitHub" tar dig till GitHub.

## Frågor {#questions}

Skapa ett ärende på [GitHub](https://github.com/meshcore-europe/meshcore-info.eu/issues) om
något på den här sidan är oklart eller inte längre stämmer.
