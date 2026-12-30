---
title: Kom igång
lead: Från en ny radio till ditt första meddelande på meshen. Du behöver en liten LoRa-radio, en dator för att installera MeshCore på den och en telefon eller bärbar dator för appen.
description: Installera MeshCore på din radio från webbläsaren, parkoppla appen, ställ in den radioförinställning och region som ditt område använder, och skicka ditt första meddelande.
eyebrow: 6 steg · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Stegen är skrivna för MeshCore-firmware 1.19.0. I din version av appen kan menyerna heta något lite annat.

De här orden återkommer i varje steg:

- Ett **kort** är den lilla LoRa-enhet du köper. LoRa är en radioteknik som skickar korta meddelanden långt och drar lite ström.
- **Firmware** är programvaran som körs på kortet. Att lägga in den kallas att **flasha**.
- En **nod** är ett kort med MeshCore på. Noden du själv skickar meddelanden med kallas **companion**.
- En **repeater** är en nod som skickar andras meddelanden vidare.

## 1. Välj ett kort {#device}

På [enhetssidan](/devices/) står det för varje kort vad det passar till. Välj ett där det står companion. Du parkopplar det med telefonen eller den bärbara datorn via Bluetooth eller USB. Det finns också kort med egen skärm och eget tangentbord, och till dem behöver du ingen telefon.

Ta versionen för 868 MHz. Med antennen som följer med kan du börja direkt.

Har du Meshtastic på kortet nu? Då byter du ut det mot MeshCore. Efter det kan du inte längre prata med Meshtastic-noder.

{{< callout type="warning" >}}
Montera alltid antennen först och slå på kortet först därefter. När en LoRa-radio sänder utan antenn kan chippet gå sönder.
{{< /callout >}}

## 2. Installera MeshCore på det {#flash}

1. Anslut kortet till datorn med en USB-kabel. Om datorn inte ser kortet, prova en annan kabel. Vissa kablar kan bara ladda.
2. Öppna [flashern](/firmware/flasher/) i Chrome, Edge eller Opera.
3. Välj ditt kort och sedan rollen **Companion, Bluetooth**. Ska du bara använda det med kabel, välj **Companion, USB**.
4. För ett nytt kort väljer du **Ny installation** och trycker på **Anslut och flasha**. För vissa kort kopierar du själv en fil till kortet. Då visar flashern hur du gör.

Vill du ha en nyare version senare, välj **Uppdatera**. Då behåller du dina kontakter och även nyckeln som andra känner igen din nod på. Med en ny installation förlorar du båda.

Fungerar det inte, se [webbflashern fungerar inte](/support/flasher/).

## 3. Installera appen {#app}

Den officiella MeshCore-appen finns för Android, iOS, Windows, macOS och Linux. På [MeshCore-appar](/apps/) står alla versioner och vad de kostar. På en dator behöver du inte installera något: öppna [app.meshcore.nz](https://app.meshcore.nz) i Chrome eller Edge och anslut noden med en USB-kabel.

Vi gillar också [KiekR](https://kiekr.app/). Med den appen skickar du meddelanden och ser på en karta var du har täckning. KiekR är fortfarande i beta och finns bara för telefonen. Nästa steg handlar om den officiella appen.

## 4. Parkoppla din nod {#pair}

Slå på noden, öppna appen och anslut via Bluetooth. Frågar appen efter en PIN-kod står den på nodens skärm. Har noden ingen skärm är koden `123456`.

Ge sedan noden ett namn. Alla på meshen ser namnet, så använd hellre inte ditt fullständiga namn eller din adress.

## 5. Ställ in din förinställning och region {#preset}

Din radio måste ha samma värden som noderna omkring dig, annars hör du ingenting. Det är det **förinställningar** är till för: med 1 val blir alla värden rätt. Välj i appens radioinställningar den förinställning som används nära dig.

{{< presets >}}

Finns ditt land inte i listan, välj **EU/UK (Narrow)**. Saknas din förinställning i appen kan du också skriva in värdena själv.

I vissa områden behöver du också en **region**. Det är en kort kod för det område dit ditt meddelande ska, som `nl` för Nederländerna. En ny companion har ingen än. Då kan du läsa vad andra skriver, men repeatrar som tittar på regionen skickar inte dina meddelanden vidare.

1. Leta upp ditt område i [rekommenderade inställningar](/guides/settings/), eller fråga din [lokala grupp](/community/) vilken kod du behöver.
2. Skriv in koden i appen som standardregion. Fältet finns i de experimentella inställningarna.

Används inga regioner nära dig, lämna fältet tomt.

## 6. Säg hej {#hello}

1. **Visa att du finns.** Tryck på advert-knappen i appen och välj *flood*. En *advert* är ett kort meddelande med din nods namn. Repeatrar skickar den vidare, så att även folk längre bort kan lägga till dig.
2. **Skriv något i Public.** Den kanalen finns redan i din app. Du behöver inga kontakter för den, och alla som tar emot ditt meddelande kan läsa det.
3. **Ge kontaktlistan lite tid.** Du ser någon först när du har tagit emot en advert från den noden. Repeatrar skickar som standard en var 47:e timme, så första dagen kan listan fortfarande vara tom.
4. **Lägg till någon själv.** Det går också utan advert: skanna nodens QR-kod med appen. På [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) finns den på sidan för varje nod som har hörts där.
5. **Skicka ett privat meddelande.** Öppna en kontakt och skriv ditt meddelande. Den andra personen måste också ha dig som kontakt.
6. **Lägg till en kanal.** Tryck på de 3 prickarna uppe till höger, välj *Lägg till kanal* och sedan *Gå med i en hashtagkanal*, och skriv namnet. För ett test använder du `#test`. Din [lokala grupp](/community/) vet vilka kanaler som finns nära dig, som `#nl`.

Vill du också träffa de andra på riktigt? Se om det finns en [träff](/meetings/) nära dig.

## När något inte fungerar {#troubleshooting}

- **Appen hittar inte din nod, eller parkopplingen misslyckas.** Du kanske har lagt in USB-versionen på kortet. Läs vidare i [Bluetooth och parkoppling](/support/bluetooth/).
- **Kontaktlistan är fortfarande tom efter 2 dagar.** Läs vidare i [inga noder eller kontakter](/support/no-nodes/).
- **Du läser andra, men ingen svarar.** Kontrollera först att din region stämmer. Läs vidare i [meddelanden kommer inte fram](/support/messages/#reach).
- **Något annat.** Under [Hjälp](/support/) finns en sida för varje problem, och din [lokala grupp](/community/) känner meshen omkring dig.
