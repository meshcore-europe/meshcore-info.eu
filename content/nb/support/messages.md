---
title: Meldinger kommer ikke frem
lead: Du sender en melding, men mottakeren får den aldri. Finn ut om det gjelder en direktemelding eller en kanal. Sjekk så årsakene for den typen.
description: Kommer ikke MeshCore-meldingene dine frem? Sjekk kontaktene på begge sider, regionene på repeaterne, kanalnavnet og nøkkelen, og rekkevidden til noden din. Kontrollert mot firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-12'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Denne siden gjelder MeshCore-firmware 1.19.0. Sjekk først at noden din ser
andre noder i det hele tatt. Gjør den ikke det, begynner du med
[ingen noder eller kontakter](/support/no-nodes/).

## En direktemelding kommer ikke frem {#direct}

**Du og den andre må ha hverandre som kontakt.** En node forkaster meldinger fra noen den
ikke kjenner, uten å si fra til avsenderen. Send en flood-advert, og be den
andre om å gjøre det samme. Da dukker du og den andre opp i hverandres liste.

**Gamle kontakter virker, nye aldri.** En første melding sendes som flood. Har
den en region, sender en repeater den bare videre hvis repeateren har den
regionen. En melding uten region slipper gjennom, med mindre repeateren
blokkerer slike. Senere meldinger følger en innlært rute, og der stopper ingen
regionsjekk dem. Spør [den lokale gruppen din](/community/) hvilke regioner
repeaterne rundt deg har. Sjekk også [innstillingene for området ditt](/guides/settings/#traffic).

**Meldingen kommer frem, men bekreftelsen gjør det ikke.** Mottakeren har lest
meldingen din, men appen din venter fortsatt. Veien tilbake kan være svakere
enn veien dit. Ved en første melding sender mottakerens app bekreftelsen som
flood i sin egen region. Har du og kontakten din ulike regioner, og ingen repeater har begge,
når bekreftelsen deg aldri. Bli enig med kontakten din om én region. Du kan
også spørre [den lokale gruppen din](/community/) hvilken du bør bruke.

**Det virket før, men nå har det stoppet.** En melding til en kjent kontakt
følger ruten den har lært. Forsvinner en repeater på den ruten, går meldingen
tapt underveis. Nullstill stien til den kontakten i appen. Da sendes neste
melding som flood og finner en ny rute.

## En kanalmelding kommer ikke frem {#channel}

**Du bruker samme kanal som de andre.** En kanal består av et navn og en nøkkel. For en
hashtag-kanal som `#nl` er nøkkelen avledet av navnet. Samme navn gir altså
samme kanal. Sjekk stavemåten, med `#`. For en privat kanal må begge parter ha
samme nøkkel. Under [Finn kanaler](/guides/channels/) ser du kanalene som høres
i landet ditt, med nøklene deres.

**Repeaterne rundt deg har kanalens region.** En kanalmelding sendes alltid
som flood. Har den en region, sender en repeater uten den regionen den ikke
videre, slik som med en første direktemelding ovenfor. Uten region slipper den
gjennom, med mindre repeateren blokkerer slike.

## Meldingen din kommer ikke ut {#reach}

Du leser det andre skriver, men ingen svarer deg. Da er forhåndsinnstillingen
din riktig: med feil forhåndsinnstilling ville du ikke hørt noe som helst.

**Se om en repeater hørte deg.** Appen kan telle hvor mange ganger noden din
hørte en repeater sende meldingen din videre. Skjedde det, har en repeater i
nærheten meldingen din. Det sier ingenting om mottakeren. En direktemelding får
en bekreftelse fra mottakeren. En kanalmelding får det aldri.

**En repeater når deg, men du når ikke den.** En høyt plassert repeater med god
antenne når en liten node. Signalet fra den noden er likevel for svakt
til å høres over støyen der oppe. En repeater i kontaktlisten din er ikke
alltid innenfor rekkevidde: repeatere sender adverts videre, som standard opptil
8 hopp. På [kartene](/map/) ser du hvor repeaterne står. Ta noden med ut eller
til et høyt vindu, og sjekk at antennen er skrudd på. Byggere melder om
antenner solgt for 868 MHz som egentlig er laget for 915 MHz. Se
[antenneguiden](/guides/antenna/).
[Spor ruten](/support/reach-repeater/#ping) for å se hvilket hopp som er svakt.

**Meldingene dine har ingen region.** En ny companion har ingen region satt.
Mange områder stiller repeaterne sine til å forkaste meldinger uten region,
enten med en gang eller etter et visst antall hopp. Noden din filtrerer ikke
det den mottar etter region. Derfor leser du fortsatt de andre. Spør
[den lokale gruppen din](/community/) hvilken region du skal sette.

**Du har satt lengre sti-hasher.** Repeatere med firmware 1.13 eller eldre
forkaster meldinger med en sti-hash på 2 eller 3 byte. Sett den tilbake til
1 byte i appens eksperimentelle innstillinger, og send på nytt.

**Appen viser 10 dBm på en Heltec V4.** Det stemmer, så ikke skru det opp:
forsterkeren på kortet gjør det om til omtrent 22 dBm.

**Står du fortsatt fast?** Spør [den lokale gruppen din](/community/), eller se
de andre [problemene](/support/).
