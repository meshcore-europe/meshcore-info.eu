---
title: Prvi koraki
lead: Od novega radia do prvega sporočila v mreži. Potrebuješ majhen radio LoRa, računalnik, s katerim nanj namestiš MeshCore, ter telefon ali prenosnik za aplikacijo.
description: Namesti MeshCore na svoj radio iz brskalnika, seznani aplikacijo, nastavi radijsko prednastavitev in regijo, ki ju uporablja tvoje območje, ter pošlji prvo sporočilo.
eyebrow: 6 korakov · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Ti koraki veljajo za vdelano programsko opremo MeshCore 1.19.0. Imena menijev v aplikaciji se lahko med različicami nekoliko razlikujejo.

Te besede se ponavljajo v vsakem koraku:

- **Plošča** je majhen radio LoRa, ki ga kupiš. LoRa prenaša kratka sporočila daleč z malo energije.
- **Vdelana programska oprema** je programska oprema na plošči. **Nalaganje** (flash) pomeni, da jo tja namestiš.
- **Vozlišče** je plošča, na kateri teče MeshCore. Tvoje postane **companion**: vozlišče, s katerega pišeš.
- **Repetitor** je vozlišče, ki posreduje sporočila drugih.

## 1. Izberi ploščo {#device}

Na [strani z napravami](/devices/) izberi ploščo, pri kateri je naveden companion. S telefonom ali prenosnikom jo seznaniš prek povezave Bluetooth ali USB. Nekatere plošče imajo svoj zaslon in tipkovnico ter delujejo brez telefona.

Vzemi različico za 868 MHz. Antena iz škatle zadostuje.

Na tvoji plošči zdaj teče Meshtastic? MeshCore ga nadomesti, ta 2 pa se med seboj ne moreta pogovarjati.

{{< callout type="warning" >}}
Anteno priklopi, preden vklopiš radio. Radio LoRa, ki oddaja brez antene,
si lahko poškoduje čip.
{{< /callout >}}

## 2. Namesti MeshCore nanjo {#flash}

1. Ploščo poveži z računalnikom s podatkovnim kablom USB. Nekateri kabli samo polnijo in takrat računalnik plošče ne vidi.
2. Odpri [orodje za nalaganje](/firmware/flasher/) v brskalniku Chrome, Edge ali Opera.
3. Izberi svojo ploščo in vlogo **Spremljevalna naprava, Bluetooth**. Izberi **Spremljevalna naprava, USB**, če jo nameravaš uporabljati samo s kablom.
4. Za novo ploščo izberi **Nova namestitev** in pritisni **Poveži in naloži**. Pri nekaterih ploščah namesto tega kopiraš datoteko na ploščo; orodje za nalaganje pokaže, kako.

Izberi **Posodobitev**, ko pozneje nameščaš novejšo različico. Ohrani tvoje stike in tvoj ključ, po katerem drugi prepoznajo tvoje vozlišče. Nova namestitev izbriše oboje.

Se ustavi na pol poti? Poglej [spletno orodje za nalaganje ne deluje](/support/flasher/).

## 3. Namesti aplikacijo {#app}

