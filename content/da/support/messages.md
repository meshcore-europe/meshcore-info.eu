---
title: Beskeder kommer ikke frem
lead: Du sender en besked, og modtageren får den aldrig. Find ud af, om det er en direkte besked eller en kanal. Tjek derefter årsagerne for den type.
description: Kommer dine MeshCore-beskeder ikke frem? Tjek kontakter i begge ender, regioner på repeaterne, kanalens navn og nøgle og din nodes rækkevidde. Kontrolleret mod firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-12'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Denne side følger MeshCore firmware 1.19.0. Tjek først, at din node overhovedet
ser andre noder. Gør den ikke det, så start med
[ingen noder eller kontakter](/support/no-nodes/).

## En direkte besked kommer ikke frem {#direct}

**I skal begge have hinanden som kontakt.** En node smider en besked fra en
ukendt afsender væk uden at sige det til afsenderen. Send en flood-advert, og bed
den anden om også at sende en. Så står I begge på hinandens liste.

**Gamle kontakter virker, nye gør aldrig.** En første besked sendes som flood.
Har den en region, sender en repeater den kun videre, hvis den har den region.
En besked uden region kommer igennem, medmindre repeateren blokerer beskeder uden
region. Senere beskeder følger en lært rute, og den rute stopper ingen
regionskontrol. Spørg din [lokale gruppe](/community/), hvilke regioner
repeaterne omkring dig har, og tjek
[indstillingerne for dit område](/guides/settings/#traffic).

**Beskeden kommer frem, men bekræftelsen gør ikke.** Modtageren har læst din
besked, men din app venter stadig. Vejen tilbage kan være svagere end vejen
derhen. Ved en første besked sender modtagerens app bekræftelsen som flood i sin
egen region. Har I forskellige regioner, og har ingen repeater begge, når
bekræftelsen aldrig frem til dig. Aftal én region med din kontakt, eller spørg
din [lokale gruppe](/community/), hvilken du skal bruge.

**Det virkede før, men holdt op.** En besked til en kendt kontakt følger den
rute, den har lært. Forsvinder en repeater på ruten, går beskeden tabt
undervejs. Nulstil stien til kontakten i appen. Så sendes næste besked som
flood og finder en ny rute.

## En kanalbesked kommer ikke frem {#channel}

**I bruger samme kanal.** En kanal er et navn og en nøgle. For en
hashtag-kanal som `#nl` udledes nøglen af navnet, så samme navn giver samme
kanal. Tjek stavemåden, med `#`. For en privat kanal skal I begge have samme
nøgle. [Find kanaler](/guides/channels/) viser de kanaler, der høres i dit land,
med deres nøgler.

**Repeaterne omkring dig har kanalens region.** En kanalbesked sendes altid
som flood. Har den en region, videresender en repeater uden den region den ikke,
ligesom med en første direkte besked ovenfor. Uden region kommer den igennem,
medmindre repeateren blokerer beskeder uden region.

## Din besked kommer ikke ud {#reach}

Du kan læse, hvad andre skriver, men ingen svarer dig. Så er din
forudindstilling rigtig: med den forkerte ville du slet ikke høre noget.

**Se, om en repeater hørte dig.** Appen kan tælle, hvor ofte din node hørte en
repeater sende din besked videre. Skete det, har en repeater i nærheden din
besked. Det siger intet om modtageren. En direkte besked får en bekræftelse fra
modtageren, en kanalbesked får aldrig en.

**En repeater når dig, men du når den ikke.** En højtplaceret repeater med en
god antenne når en lille node. Nodens signal er derimod for svagt til at blive
hørt over støjen dér. En repeater på din kontaktliste er ikke altid inden for
rækkevidde: repeatere sender adverts videre, som standard op til 8 hop.
[Kortene](/map/) viser, hvor repeaterne står. Tag noden udenfor eller hen til et
højt vindue, og tjek, at antennen er skruet på. Byggere melder om antenner, der
sælges til 868 MHz, men er lavet til 915 MHz. Se [antenneguiden](/guides/antenna/).
[Spor ruten](/support/reach-repeater/#ping) for at se, hvilket hop der er svagt.

**Dine beskeder har ingen region.** En ny companion har ingen region indstillet.
Mange områder indstiller deres repeatere til at smide beskeder uden region væk,
med det samme eller efter et antal hop. Din node filtrerer ikke det, den
modtager, efter region. Derfor kan du stadig læse de andre. Spørg din
[lokale gruppe](/community/), hvilken region du skal vælge.

**Du har valgt længere sti-hashes.** Repeatere på firmware 1.13 eller ældre
smider beskeder med en sti-hash på 2 eller 3 bytes væk. Sæt den tilbage til
1 byte i appens eksperimentelle indstillinger, og send igen.

**Appen viser 10 dBm på en Heltec V4.** Det er korrekt, så skru ikke op for den:
forstærkeren på kortet gør det til cirka 22 dBm.

**Sidder du stadig fast?** Spørg din [lokale gruppe](/community/), eller se de
andre [problemer](/support/).
