---
title: Meddelanden kommer inte fram
lead: Du skickar ett meddelande och mottagaren får det aldrig. Ta reda på om det är ett direktmeddelande eller en kanal, och gå sedan igenom orsakerna för just den sorten.
description: Kommer dina MeshCore-meddelanden inte fram? Kontrollera kontakterna hos dig och mottagaren, regionerna på repeatrarna, kanalens namn och nyckel och din nods räckvidd. Kontrollerat mot firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-12'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Den här sidan utgår från MeshCore firmware 1.19.0. Kontrollera först att din nod
alls ser andra noder. Gör den inte det, börja med
[inga noder eller kontakter](/support/no-nodes/).

## Ett direktmeddelande kommer inte fram {#direct}

**Du och den andra måste ha varandra som kontakt.** En nod kastar meddelanden från någon den
inte känner, utan att säga något till avsändaren. Skicka en flood-advert och be
den andra personen göra likadant. Då hamnar du i den andras lista och den andra i din.

**Gamla kontakter fungerar, nya aldrig.** Ett första meddelande skickas som
flood. Om det har en region skickar en repeater det bara vidare om den har den
regionen. Ett meddelande utan region går igenom, om inte repeatern blockerar
sådana. Senare meddelanden följer en inlärd väg, och där stoppar ingen
regionkontroll dem. Fråga din [lokala grupp](/community/) vilka regioner
repeatrarna omkring dig har, och kontrollera
[inställningarna för ditt område](/guides/settings/#traffic).

**Meddelandet kommer fram, men inte bekräftelsen.** Mottagaren har läst ditt
meddelande, men din app väntar fortfarande. Vägen tillbaka kan vara svagare än
vägen dit. Vid ett första meddelande skickar mottagarens app bekräftelsen som
flood i sin egen region. Om din och kontaktens regioner skiljer sig åt och ingen repeater har
båda, når bekräftelsen dig aldrig. Kom överens med din kontakt om en region,
eller fråga din [lokala grupp](/community/) vilken du ska använda.

**Det fungerade förut men har slutat.** Ett meddelande till en känd kontakt
följer den väg den har lärt sig. Försvinner en repeater på den vägen, går
meddelandet förlorat under färden. Återställ vägen till kontakten i appen. Då
skickas nästa meddelande som flood och hittar en ny väg.

## Ett kanalmeddelande kommer inte fram {#channel}

**Du och den andra använder samma kanal.** En kanal är ett namn och en nyckel. För en
hashtagkanal som `#nl` räknas nyckeln fram ur namnet, så samma namn ger samma
kanal. Kontrollera stavningen, med `#`. För en privat kanal behöver båda
samma nyckel. På [Hitta kanaler](/guides/channels/) ser du kanalerna som hörs i
ditt land, med deras nycklar.

**Repeatrarna omkring dig har kanalens region.** Ett kanalmeddelande skickas
alltid som flood. Om det har en region skickar en repeater utan den regionen
inte meddelandet vidare, precis som med ett första direktmeddelande ovan. Utan
region går det igenom, om inte repeatern blockerar sådana.

## Ditt meddelande kommer inte ut {#reach}

Du läser vad andra skriver, men ingen svarar dig. Din förinställning är alltså
rätt: med fel förinställning skulle du inte höra något alls.

**Se om en repeater hörde dig.** Appen kan räkna hur många gånger din nod hörde
en repeater skicka ditt meddelande vidare. Har den gjort det, finns ditt
meddelande hos en repeater nära dig. Det säger inget om mottagaren. Ett
direktmeddelande får en bekräftelse från mottagaren, ett kanalmeddelande får
det aldrig.

**En repeater når dig, men du når inte den.** En högt placerad repeater med en
bra antenn når en liten nod. Den lilla nodens signal är ändå för svag för att
höras genom bruset där uppe. En repeater i din kontaktlista är inte alltid inom
räckvidd: repeatrar skickar adverts vidare, som standard upp till 8 hopp.
[Kartorna](/map/) visar var repeatrarna finns. Ta med noden ut eller till
ett högt fönster, och kontrollera att antennen är fastskruvad. Byggare
berättar om antenner som säljs för 868 MHz men är gjorda för 915 MHz. Läs
[antennguiden](/guides/antenna/).
[Spåra vägen](/support/reach-repeater/#ping) för att se vilket hopp som är svagt.

**Dina meddelanden har ingen region.** En ny companion har ingen region
inställd. I många områden är repeatrarna inställda på att kasta meddelanden
utan region, direkt eller efter ett visst antal hopp. Din nod filtrerar inte
det den tar emot efter region, så du fortsätter att läsa de andras meddelanden.
Fråga din [lokala grupp](/community/) vilken region du ska ställa in.

**Du har ställt in längre väghashar.** Repeatrar med firmware 1.13 eller äldre
kastar meddelanden med en väghash på 2 eller 3 byte. Ställ tillbaka den till
1 byte i appens experimentella inställningar och skicka igen.

**Appen visar 10 dBm på en Heltec V4.** Det stämmer, så höj inte värdet:
förstärkaren på kortet gör om det till cirka 22 dBm.

**Sitter du fortfarande fast?** Fråga din [lokala grupp](/community/), eller
titta på de andra [problemen](/support/).
