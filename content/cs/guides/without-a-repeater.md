---
title: Skupinové zprávy bez repeateru
lead: Na túře, na lodi nebo na festivalové louce na tebe žádný repeater dosáhnout nemusí. Tvoje uzly se ale v přímém dosahu slyší dál. Repeater, který si doneseš, ti dosah prodlouží.
description: 'Používej MeshCore ve skupině tam, kam žádný repeater nedosáhne: piš si v přímém dosahu, přines si vlastní repeater, nebo použij Repeat Mode na 869.495 MHz. Ověřeno s firmwarem 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Tato stránka vychází z firmwaru MeshCore 1.19.0.

## V přímém dosahu {#direct}

Companiony jsou uzly, ze kterých píšeš zprávy. V přímém dosahu se slyší
i bez repeateru. Nic navíc nepotřebuješ.

- Nastav všem stejnou předvolbu.
- Pro přímé zprávy musí mít oba toho druhého v kontaktech. Pošli advert.
  V dosahu stačí advert s nulovým počtem skoků.
- Pro celou skupinu použij soukromý kanál se sdíleným klíčem, nebo
  hashtagový kanál.

Zdi, kopce a lidská těla dosah zkracují.

## Přines si repeater {#repeater}

Repeater je uzel, který předává zprávy dál. Vlastní repeater je nejlepší
způsob, jak dosáhnout dál. Ve [flasheru](/firmware/flasher/) nahraj do desky
firmware repeateru. Pak mu nastav svou předvolbu, jméno a nové heslo správce.
Postup najdeš v [průvodci repeaterem](/repeater-guide/#config).

Umísti ho co nejvýš: na tyč stanu, na stožár nebo na kopec. Napájet ho můžeš
z powerbanky nebo z baterie.

Tvoje vlastní uzly si nechají běžné nastavení. Jakmile je poblíž některý
z repeaterů sítě, jsi zase v meshi.

- **Region.** Nový repeater předává zprávy bez regionu. Posílá aplikace
  někoho ze skupiny zprávy s regionem, jako výchozí region nebo u kanálu?
  Přidej ten region do repeateru, nebo ho v aplikaci smaž.
- **Vysílací čas.** Zadej `set dutycycle 10`. Repeater začíná na 50 % a
  evropský limit v tomto pásmu je 10 %.

Když se repeater přesouvá, rozbije trasy, které se tvoje uzly naučily.
V aplikaci resetuj cestu ke kontaktu, nebo použij kanál.

[Room server](/guides/room-server/) uchovává posledních 32 příspěvků pro
lidi, kteří byli mimo dosah. Ve výchozím nastavení zprávy nepředává.

## Repeat Mode {#repeat-mode}

Když zapneš Repeat Mode, předává zprávy dál i companion. Je k dispozici od
firmwaru 1.13 a funguje jen na 3 frekvencích: 433.000, 869.495 a
918.000 MHz. V Evropě se hodí jen 869.495 MHz. Frekvence 433.000 leží těsně
pod pásmem bez licence. Pro 918 platí ve velké části Evropy velmi přísný
limit.

Kvůli jeho omezením ho používej jen jako poslední možnost:

- **Opustíš mesh.** Žádná evropská předvolba nepoužívá 869.495 MHz. Všichni
  ve skupině si nastaví stejné 4 rádiové hodnoty a potom zase ty původní.
- **Použij šířku pásma 62.5 nebo 125 kHz.** Se 250 kHz přesáhneš okraj
  pásma, které sahá od 869.4 do 869.65 MHz.
- **Aspoň jeden uzel má zapnutý Repeat Mode.**
- **Udržuj skupinu malou.** Firmware neomezuje, jak daleko se zpráva předává.
- **Posílej málo.** Zákonný limit je 10 % času. Companion tě ale nezastaví
  dřív než na 50 %.

## Vyzkoušej to doma {#test}

Všechno si nastav ještě před odjezdem. Rozejdi se s ostatními a zjisti, kde
zprávy přestanou docházet. Nabij všechny uzly a přibal si náhradní baterii.

## Nouzové situace {#emergencies}

Nespoléhej na MeshCore, když potřebuješ přivolat pomoc. Nikdo nemusí být
v dosahu a nikdo nemusí poslouchat. Do hor si vezmi osobní nouzový maják
(PLB). Na moře si vezmi PLB a VKV radiostanici.
