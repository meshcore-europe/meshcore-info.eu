---
title: Kom igång
lead: Från en ny radio till ditt första meddelande på meshen. Du behöver en liten LoRa-radio, en dator för att installera MeshCore på den och en telefon eller bärbar dator för appen.
description: Installera MeshCore på din radio från webbläsaren, parkoppla appen, ställ in den radioförinställning och region som ditt område använder, och skicka ditt första meddelande.
eyebrow: 6 steg · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

De här stegen följer firmware MeshCore 1.19.0. Menynamnen i appen kan skilja sig lite mellan versioner.

De här orden återkommer i varje steg:

- Ett **kort** är den lilla LoRa-radio du köper. LoRa bär korta meddelanden långt med lite ström.
- **Firmware** är programvaran på kortet. Att **flasha** är att installera den där.
- En **nod** är ett kort som kör MeshCore. Din blir en **companion**: noden du skriver från.
- En **repeater** är en nod som skickar andras meddelanden vidare.

## 1. Välj ett kort {#device}

Välj ett kort på [enhetssidan](/devices/) som anger companion. Du parkopplar det med telefonen eller den bärbara datorn via Bluetooth eller USB. Vissa kort har egen skärm och eget tangentbord, och fungerar utan telefon.

Ta 868 MHz-versionen. Antennen i kartongen duger.

Kör ditt kort Meshtastic nu? MeshCore ersätter det, och de 2 kan inte prata med varandra.

{{< callout type="warning" >}}
Montera antennen innan du slår på radion. En LoRa-radio som sänder utan
antenn kan skada sitt eget chip.
{{< /callout >}}

## 2. Installera MeshCore på det {#flash}

1. Anslut kortet till datorn med en USB-datakabel. Vissa kablar laddar bara, och då ser datorn inte kortet.
2. Öppna [flashern](/firmware/flasher/) i Chrome, Edge eller Opera.
3. Välj ditt kort, och **Companion, Bluetooth** som roll. Välj **Companion, USB** om du bara ska använda det med kabel.
4. Välj **Ny installation** för ett nytt kort och tryck på **Anslut och flasha**. För vissa kort kopierar du i stället en fil till kortet; flashern visar hur.

Välj **Uppdatera** när du senare installerar en nyare version. Den behåller dina kontakter och din nyckel, som är det andra känner igen din nod på. En ny installation raderar båda.

Stannar den halvvägs? Se [webbflashern fungerar inte](/support/flasher/).

## 3. Installera appen {#app}

Den officiella MeshCore-appen finns för Android, iOS, Windows, macOS och Linux. [MeshCore-appar](/apps/) länkar till varje version och säger vad den kostar. På en dator kan du också använda [app.meshcore.nz](https://app.meshcore.nz) i Chrome eller Edge, med en USB-kabel.

Vi gillar också [KiekR](https://kiekr.app/), en telefonapp för meddelanden som även kartlägger täckning. Den är i beta. Nästa steg följer den officiella appen.

## 4. Parkoppla din nod {#pair}

Slå på noden, öppna appen och anslut till noden via Bluetooth. När appen
frågar efter en PIN-kod:

- en nod **med** skärm visar en PIN-kod, och du skriver in den;
- en nod **utan** skärm använder `123456`.

Ge sedan din nod ett namn. Alla på meshen kan se det, så utelämna fullständigt namn och adress om du inte vill dela dem.

## 5. Ställ in förinställningen och regionen för ditt område {#preset}

**Förinställningen är obligatorisk.** Den ställer in frekvensen och 3 andra radiovärden. Med andra värden än noderna omkring dig hör du ingenting. Välj den förinställning som ditt område använder i appens radioinställningar:

{{< presets >}}

Finns inte ditt land i listan? Använd då **EU/UK (Narrow)**. Finns inte din förinställning i appen? Skriv in dess värden för hand.

**Ställ in regionen om ditt område använder en.** En region är en kort kod för det område ett meddelande är avsett för, som `nl` för Nederländerna. En ny companion har ingen, och i vissa områden kastar repeatrar ett meddelande utan region. Då läser du andra, men dina egna meddelanden kommer inte fram.

1. Leta upp ditt område i [rekommenderade inställningar](/guides/settings/), eller fråga din [lokala grupp](/community/) vilken kod du ska använda.
2. Ange den som standardregion, i appens experimentella inställningar.

Använder ditt område inga regioner? Lämna fältet tomt.

## 6. Säg hej {#hello}

1. **Annonsera dig.** Tryck på advert-knappen i appen och välj *flood*. En *advert* är ett kort meddelande med din nods namn. Repeatrar skickar en flood-advert vidare, så att folk längre bort kan lägga till dig.
2. **Skriv i Public.** Den här kanalen finns redan i appen, och du behöver inga kontakter för att använda den. Alla som tar emot ditt meddelande kan läsa det.
3. **Ge kontaktlistan tid.** Någon dyker upp där när deras advert når dig. Repeatrar skickar som standard en flood-advert var 47:e timme, så en tom lista första dagen är normalt.
4. **Lägg till någon för hand.** Du behöver inte vänta på en advert: skanna QR-koden för deras nod med appen. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) visar en på sidan för varje nod den har hört.
5. **Skicka ett privat meddelande.** Öppna en kontakt och skriv. Den andra personen måste också ha dig som kontakt.
6. **Lägg till en kanal.** Tryck på de 3 prickarna uppe till höger i appen, välj *Add Channel* och sedan *Join a Hashtag Channel*, och skriv namnet. Använd `#test` för att prova dig fram. Din [lokala grupp](/community/) vet vilka kanaler som är aktiva nära dig, som `#nl`.

Vill du träffa de andra på riktigt? Se [träffarna](/meetings/) nära dig.

## När något inte fungerar {#troubleshooting}

- **Appen hittar inte din nod, eller parkopplingen misslyckas.** Kortet kan ha USB-versionen. Se [Bluetooth och parkoppling](/support/bluetooth/).
- **Kontaktlistan är fortfarande tom efter 2 dagar.** Se [inga noder eller kontakter](/support/no-nodes/).
- **Du läser andra, och ingen svarar.** Regionen är det första du ska kontrollera. Se [meddelanden kommer inte fram](/support/messages/#reach).
- **Något annat.** [Hjälp](/support/) har en sida för varje problem, och din [lokala grupp](/community/) känner meshen omkring dig.
