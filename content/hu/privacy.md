---
title: Adatvédelem
lead: Az oldal nem használ analitikát vagy követőkódot, és fiókok sincsenek. Egyetlen sütit állít be, és azt is csak akkor, ha témát választasz.
description: Mit tárol rólad a meshcore-info.eu, mit kérdez le más szerverektől, és mit lát a tárhelyszolgáltatónk, amikor meglátogatod az oldalt.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e9508233'
  seeded: '2026-12-25'
  fields: {title: '54a57c31', lead: '167044e4', description: '43c66faf'}
  sections: ['e3b0c442', '84b04987', 'bbeb0ecd', '56802ec6', '98256f33', 'be4643ed', 'fce0b0e5', 'ccb2e4b3']
  blocks: ['e3b0c442', '91a1b25a', '59663c2c', '7bc756ee', '06869261', '0f2a12b5', '02547ce1', 'cc58079c', '118f5506', '363d1082', 'fd1a0c4d', '9ec51846', '6a41f393', 'aee4e1b7', 'a8f45d40', '02f1fe2f', '875afc9c', '61e3b1e8', '4641422b', 'a2ffe488', '6f70988f']
---

## Mit nem csinál ez az oldal {#not}

- Nem futtat analitikai, statisztikai vagy nyomkövető szkripteket, sem a sajátunkat, sem másét.
- A betűtípusait, stílusait és szkriptjeit csak erről az oldalról tölti be. Nincsenek
  más oldalakról beágyazott videók, nincsenek közösségimédia-gombok és nincsenek hirdetések.
- Nincsenek fiókok és hozzászólások. A kulcsgenerátor, a soros konzol és
  a Helyi csoportok oldal irányítószám-keresője a böngésződben fut: amit
  ott beírsz, az az eszközödön marad.
- A Találkozók oldal űrlapja semmit nem küld nekünk. Megnyit egy GitHub issue-t
  a válaszaiddal kitöltve, és a GitHub csak akkor kapja meg őket, amikor beküldöd az issue-t.

## Mi marad a böngésződben {#browser}

Ha a témamenüben a rendszer követését, a sötétet vagy a világosat választod,
a böngésződ ezt egy `dmc-mode` nevű sütiben tárolja 1 évig. A süti a
meshcore-info.eu oldalra és az aldomainjeire érvényes. Így minden oldal úgy nyílik meg,
ahogy választottad. A süti csak ezt az egy szót tartalmazza. Ha sosem választasz,
az oldal nem állít be sütit. A törléséhez töröld a böngésződben az oldal adatait.

A kezdőlap azt is megjegyzi, csak erre a lapra, hogy már láttad a nyitófilmjét. Így ha
ugyanabban a lapban másodszor is megnyitod, egyből a tartalomhoz jutsz. Ez a feljegyzés
eltűnik, amikor bezárod a lapot.

Az ellenőrzőlistás oldalakon, például az
[átjátszó-ellenőrzőlistán](/guides/repeater-checklist/), a böngésződ megjegyzi,
mely pontokat pipáltad ki. Így amikor visszatérsz, még mindig ki vannak pipálva.
A pipák az eszközödön maradnak, amíg ki nem veszed őket.

A nyitóoldal kiolvassa a böngésződben beállított kedvelt nyelveket. Ezután az
oldal megfelelő nyelvi változatát nyitja meg. Ez az ellenőrzés a böngésződben
fut, és semmit nem küld el. Ha a nyitóoldal már kiválasztott egy nyelvet, vagy te választasz
egyet a nyelvválasztó menüben, a böngésződ ezt a nyelvet az eszközödön tárolja. A
nyitóoldal legközelebb ezen a nyelven nyílik meg, a nyelvről szóló megjegyzés
nélkül. A törléséhez töröld a böngésződben az oldal adatait.

## Mit kérdez az oldal más szerverektől {#requests}

A kezdőlap és a A hálózat oldal élő számokat mutat a [meshcore-analyzer.eu](https://meshcore-analyzer.eu) oldalról, amelyet ugyanaz az önkéntes csoport üzemeltet. Néhány más oldal, például a Első lépések, a cím alatt egy sort mutat ezekből a számokból. A Csatornák keresése oldal ettől a szervertől kéri le a kiválasztott ország csatornáit. Minden kérés tartalmazza az IP-címedet, a böngésződ nevét és verzióját (a user agentet), a Csatornák keresése oldalon pedig a kiválasztott országot is. Az ilyen számok nélküli oldal nem lép kapcsolatba más szerverrel.

## Amit a tárhelyszolgáltatónk lát {#host}

Minden oldalt a Cloudflare, egy tárhelyszolgáltató cég küld el neked. Az oldal
elküldéséhez a Cloudflare szerverei dolgozzák fel a kérésedet. Ez a kérés
tartalmazza az IP-címedet, az oldal címét és a böngésződ user agentjét, mint
bármely webszervernél. A Cloudflare
[adatvédelmi irányelvei](https://www.cloudflare.com/privacypolicy/) leírják, hogyan
kezeli ezeket az adatokat. A Cloudflare arra is megkéri a böngésződet, hogy
jelezze neki, ha a kapcsolat sikertelen. Így észreveszi a kieséseket.

Néhány oldal regionális nyelven is elérhető. Ezeken az oldalakon
a webhely megkérdezi a tárhelyszolgáltatónkat, melyik országból és régióból érkezik a kérésed,
hogy fel tudja ajánlani ezt a nyelvet. A szolgáltató ezt az IP-címedből állapítja meg.
Semmit nem tárolunk és nem naplózunk. Ha már választottál nyelvet, a webhely többé
nem kérdez.

A firmware-telepítő ezen az oldalon keresztül tölti le a panelodhoz való firmware-fájlt
a MeshCore GitHubon közzétett kiadásai közül. A GitHub a szerverünket látja, téged nem.

Az oldalt üzemeltető önkéntesek nem kapcsolják be a Cloudflare webanalitikáját.
Az egyes látogatók naplóihoz sincs hozzáférésük.

## Honnan származnak az adatok {#data}

A [helyi csoportok](/community/) oldalán lévő kereső a helyeket a [GeoNames](https://www.geonames.org/) szabad hely- és irányítószám-listáinak egy másolatában keresi, amelyek licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). A másolat ezen az oldalon van. A keresésed soha nem hagyja el az eszközödet, és semmilyen kérés nem megy a GeoNames felé.

## Hivatkozások más oldalakra {#links}

Az oldal hivatkozásai helyi csoportokhoz, térképekhez, projektekhez, gyártókhoz és
a GitHubra vezetnek. Ha megnyitsz egyet, az adott oldal saját adatvédelmi
irányelvei érvényesek. A „Szerkeszd ezt az oldalt a GitHubon” hivatkozások a
GitHubra visznek.

## Kérdések {#questions}

Nyiss egy issue-t a [GitHubon](https://github.com/meshcore-europe/meshcore-info.eu/issues), ha
ezen az oldalon valami nem világos, vagy már nem igaz.
