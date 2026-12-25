---
title: Bidra
lead: Frivilliga skriver, granskar och översätter den här webbplatsen. Så här hjälper du till, med eller utan ett GitHub-konto.
description: Lägg till din grupp, en enhet eller ett projekt, granska en översättning eller förbättra en guide på meshcore-info.eu.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

Allt på den här webbplatsen finns i ett öppet
[GitHub-repository](https://github.com/meshcore-europe/meshcore-info.eu). Mindre ändringar
skickar du in via ett formulär på GitHub (ett issue). Större ändringar skickar du som en pull
request: ett förslag på ändringar i filerna, som en ansvarig granskar. En
ansvarig kontrollerar varje ändring innan den publiceras.

Har du inget GitHub-konto? Berätta för oss på [Discord](https://discord.meshcore-info.eu/): en
grupp som saknas, en felaktig uppgift eller en översättning som låter konstig. En frivillig
tar hand om resten.

## Varför vi gör det här {#why}

Vi gör meshcore-info.eu och [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) för att vi tycker om tekniken: radio, antenner och ett nät som du bygger själv. Och för att en mesh som fungerar bra hjälper alla som använder den. Där många repeatrar står nära varandra fortsätter meshen att fungera när en faller bort. Det kräver människor som vet vilka inställningar grannarna använder, och som kan se vad deras nod gör. Den här sajten förklarar, och analysatorn visar. Båda är gratis, utan annonser, butikslänkar eller spårning.

## Lägg till din grupp {#community}

Driver du en lokal MeshCore-grupp som alla kan gå med i? Fyll i
[formuläret för grupper](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml)
med namnet, området och de offentliga länkarna. När vi har lagt till din grupp syns den
på sidan [Lokala grupper](/community/) på alla språk.

## Föreslå en enhet eller ett projekt {#device-project}

På [enhetssidan](/devices/) står specifikationer från tillverkarnas
dokumentation. Sidan länkar aldrig till butiker. Föreslå hårdvara med
[enhetsformuläret](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml).
Har du byggt en app, ett verktyg, en brygga eller en hårdvarudesign för MeshCore med öppen källkod?
Lägg till den med
[projektformuläret](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## Granska en översättning {#translate}

Sidor på andra språk börjar som maskinöversättningar, och det står högst
upp på sidan. Översättningarna finns i ett eget repository,
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n), så
du behöver aldrig röra webbplatsens kod. Om du kan något av språken
bra kan du göra översättningen bättre:

1. Öppna sidan och följ länken "Help improve this translation". Den öppnar
   filen på GitHub, där du kan redigera den i webbläsaren.
2. Rätta formuleringarna. Behåll länkar, kod, siffror och namn som MeshCore
   exakt som de är.
3. Ändra `status: ai` till `status: human` i blocket `translation` högst upp,
   och föreslå sedan ändringen.

Korta texter, som beskrivningen av en grupp eller ett projekt, finns i
`data/i18n/<language>.json`. Byt ut en maskinöversatt post mot din egen formulering,
skriven som vanlig text mellan citattecken.

Arbetar du med en AI-agent? Låt den arbeta i
[översättningsrepositoryt](https://github.com/meshcore-europe/meshcore-i18n),
där stegen för agenter finns. Agenten översätter det som saknas och visar
dig resten så att du kan kontrollera det. Bara det du har läst räknas som granskat.

Har du hittat ett felaktigt ord men saknar tid att rätta det? Rapportera det med
[översättningsformuläret](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## Förbättra en guide {#guides}

Guiderna skrivs först på engelska och översätts sedan från engelskan. Rättelser
och nya ämnen är välkomna via
[innehållsformuläret](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
eller en pull request. Fakta ska ha en källa: MeshCores firmware eller dokumentation, en
tillsynsmyndighet, en tillverkare eller en underhållare. Skriv med egna ord. Ett
kort citat med källa går bra.

I [bidragsguiden](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
står det hur du arbetar med webbplatsen på din egen dator.

## Översättningsstatus {#coverage}

"Granskad" betyder att en person har kontrollerat
översättningen. "Maskin" betyder maskinöversatt och ännu inte granskad.
"Inaktuell" betyder att den engelska texten har ändrats efter att översättningen gjordes.
"Saknas" betyder att sidan ännu inte har någon översättning.

{{< coverage >}}

## Tack till {#credits}

Webbplatsen är byggd med [Astro](https://astro.build/). Den använder typsnitten
IBM Plex Sans och IBM Plex Mono, under SIL Open Font License. Översättningarna
följer
konventionerna i [kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n) och
delar dess MeshCore-ordlistor. Själva MeshCore utvecklas på
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore).

Text och översättningar är licensierade under CC BY 4.0, koden under MIT-licensen.
