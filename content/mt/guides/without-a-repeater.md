---
title: Ibgħat messaġġi bħala grupp mingħajr repeater
lead: Fuq mixja, fuq dgħajsa jew f'għalqa ta' festival, jista' jkun li l-ebda repeater ma jilħqek. In-nodes tiegħek xorta jisimgħu lil xulxin meta jkunu f'medda diretta, u repeater li ġġib miegħek iwasslek iktar 'il bogħod.
description: 'Uża MeshCore bħala grupp fejn l-ebda repeater ma jilħqek: ibgħat messaġġi f''medda diretta, ġib ir-repeater tiegħek, jew uża Repeat Mode fuq 869.495 MHz. Iċċekkjat mal-firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-13'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Din il-paġna hija bbażata fuq il-firmware 1.19.0 ta' MeshCore.

## F'medda diretta {#direct}

Il-companions huma n-nodes li minnhom tibgħat il-messaġġi. Jisimgħu lil xulxin
mingħajr repeater meta jkunu f'medda diretta. M'għandek bżonn xejn iktar.

- Poġġi lil kulħadd fuq l-istess preset.
- Għal messaġġi diretti, kull wieħed irid ikollu lill-ieħor bħala
  kuntatt. Ibgħat advert. Fil-medda, advert ta' zero hop huwa biżżejjed.
- Għall-grupp kollu, uża kanal privat b'ċavetta komuni, jew kanal b'hashtag.

Il-ħitan, l-għoljiet u l-iġsma tan-nies inaqqsu l-medda.

## Ġib repeater miegħek {#repeater}

Repeater huwa node li jgħaddi l-messaġġi 'l quddiem. L-aħjar mod biex tasal
iktar 'il bogħod huwa repeater li ġġib int stess. Ifflaxja board bħala repeater
fil-[flasher](/firmware/flasher/). Imbagħad agħtih il-preset tiegħek, isem u
password ġdida tal-admin. Il-passi ssibhom fil-[gwida tar-repeater](/repeater-guide/#config).

Poġġih fl-ogħla post li tista': fuq arblu tat-tinda, fuq mast jew fuq għolja.
Tħaddmu b'power bank jew b'batterija.

In-nodes tiegħek iżommu s-settings normali tagħhom. Terġa' tkun fuq il-mesh
hekk kif ikun hemm wieħed mir-repeaters tagħha fil-qrib.

- **Reġjun.** Repeater ġdid jgħaddi l-messaġġi mingħajr reġjun. L-app ta'
  xi ħadd tibgħat b'reġjun, bħala reġjun default jew fuq il-kanal? Żid dak
  ir-reġjun mar-repeater, jew neħħih mill-app.
- **Ħin fl-arja.** Ikteb `set dutycycle 10`. Repeater jibda b'50%, u l-limitu
  fl-Ewropa f'din il-banda huwa 10%.

Jekk ir-repeater jiċċaqlaq, ir-rotot li tgħallmu n-nodes tiegħek jinkisru.
Irrisettja l-path lejn kuntatt fl-app, jew uża kanal.

[Room server](/guides/room-server/) iżomm l-aħħar 32 post għal min kien barra
mill-medda. B'mod default ma jgħaddix messaġġi 'l quddiem.

## Repeat Mode {#repeat-mode}

Meta tixgħel Repeat Mode, companion ukoll jgħaddi l-messaġġi 'l quddiem. Ilu
jeżisti mill-firmware 1.13 u jaħdem fuq 3 frekwenzi biss: 433.000, 869.495 u
918.000 MHz. Fl-Ewropa jaqbel biss 869.495 MHz. 433.000 jinsab ftit taħt
il-banda mingħajr liċenzja, u 918 għandu limitu strett ħafna f'ħafna mill-Ewropa.

Użah bħala l-aħħar għażla, minħabba l-limiti tiegħu:

- **Toħroġ mill-mesh.** L-ebda preset Ewropew ma juża 869.495 MHz. Kulħadd
  fil-grupp jaqleb għall-istess 4 valuri tar-radju, u wara jerġa' lura.
- **Uża bandwidth ta' 62.5 jew 125 kHz.** B'250 kHz taqbeż it-tarf tal-banda,
  li tmur minn 869.4 sa 869.65 MHz.
- **Mill-inqas node wieħed għandu Repeat Mode mixgħul.**
- **Żomm il-grupp żgħir.** Il-firmware ma jillimitax kemm-il darba messaġġ
  jgħaddi 'l quddiem.
- **Ibgħat ftit.** Il-limitu legali huwa 10% tal-ħin, u companion ma jwaqqfekx
  qabel 50%.

## Ittestja d-dar {#test}

Issettja kollox qabel ma titlaq. Imxi 'l bogħod mill-oħrajn u ara fejn
jieqfu l-messaġġi. Iċċarġja kull node u ħu batterija żejda.

## Emerġenzi {#emergencies}

Toqgħodx fuq MeshCore biex issejjaħ għall-għajnuna: jista' jkun li ħadd mhu
fil-medda, u ħadd m'għandu obbligu jisma'. Fil-muntanji, ħu miegħek personal
locator beacon (PLB). Fuq il-baħar, ħu PLB u radju VHF.
