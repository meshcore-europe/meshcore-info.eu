---
title: Skupinska sporočila brez repetitorja
lead: Na pohodu, na čolnu ali na festivalskem prostoru te morda ne doseže noben repetitor. Tvoja vozlišča se še vedno slišijo, če so v neposrednem dosegu. Repetitor, ki ga prineseš s seboj, ti doseg poveča.
description: 'MeshCore v skupini uporabljaš tudi tam, kamor ne seže noben repetitor: sporočaj v neposrednem dosegu, prinesi svoj repetitor ali uporabi Repeat Mode na 869.495 MHz. Preverjeno z vdelano programsko opremo 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Ta stran velja za vdelano programsko opremo MeshCore 1.19.0.

## V neposrednem dosegu {#direct}

Companioni so vozlišča, s katerih pošiljaš sporočila. Ko so v neposrednem
dosegu, se slišijo tudi brez repetitorja. Ničesar dodatnega ne potrebuješ.

- Vsak v skupini naj nastavi isto prednastavitev.
- Za neposredna sporočila morata imeti oba drug drugega med stiki. Pošlji
  najavo. V dosegu zadošča najava z nič skoki.
- Za celo skupino uporabi zasebni kanal s skupnim ključem ali kanal s
  ključnikom (hashtag).

Stene, hribi in človeška telesa doseg zmanjšajo.

## Prinesi repetitor {#repeater}

Repetitor je vozlišče, ki sporočila posreduje naprej. Če ga prineseš sam,
najlaže sežeš dlje. V [orodju za nalaganje](/firmware/flasher/) ploščo
sprogramiraj kot repetitor. Nato ji nastavi svojo prednastavitev, ime in novo
skrbniško geslo. Postopek najdeš v [vodniku za repetitor](/repeater-guide/#config).

Postavi ga čim višje: na šotorski drog, na jambor ali na hrib. Napajaš ga
lahko s prenosno baterijo ali z akumulatorjem.

Tvoja vozlišča ohranijo običajne nastavitve. Spet si v mreži, takoj ko je v
bližini kateri od njenih repetitorjev.

- **Regija.** Nov repetitor posreduje sporočila brez regije. Ali aplikacija
  koga v skupini pošilja z regijo, kot privzeto regijo ali na kanalu? To
  regijo dodaj repetitorju ali jo v aplikaciji izbriši.
- **Čas oddajanja.** Vpiši `set dutycycle 10`. Repetitor ima ob zagonu 50 %,
  v Evropi pa je omejitev v tem pasu 10 %.

Če se repetitor premika, so poti, ki so se jih naučila tvoja vozlišča,
neveljavne. V aplikaciji ponastavi pot do stika ali uporabi kanal.

[Sobni strežnik](/guides/room-server/) hrani zadnjih 32 objav za tiste, ki
so bili zunaj dosega. Privzeto sporočil ne posreduje.

## Repeat Mode {#repeat-mode}

Ko vklopiš Repeat Mode, tudi companion posreduje sporočila naprej. Ta
način obstaja od vdelane programske opreme 1.13. Deluje samo na 3
frekvencah: 433.000, 869.495 in 918.000 MHz. V Evropi pride v poštev samo
869.495 MHz. 433.000 leži tik pod pasom brez licence. Za 918 v večjem delu
Evrope velja zelo stroga omejitev.

Zaradi teh omejitev ga uporabi le v skrajnem primeru:

- **Zapustiš mrežo.** Nobena evropska prednastavitev ne uporablja
  869.495 MHz. Vsi v skupini naj preklopijo na iste 4 radijske vrednosti in
  pozneje nazaj.
- **Uporabi pasovno širino 62.5 ali 125 kHz.** Pri 250 kHz signal sega čez
  rob pasu, ki obsega frekvence od 869.4 do 869.65 MHz.
- **Vsaj eno vozlišče ima vklopljen Repeat Mode.**
- **Skupina naj bo majhna.** Vdelana programska oprema ne omejuje, kako
  daleč se sporočilo posreduje.
- **Pošiljaj malo.** Zakonska omejitev je 10 % časa. Companion te ustavi šele
  pri 50 %.

## Preizkusi doma {#test}

Vse nastavi, preden odideš. Oddalji se od ostalih in poglej, kje sporočila ne
pridejo več skozi. Napolni vsa vozlišča in vzemi rezervno baterijo.

## Nujni primeri {#emergencies}

Za klic na pomoč se ne zanašaj na MeshCore: v dosegu morda ni nikogar
in nihče ni dolžan poslušati. V gorah imej s seboj osebni lokacijski
oddajnik (PLB). Na morju imej PLB in radijsko postajo VHF.
