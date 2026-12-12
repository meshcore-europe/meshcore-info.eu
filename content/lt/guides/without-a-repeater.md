---
title: Žinutės grupėje be retransliatoriaus
lead: Žygyje, valtyje ar festivalio lauke tavęs gali nepasiekti joks retransliatorius. Tavo mazgai vis tiek girdi vienas kitą tiesioginiame ryšio nuotolyje, o atsineštas retransliatorius nuneša toliau.
description: 'Naudok MeshCore grupėje ten, kur nepasiekia joks retransliatorius: rašyk tiesioginiame nuotolyje, atsinešk savo retransliatorių arba įjunk Repeat Mode 869.495 MHz dažniu. Patikrinta su programine įranga 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Šis puslapis atitinka MeshCore programinę įrangą 1.19.0.

## Tiesioginiame nuotolyje {#direct}

Kompanionai yra mazgai, iš kurių rašai žinutes. Tiesioginiame nuotolyje jie girdi
vienas kitą be retransliatoriaus. Nieko papildomo tau nereikia.

- Nustatyk visiems tą patį profilį.
- Tiesioginėms žinutėms abiem reikia turėti vienas kitą kontaktuose. Išsiųsk
  skelbimą. Nuotolyje pakanka skelbimo be šuolių.
- Visai grupei naudok privatų kanalą su bendru raktu arba grotažymės kanalą.

Sienos, kalvos ir žmonių kūnai sutrumpina nuotolį.

## Atsinešk retransliatorių {#repeater}

Retransliatorius yra mazgas, kuris perduoda žinutes toliau. Geriausiai toliau
pasieksi su savo atsineštu retransliatoriumi. [Įrašymo įrankyje](/firmware/flasher/)
įrašyk į plokštę retransliatoriaus programinę įrangą. Tada nustatyk jam savo profilį,
pavadinimą ir naują administratoriaus slaptažodį. Žingsnius rasi
[retransliatoriaus vadove](/repeater-guide/#config).

Pastatyk jį kuo aukščiau: ant palapinės stulpo, stiebo ar kalvos. Jį maitina
išorinė baterija arba akumuliatorius.

Tavo mazgams nustatymų keisti nereikia. Vėl būsi mesh tinkle, kai tik šalia
atsiras vienas iš jo retransliatorių.

- **Regionas.** Naujas retransliatorius perduoda žinutes be regiono. Ar kieno nors
  programėlė siunčia su regionu, kaip numatytuoju regionu arba kanale? Pridėk tą regioną
  retransliatoriui arba išvalyk jį programėlėje.
- **Eterio laikas.** Įvesk `set dutycycle 10`. Retransliatoriaus pradinė reikšmė yra 50%,
  o Europoje šioje juostoje riba yra 10%.

Kai retransliatorius juda, tavo mazgų išmokti maršrutai nustoja veikti.
Programėlėje iš naujo nustatyk maršrutą iki kontakto arba naudok kanalą.

[Kambario serveris](/guides/room-server/) saugo paskutinius 32 įrašus tiems,
kurie buvo už nuotolio ribų. Pagal numatytuosius nustatymus jis žinučių neperduoda.

## Repeat Mode {#repeat-mode}

Kai Repeat Mode įjungtas, žinutes toliau perduoda ir kompanionas. Ši funkcija yra
nuo programinės įrangos 1.13 versijos ir veikia tik 3 dažniuose: 433.000, 869.495 ir
918.000 MHz. Europoje tinka tik 869.495 MHz. 433.000 yra šiek tiek žemiau
nelicencijuojamos juostos, o 918 daugelyje Europos šalių turi labai griežtą ribą.

Dėl šių apribojimų naudok jį tik kraštutiniu atveju:

- **Tu išeini iš mesh tinklo.** Joks Europos profilis nenaudoja 869.495 MHz. Visi
  grupės nariai nustato tas pačias 4 radijo reikšmes, o paskui grąžina senąsias.
- **Naudok 62.5 arba 125 kHz pralaidumą.** 250 kHz išeina už juostos krašto,
  o juosta tęsiasi nuo 869.4 iki 869.65 MHz.
- **Bent viename mazge įjungtas Repeat Mode.**
- **Grupė turi būti maža.** Programinė įranga neriboja, kaip toli žinutė
  perduodama toliau.
- **Siųsk mažai.** Pagal teisės aktus riba yra 10% laiko, o kompanionas tavęs nesustabdo
  iki 50%.

## Išbandyk namuose {#test}

Viską nustatyk prieš išvykdamas. Paeik toliau nuo kitų ir pažiūrėk, kur žinutės
nebepasiekia. Įkrauk visus mazgus ir pasiimk atsarginę bateriją.

## Nelaimės atveju {#emergencies}

Nesitikėk, kad per MeshCore iškviesi pagalbą: nuotolyje gali nebūti nė vieno
ir niekas neprivalo klausytis. Kalnuose turėk asmeninį vietos nustatymo švyturį (PLB).
Jūroje turėk PLB ir VHF radijo stotelę.
