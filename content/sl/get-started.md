---
title: Prvi koraki
lead: Od novega radia do prvega sporočila v mreži. Potrebuješ majhen radio LoRa, računalnik, s katerim nanj namestiš MeshCore, ter telefon ali prenosnik za aplikacijo.
description: Namesti MeshCore na svoj radio iz brskalnika, seznani aplikacijo, nastavi radijsko prednastavitev in regijo, ki ju uporablja tvoje območje, ter pošlji prvo sporočilo.
eyebrow: 6 korakov · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Ti koraki so napisani za vdelano programsko opremo MeshCore 1.19.0. V tvoji različici aplikacije se meniji lahko imenujejo malo drugače.

Te besede se ponavljajo v vsakem koraku:

- **Plošča** je majhna naprava LoRa, ki jo kupiš. LoRa je radijska tehnika, ki pošilja kratka sporočila na veliko razdaljo in porabi malo energije.
- **Vdelana programska oprema** je programska oprema, ki teče na plošči. Ko jo namestiš tja, se to imenuje **nalaganje** (flash).
- **Vozlišče** je plošča z MeshCore. Vozlišče, s katerega pošiljaš svoja sporočila, se imenuje **companion**.
- **Repetitor** je vozlišče, ki posreduje sporočila drugih.

## 1. Izberi ploščo {#device}

Na [strani z napravami](/devices/) pri vsaki plošči piše, za kaj je primerna. Izberi tako, pri kateri je naveden companion. S telefonom ali prenosnikom jo seznaniš prek povezave Bluetooth ali USB. Obstajajo tudi plošče s svojim zaslonom in tipkovnico, zanje pa telefona ne potrebuješ.

Vzemi različico za 868 MHz. Z anteno iz škatle lahko brez skrbi začneš.

Imaš na plošči zdaj Meshtastic? Potem ga zamenjaj z MeshCore. Po tem se z vozlišči Meshtastic ne moreš več pogovarjati.

{{< callout type="warning" >}}
Vedno najprej priklopi anteno in šele nato vklopi ploščo. Ko radio LoRa oddaja brez antene, se čip lahko pokvari.
{{< /callout >}}

## 2. Namesti MeshCore nanjo {#flash}

1. Ploščo poveži z računalnikom s kablom USB. Če računalnik plošče ne vidi, poskusi z drugim kablom. Nekateri kabli lahko samo polnijo.
2. Odpri [orodje za nalaganje](/firmware/flasher/) v brskalniku Chrome, Edge ali Opera.
3. Izberi svojo ploščo in nato vlogo **Spremljevalna naprava, Bluetooth**. Če jo nameravaš uporabljati samo s kablom, izberi **Spremljevalna naprava, USB**.
4. Pri novi plošči izberi **Nova namestitev** in pritisni **Poveži in naloži**. Pri nekaterih ploščah datoteko na ploščo kopiraš ti. Orodje za nalaganje ti takrat pokaže, kako.

Če pozneje želiš novejšo različico, izberi **Posodobitev**. Tako obdržiš stike in tudi ključ, po katerem drugi prepoznajo tvoje vozlišče. Z novo namestitvijo izgubiš oboje.

Če ne gre, poglej [spletno orodje za nalaganje ne deluje](/support/flasher/).

## 3. Namesti aplikacijo {#app}

