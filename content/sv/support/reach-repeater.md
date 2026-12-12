---
title: Nå en repeater
lead: 'Du når en repeater via meshen, från din companion: logga in med dess lösenord och läs av dess status. Bluetooth kan inte ansluta till en repeater.'
description: 'Anslut till en MeshCore-repeater: logga in via meshen från appen som gäst eller admin, kontrollera att den svarar och spåra vägen dit. Kontrollerat mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Den här sidan utgår från MeshCore firmware 1.19.0. Menynamnen kan skilja sig
något mellan olika versioner av appen.

En repeater har ingen Bluetooth. Du når den via meshen eller med en kabel:

- **Via meshen**, från appen på din companion. Det fungerar överallt dit
  meshen når.
- **Via USB**, med en kabel, i [seriekonsolen](/firmware/console/).

## Logga in via meshen {#login}

1. Leta upp repeatern bland dina kontakter. Den dyker upp när dess advert har
   nått dig. Repeatrar skickar ett advert var 47:e timme.
2. Öppna den och logga in.
   - Som **gäst**, med gästlösenordet, eller utan lösenord om den saknar ett.
     Du ser repeaterns status och grannar.
   - Med **läslösenordet**, om ägaren har satt ett. Då ser du även
     sensorerna. Repeatrar har haft det här lösenordet sedan 1.19.
   - Som **admin**, med adminlösenordet. Då kan du även ändra
     inställningarna. Se [hantera en repeater](/support/manage-repeater/).
3. När du är inloggad ber du om status: batteri, hur länge den har varit
   igång och hur många paket den har skickat och hört.

Varje förfrågan blir trafik i meshen. Logga in när du behöver, inte enligt ett
schema.

## Kontrollera att den svarar {#ping}

Ett svar på din inloggning är själva kontrollen: repeatern hörde dig, och du
hörde den tillbaka. Utan svar har ett av de två meddelandena inte kommit fram.
Försök igen från en högre plats, eller kontrollera vägen enligt nedan.

**Spåra vägen.** I appen kan du skicka en spårning längs vägen till en
kontakt. Varje repeater på vägen lägger till hur bra den hörde den föregående.
Då ser du vilket hopp som är svagt.

## Den svarar inte {#fails}

- **Lösenordet är fel.** En repeater svarar inte alls på fel lösenord, så det
  ser ut som om den är utom räckhåll.
- **Den är utom räckhåll.** Se
  [inga noder eller kontakter](/support/no-nodes/#reach) för hur du hittar en
  repeater inom räckhåll.
- **Vägen dit har brutits.** Nollställ vägen till repeatern i appen, så att
  nästa inloggning skickas som flood.

Nästa steg: [hantera en repeater](/support/manage-repeater/).