Uradna aplikacija MeshCore deluje v sistemih Android, iOS, Windows, macOS in Linux. [Aplikacije MeshCore](/apps/) ima povezave do vsake različice in pove, koliko stane. Na računalniku lahko uporabiš tudi [app.meshcore.nz](https://app.meshcore.nz) v brskalniku Chrome ali Edge, s kablom USB.

Všeč nam je tudi [KiekR](https://kiekr.app/), aplikacija za sporočanje za telefon, ki poleg tega kartira pokritost. Je v različici beta. Naslednji koraki sledijo uradni aplikaciji.

## 4. Poveži svoje vozlišče {#pair}

Vklopi vozlišče, odpri aplikacijo in se z njim poveži prek Bluetootha. Ko aplikacija
zahteva PIN:

- vozlišče **z** zaslonom prikaže PIN, ti pa ga vtipkaj;
- vozlišče **brez** zaslona uporablja `123456`.

Nato poimenuj svoje vozlišče. Ime vidijo vsi v mreži, zato izpusti polno ime in naslov, razen če ju želiš deliti.

## 5. Nastavi prednastavitev in regijo svojega območja {#preset}

**Prednastavitev je obvezna.** Nastavi frekvenco in še 3 radijske vrednosti. Z drugačnimi vrednostmi, kot jih imajo vozlišča okoli tebe, ne slišiš ničesar. V radijskih nastavitvah aplikacije izberi prednastavitev, ki jo uporablja tvoje območje:

{{< presets >}}

Tvoje države ni na seznamu? Potem uporabi **EU/UK (Narrow)**. Tvoje prednastavitve ni v aplikaciji? Njene vrednosti vnesi ročno.

**Nastavi regijo, če jo tvoje območje uporablja.** Regija je kratka koda za območje, ki mu je sporočilo namenjeno, na primer `nl` za Nizozemsko. Nov companion je nima, na nekaterih območjih pa repetitorji sporočilo brez regije zavržejo. Takrat bereš druge, tvoja sporočila pa ne pridejo skozi.

1. Poišči svoje območje v [priporočenih nastavitvah](/guides/settings/) ali vprašaj svojo [lokalno skupino](/community/), katero kodo uporabiti.
2. Vnesi jo kot privzeto regijo v eksperimentalnih nastavitvah aplikacije.

Tvoje območje ne uporablja regij? Pusti polje prazno.

## 6. Pozdravi {#hello}

1. **Predstavi se.** V aplikaciji pritisni gumb za najavo in izberi *flood*. *Najava* (advert) je kratko sporočilo z imenom tvojega vozlišča. Repetitorji najavo flood posredujejo naprej, da te lahko dodajo tudi ljudje, ki so dlje stran.
2. **Piši v kanal Public.** Ta kanal je že v aplikaciji in zanj ne potrebuješ stikov. Vsak, ki prejme tvoje sporočilo, ga lahko prebere.
3. **Daj seznamu stikov čas.** Nekdo se na njem pojavi, ko njegova najava pride do tebe. Repetitorji privzeto pošljejo najavo flood vsakih 47 ur, zato je prazen seznam prvi dan običajen.
4. **Dodaj nekoga ročno.** Na najavo ti ni treba čakati: z aplikacijo skeniraj kodo QR njegovega vozlišča. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) jo pokaže na strani vsakega vozlišča, ki ga je slišal.
5. **Pošlji zasebno sporočilo.** Odpri stik in piši. Tudi druga oseba te mora imeti med stiki.
6. **Dodaj kanal.** Tapni 3 pike zgoraj desno v aplikaciji, izberi *Add Channel* in nato *Join a Hashtag Channel* ter vnesi ime. Za preizkušanje uporabi `#test`. Tvoja [lokalna skupina](/community/) ve, kateri kanali so dejavni v tvoji bližini, na primer `#nl`.

Želiš druge spoznati v živo? Poglej [srečanja](/meetings/) v svoji bližini.

## Ko kaj ne deluje {#troubleshooting}

- **Aplikacija ne najde tvojega vozlišča ali seznanjanje ne uspe.** Na plošči je morda različica za USB. Poglej [Bluetooth in seznanjanje](/support/bluetooth/).
- **Seznam stikov je prazen tudi po 2 dneh.** Poglej [ni vozlišč ali stikov](/support/no-nodes/).
- **Bereš druge, a nihče ne odgovori.** Najprej preveri svojo regijo. Poglej [sporočila ne prispejo](/support/messages/#reach).
- **Kaj drugega.** [Pomoč](/support/) ima stran za vsako težavo, tvoja [lokalna skupina](/community/) pa pozna omrežje okoli tebe.