Uradna aplikacija MeshCore je na voljo za Android, iOS, Windows, macOS in Linux. Na strani [Aplikacije MeshCore](/apps/) so vse različice in njihove cene. Na računalniku ti ni treba nameščati ničesar: odpri [app.meshcore.nz](https://app.meshcore.nz) v brskalniku Chrome ali Edge in priklopi vozlišče s kablom USB.

Všeč nam je tudi [KiekR](https://kiekr.app/). S to aplikacijo pošiljaš sporočila in na zemljevidu vidiš, kje imaš pokritost. KiekR je še v različici beta in samo za telefon. Naslednji koraki govorijo o uradni aplikaciji.

## 4. Poveži svoje vozlišče {#pair}

Vklopi vozlišče, odpri aplikacijo in se poveži prek Bluetootha. Če aplikacija zahteva PIN, ga najdeš na zaslonu vozlišča. Če vozlišče nima zaslona, je PIN `123456`.

Nato vozlišču daj ime. Vsi v omrežju vidijo to ime, zato raje ne uporabi polnega imena ali naslova.

## 5. Nastavi svojo prednastavitev in regijo {#preset}

Tvoj radio mora imeti enake vrednosti kot vozlišča okoli tebe, sicer ne slišiš ničesar. Temu so namenjene **prednastavitve**: 1 izbira pravilno nastavi vse vrednosti. V radijskih nastavitvah aplikacije izberi prednastavitev, ki se uporablja v tvoji bližini.

{{< presets >}}

Če tvoje države ni na seznamu, izberi **EU/UK (Narrow)**. Če tvoje prednastavitve v aplikaciji ni, lahko vrednosti vneseš tudi ročno.

Na nekaterih območjih potrebuješ tudi **regijo**. To je kratka koda za območje, kamor mora priti tvoje sporočilo, na primer `nl` za Nizozemsko. Nov companion je še nima. Takrat lahko bereš, kaj pišejo drugi, repetitorji, ki gledajo regijo, pa tvojih sporočil ne posredujejo.

1. Poišči svoje območje v [priporočenih nastavitvah](/guides/settings/) ali vprašaj svojo [lokalno skupino](/community/), katero kodo potrebuješ.
2. Vnesi to kodo v aplikacijo kot privzeto regijo. Polje je v eksperimentalnih nastavitvah.

Če se v tvoji bližini regije ne uporabljajo, pusti polje prazno.

## 6. Pozdravi {#hello}

1. **Povej, da si tu.** V aplikaciji pritisni gumb za najavo in izberi *flood*. *Najava* (advert) je kratko sporočilo z imenom tvojega vozlišča. Repetitorji jo posredujejo naprej, da te lahko dodajo tudi ljudje, ki so dlje stran.
2. **Napiši kaj v kanal Public.** Ta kanal je že v tvoji aplikaciji. Zanj ne potrebuješ stikov in vsak, ki prejme tvoje sporočilo, ga lahko prebere.
3. **Daj seznamu stikov malo časa.** Nekoga vidiš šele, ko prejmeš najavo z njegovega vozlišča. Repetitorji jo privzeto pošljejo vsakih 47 ur, zato je prvi dan seznam lahko še prazen.
4. **Dodaj nekoga ročno.** Gre tudi brez najave: z aplikacijo skeniraj kodo QR vozlišča. Na [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) jo najdeš na strani vsakega vozlišča, ki se je tam slišalo.
5. **Pošlji zasebno sporočilo.** Odpri stik in vtipkaj sporočilo. Tudi druga oseba te mora imeti med stiki.
6. **Dodaj kanal.** Tapni 3 pike zgoraj desno, izberi *Add Channel* in nato *Join a Hashtag Channel* ter vnesi ime. Za preizkus uporabi `#test`. Tvoja [lokalna skupina](/community/) ve, kateri kanali so v tvoji bližini, na primer `#nl`.

Želiš druge spoznati tudi v živo? Poglej, ali je v tvoji bližini kakšno [srečanje](/meetings/).

## Ko kaj ne deluje {#troubleshooting}

- **Aplikacija ne najde tvojega vozlišča ali seznanjanje ne uspe.** Morda je na plošči različica za USB. Beri naprej na strani [Bluetooth in seznanjanje](/support/bluetooth/).
- **Seznam stikov je prazen tudi po 2 dneh.** Beri naprej na strani [ni vozlišč ali stikov](/support/no-nodes/).
- **Bereš druge, a nihče ne odgovori.** Najprej preveri, ali je tvoja regija prava. Beri naprej na strani [sporočila ne prispejo](/support/messages/#reach).
- **Kaj drugega.** V razdelku [Pomoč](/support/) je stran za vsako težavo, tvoja [lokalna skupina](/community/) pa pozna omrežje okoli tebe.
