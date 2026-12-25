---
title: Nem érkeznek meg az üzenetek
lead: Elküldesz egy üzenetet, de a másik fél sosem kapja meg. Derítsd ki, hogy közvetlen üzenetről vagy csatornáról van-e szó, aztán nézd át az ahhoz tartozó okokat.
description: Nem érkeznek meg a MeshCore-üzeneteid? Ellenőrizd a kapcsolatokat mindkét oldalon, az átjátszók régióit, a csatorna nevét és kulcsát, valamint a csomópontod hatótávolságát. A firmware 1.19.0 alapján ellenőrizve.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '8c894a90'
  seeded: '2026-12-25'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '31284f58', '48dd029a']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', 'a94f9826', 'da9cd91a', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', '3bafa587', '13ac74c7', '203ae516', '9f6efd17']
---

Ez az oldal a MeshCore firmware 1.19.0 verzióját követi. Először nézd meg,
hogy a csomópontod egyáltalán lát-e más csomópontokat. Ha nem, kezdd a
[nincsenek csomópontok vagy kapcsolatok](/support/no-nodes/) oldallal.

## Nem érkezik meg egy közvetlen üzenet {#direct}

**Mindkettőtöknek kapcsolatként kell szerepelnie a másiknál.** A csomópont
eldobja az ismeretlen feladó üzenetét, és erről nem értesíti a feladót. Küldj
egy flood advertet, és kérd meg a másikat, hogy ő is küldjön egyet. Ezután
mindkettőtök megjelenik a másik listájában.

**A régi kapcsolatok működnek, az újak sosem.** Az első üzenet flooddal
terjed. Ha régiót visz magával, az átjátszó csak akkor küldi tovább, ha
ismeri azt a régiót. A régió nélküli üzenetet továbbküldi, kivéve ha az
átjátszó blokkolja ezeket. A későbbi üzenetek egy megtanult útvonalat
követnek, ezeket régióellenőrzés nem állítja meg. Kérdezd meg a
[helyi csoportodat](/community/), milyen régiókat ismernek a környékbeli
átjátszók, és nézd meg [a területedre vonatkozó beállításokat](/guides/settings/#traffic).

**Az üzenet megérkezik, a visszaigazolás nem.** A másik fél elolvasta az
üzenetedet, az appod mégis vár. A visszaút lehet gyengébb, mint az odaút. Első
üzenetnél a címzett appja a saját régiójában küldi floodként a
visszaigazolást. Ha a régióitok eltérnek, és egyik átjátszó sem ismeri
mindkettőt, a visszaigazolás sosem ér el hozzád. Egyezz meg egy régióban a
kapcsolatoddal, vagy kérdezd meg a [helyi csoportodat](/community/), melyiket
használjátok.

**Korábban működött, aztán leállt.** Egy ismert kapcsolatnak küldött üzenet a
megtanult útvonalat követi. Ha az útvonal egyik átjátszója eltűnik, az üzenet
elvész útközben. Állítsd vissza az appban az adott kapcsolat útvonalát. Így a
következő üzenet flooddal terjed, és új útvonalat talál.

## Nem érkezik meg egy csatornaüzenet {#channel}

**Ellenőrizd, hogy a csatorna mindkét csomóponton ugyanaz.** A csatorna egy név és egy kulcs. Egy hashtag csatornánál, mint a `#nl`, a kulcs a névből származik, így ugyanaz a név ugyanazt a csatornát adja. Ellenőrizd az írásmódot, a `#` jellel együtt. Privát csatornánál mindkét félnek ugyanarra a kulcsra van szüksége. A [Csatornák keresése](/guides/channels/) oldal megmutatja az országodban hallott csatornákat a kulcsaikkal együtt.

**Ellenőrizd a csatorna régióját.** A csatornaüzenet mindig floodként megy. Ha régiót hordoz, az az átjátszó, amelynek nincs meg ez a régiója, nem adja tovább, ugyanúgy, mint fent az első közvetlen üzenetnél. Régió nélkül átjut, hacsak az átjátszó nem blokkolja az ilyen üzeneteket.

## Az üzeneted nem jut ki {#reach}

Olvasod, amit mások írnak, de senki sem válaszol neked. Az előbeállításod
tehát jó: rossz előbeállítással semmit sem hallanál.

**Nézd meg, hallott-e téged átjátszó.** Az app meg tudja számolni, hányszor
hallotta a csomópontod, hogy egy átjátszó továbbküldte az üzenetedet. Ha igen,
egy közeli átjátszónál megvan az üzeneted. Ez viszont semmit sem mond a
címzettről. A közvetlen üzenetre a címzett visszaigazolást küld, a
csatornaüzenetre soha.

**Az átjátszó eléri a csomópontodat, te viszont nem éred el őt.** Egy magasan
álló, jó antennás átjátszó eléri a kis csomópontot. A kis csomópont jele
viszont túl gyenge ahhoz, hogy ott kihallatsszon a zajból. A
kapcsolatlistádban szereplő átjátszó nem mindig van hatótávon belül: az átjátszók
alapértelmezés szerint legfeljebb 8 ugrásig továbbítják az advertet. A
[térképeken](/map/) látod, hol vannak átjátszók. Vidd ki a csomópontot a
szabadba vagy egy magas ablakhoz, és ellenőrizd, hogy fel van-e csavarva az
antenna. Építők arról számolnak be, hogy egyes 868 MHz-esként árult antennák
valójában 915 MHz-re készültek. Erről az [antennás útmutatóban](/guides/antenna/)
olvashatsz. [Kövesd végig az útvonalat](/support/reach-repeater/#ping), hogy
lásd, melyik ugrás gyenge.

**Ellenőrizd, hogy az üzeneteid hordoznak-e régiót.** Egy új companionon nincs beállítva régió. Sok területen az átjátszók eldobják a régió nélküli üzenetet, azonnal vagy néhány ugrás után. A csomópontod nem szűri régió szerint, amit fogad, ezért továbbra is olvasod a többieket. Kérdezd meg a [helyi csoportodat](/community/), melyik régiót állítsd be.

**Ellenőrizd az útvonalhash méretét.** Az 1.13 vagy régebbi firmware-t futtató átjátszók eldobják azokat az üzeneteket, amelyeknek az útvonalhashe 2 vagy 3 bájt. Állítsd vissza 1 bájtra az alkalmazás kísérleti beállításaiban, és küldd el újra.

**Az app 10 dBm-et mutat egy Heltec V4-en.** Ez így helyes, ne emeld meg: a
panelen lévő erősítő ebből kb. 22 dBm-et csinál.

**Még mindig elakadtál?** Kérdezd meg a [helyi csoportodat](/community/), vagy
nézd meg a többi [problémát](/support/).
