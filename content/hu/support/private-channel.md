---
title: Privát csatorna létrehozása
lead: A privát csatorna csoportos csevegés az általad választott emberekkel. Az appban hozod létre, megosztod velük a kulcsát, és csak ők tudják olvasni.
description: 'Privát MeshCore csatorna létrehozása: hozd létre az appban, oszd meg a kulcsot QR-kódként, add hozzá azt, amit valaki megosztott veled, és nézd meg, mit látnak belőle mások. A firmware 1.19.0 alapján ellenőrizve.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Ez az oldal a MeshCore firmware 1.19.0 verzióját követi. A menük neve
appverziónként kicsit eltérhet.

A csatorna egy névből és egy kulcsból áll. A Public és a hashtages csatornák
(például `#utrecht`) kulcsát bárki ismerheti. A privát csatorna véletlenszerű
kulcsot kap, és csak azok olvashatják, akiknek odaadod.

## A csatorna létrehozása {#make}

1. Nyisd meg az appban a csatornákat, és koppints a hozzáadás gombra.
2. Válaszd a privát csatorna létrehozását, és adj neki nevet.
3. Az app véletlenszerű kulcsot készít hozzá. Rögtön küldhetsz is benne üzenetet.

A név csak egy címke a saját csomópontodon. A kulcs dönti el, ki olvassa a
csatornát, ezért két azonos nevű privát csatorna is két külön csatorna.

## A kulcs megosztása {#share}

Nyisd meg a csatornát, és oszd meg. Az app egy QR-kódot mutat a névvel és a
kulccsal.

- **Mutasd meg a QR-kódot** azoknak, akiket be akarsz venni, például egy
  [találkozón](/meetings/).
- **Küldd el a kulcsot** csak megbízható csevegésben, vagy privát üzenetként a
  mesh hálózaton. Soha ne tedd közzé csatornában, csoportos csevegésben vagy
  fórumon.

Aki ismeri a kulcsot, olvashatja a csatornát, írhat bele, és tovább is adhatja
a kulcsot. Nem tudod visszavonni. Ha valakit ki akarsz zárni, hozz létre új
csatornát, és csak a többiekkel oszd meg a kulcsát.

## Valaki által megosztott csatorna hozzáadása {#add}

1. Nyisd meg az appban a csatornákat, és koppints a hozzáadás gombra.
2. Olvasd be a QR-kódot, vagy válaszd a privát csatornához csatlakozást, és
   írd be a nevet és a kulcsot.
3. A csatorna üzenetei mostantól megjelennek nálad. A korábban küldötteket nem
   kapod meg.

Egy csomópontnak rögzített számú csatornahelye van, a legtöbb panelen 8 és 40
között. Ha betelnek, törölj egy csatornát, amelyet már nem használsz.

## Ki olvashatja {#who}

Csak a kulccsal rendelkező csomópontok tudják elolvasni az üzenetet. Az
átjátszók elolvasás nélkül továbbítják, ahogy egy
[privát üzenetet](/support/private-message/) is.

Amit mások így is látnak, és amit a [megfigyelők](/network/) jelentenek a
térképeknek:

- hogy kiment egy csatornaüzenet, mikor, és mely átjátszókon keresztül;
- a kulcs 1 bájtos jelét, amely messze túl rövid ahhoz, hogy kiszámítsák
  belőle a kulcsot.

A csatorna nevét, a szöveget és a szerzőt nem látják.

A csatornán belül a név nem bizonyíték. A kulcs birtokában bárki bármilyen
néven írhat, ezért ha valamit csak egy ember mondhat, használj
[privát üzenetet](/support/private-message/).

A csatornaüzenet mindig floodként terjed, ezért az egész területen adásidőt
foglal. Írj rövid üzeneteket.

Következő: [átjátszó elérése](/support/reach-repeater/).
