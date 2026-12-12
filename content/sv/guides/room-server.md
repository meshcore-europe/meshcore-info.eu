---
title: Sätt upp en room server
lead: En room server är en anslagstavla för ditt område. Den som var utom räckhåll loggar in senare och får inläggen hen missade.
description: 'Sätt upp en room server för MeshCore: flasha den, ställ in förinställning, namn och lösenord, placera den där meshen når den och logga in från appen. Kontrollerad mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e6b089dc'
  seeded: '2026-12-12'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', 'd5a2ba81', 'a2cac539', 'd9f101ec', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '7e664843', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'ab1e7d03', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Den här sidan utgår från MeshCore firmware 1.19.0.

Ett meddelande i en kanal når bara dem som är inom räckhåll just då. En room
server sparar inläggen. När du loggar in skickar den inläggen du missade, upp
till de senaste 32. En lokal grupp använder en till utskick och mötesanteckningar.

## Det här bör du veta först {#limits}

- **Den sparar inlägg bara i minnet.** En omstart eller ett strömavbrott raderar dem.
  Ge den en stabil strömförsörjning.
- **Den vidarebefordrar inte trafik.** Till det behöver du en [repeater](/repeater-guide/) på
  ett separat kort.
- **Ett inlägg rymmer upp till 151 byte**, lite mindre än ett sms.

## 1. Flasha den {#flash}

Alla kort på [enhetssidan](/devices/) som anger room server fungerar.
Öppna [flashverktyget](/firmware/flasher/), välj ditt kort och sedan
**Room server**.

Firmwaren för MeshCore körs på LoRa-kort, inte på en Raspberry Pi-dator.
I källkoden finns en room server-version för Raspberry Pi Pico W, ett litet
mikrokontrollerkort.

## 2. Ställ in den via USB {#setup}

Låt kortet sitta kvar i USB-kabeln. Öppna [seriekonsolen](/firmware/console/)
i Chrome eller Edge och skriv de här kommandona:

| Vad | Kommando |
| --- | --- |
| Förinställningen för ditt område | `set radio <freq>,<bw>,<sf>,<cr>` |
| Namnet | `set name <name>` |
| Adminlösenord | `password <new password>` |
| Lösenord för att gå med | `set guest.password <password>` |
| Position, valfritt | `set lat <lat>` och `set lon <lon>` |
| Starta om | `reboot` |

Under [Rekommenderade inställningar](/guides/settings/) hittar du förinställningarna per område.
Utan rätt förinställning hör room servern inte meshen.

**Byt adminlösenordet.** Från början är det `password`, och alla som loggar in
med det blir admin. Sedan 1.19 måste det skilja sig från lösenordet för att
gå med.

**Välj lösenordet för att gå med.** De flesta versioner börjar med `hello`. Med `get
guest.password` ser du ditt. Alla som kan det får läsa och skriva inlägg. Dela det
med dem du vill ha i rummet.

**Låt andra läsa utan lösenord** om du vill. Med `set allow.read.only on`
kommer vem som helst in och kan läsa, men inte skriva inlägg. Inställningen är av från början, så ett felaktigt lösenord
får inget svar.

## 3. Placera den {#place}

Ställ den där en repeater i meshen hör den. Den skickar en flood-advert var
47:e timme, så att andra kan lägga till den. Skriv `advert` en gång när du har placerat den, så
behöver ingen vänta så länge.

## 4. Logga in från appen {#login}

1. Leta upp room servern bland dina kontakter. Den dyker upp när dess advert har nått
   dig.
2. Öppna den och logga in med lösenordet för att gå med.
3. Inläggen du missade kommer in ett i taget. Du skriver ett inlägg som ett meddelande i
   en chatt.

Med adminlösenordet kommer du också åt dess inställningar. Då sköter du den via
radion, med samma kommandon som via USB. Vissa kommandon fungerar bara via USB,
till exempel `set freq` och `erase`.

Med `room.post <text>` skickar du ett inlägg i room serverns eget namn, till exempel ett
utskick.

Alla kommandon, med vad de gör och vilket värde de har från början, finns under
[CLI-kommandon](/guides/cli/).
