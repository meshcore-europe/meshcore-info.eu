---
title: Prvi koraci
lead: Od novog radija do prve poruke na mesh mreži. Potrebni su ti mali LoRa radio, računar kojim na njega instaliraš MeshCore i telefon ili laptop za aplikaciju.
description: Instaliraj MeshCore na svoj radio iz pregledača, upari aplikaciju, podesi radio preset i region koje koristi tvoj kraj i pošalji prvu poruku.
eyebrow: 6 koraka · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Ovi koraci prate MeshCore firmver 1.19.0. Nazivi menija u aplikaciji mogu malo da se razlikuju od verzije do verzije.

Ove reči se vraćaju u svakom koraku:

- **Pločica** je mali LoRa radio koji kupiš. LoRa prenosi kratke poruke daleko uz malo energije.
- **Firmver** je softver na pločici. **Flešovati** znači instalirati ga na nju.
- **Čvor** je pločica na kojoj radi MeshCore. Tvoj postaje **companion**: čvor sa kog pišeš.
- **Repetitor** je čvor koji prosleđuje poruke drugih.

## 1. Izaberi pločicu {#device}

Na [stranici o uređajima](/devices/) izaberi pločicu uz koju piše companion. Upariš je sa telefonom ili laptopom preko veze Bluetooth ili USB. Neke pločice imaju sopstveni ekran i tastaturu i rade bez telefona.

Uzmi verziju za 868 MHz. Antena iz kutije je dovoljna.

Na tvojoj pločici sada radi Meshtastic? MeshCore ga zamenjuje, a ta 2 ne mogu da razgovaraju jedan sa drugim.

{{< callout type="warning" >}}
Priključi antenu pre nego što uključiš radio. LoRa radio koji
emituje bez antene može da ošteti sopstveni čip.
{{< /callout >}}

## 2. Instaliraj MeshCore na nju {#flash}

1. Poveži pločicu sa računarom USB kablom za podatke. Neki kablovi samo pune i tada računar ne vidi pločicu.
2. Otvori [flešer](/firmware/flasher/) u pregledaču Chrome, Edge ili Opera.
3. Izaberi svoju pločicu i **Companion, Bluetooth** kao ulogu. Izaberi **Companion, USB** ako ćeš je koristiti samo sa kablom.
4. Za novu pločicu izaberi **Nova instalacija** i pritisni **Poveži i flešuj**. Kod nekih pločica umesto toga kopiraš datoteku na pločicu; flešer pokazuje kako.

Izaberi **Ažuriranje** kada kasnije instaliraš noviju verziju. Zadržava tvoje kontakte i tvoj ključ, po kom drugi prepoznaju tvoj čvor. Nova instalacija briše oba.

Stane na pola? Pogledaj [veb flešer ne radi](/support/flasher/).

## 3. Instaliraj aplikaciju {#app}

Zvanična aplikacija MeshCore radi na sistemima Android, iOS, Windows, macOS i Linux. [MeshCore aplikacije](/apps/) ima linkove ka svakoj verziji i kaže koliko košta. Na računaru možeš da koristiš i [app.meshcore.nz](https://app.meshcore.nz) u pregledaču Chrome ili Edge, sa USB kablom.

Sviđa nam se i [KiekR](https://kiekr.app/), aplikacija za poruke za telefon koja uz to mapira pokrivenost. U beta je fazi. Sledeći koraci prate zvaničnu aplikaciju.

## 4. Upari svoj čvor {#pair}

Uključi čvor, otvori aplikaciju i poveži se s njim preko Bluetooth-a. Kada
aplikacija zatraži PIN:

- čvor **sa** ekranom prikazuje PIN, pa ukucaj taj broj;
- čvor **bez** ekrana koristi `123456`.

Zatim daj ime svom čvoru. Vide ga svi na mreži, pa izostavi puno ime i adresu, osim ako želiš da ih podeliš.

## 5. Podesi preset i region svog kraja {#preset}

**Preset je obavezan.** Podešava frekvenciju i još 3 radio vrednosti. Sa vrednostima drugačijim od čvorova oko tebe ne čuješ ništa. U radio podešavanjima aplikacije izaberi preset koji koristi tvoj kraj:

{{< presets >}}

Tvoje zemlje nema na spisku? Tada koristi **EU/UK (Narrow)**. Tvog preseta nema u aplikaciji? Ručno unesi njegove vrednosti.

**Podesi region ako ga tvoj kraj koristi.** Region je kratka oznaka područja kom je poruka namenjena, na primer `nl` za Holandiju. Novi companion nema nijedan, a u nekim krajevima repetitori odbacuju poruku bez regiona. Tada čitaš druge, ali tvoje poruke ne prolaze.

1. Potraži svoj kraj u [preporučenim podešavanjima](/guides/settings/) ili pitaj svoju [lokalnu grupu](/community/) koju oznaku da koristiš.
2. Unesi je kao podrazumevani region, u eksperimentalnim podešavanjima aplikacije.

Tvoj kraj ne koristi regione? Ostavi polje prazno.

## 6. Javi se {#hello}

1. **Predstavi se.** Pritisni dugme za advert u aplikaciji i izaberi *flood*. *Advert* je kratka poruka sa imenom tvog čvora. Repetitori prosleđuju flood advert da bi mogli da te dodaju i ljudi koji su dalje.
2. **Piši na kanalu Public.** Taj kanal je već u aplikaciji i za njega ti ne trebaju kontakti. Svako ko primi tvoju poruku može da je pročita.
3. **Daj vremena listi kontakata.** Neko se tamo pojavi kada njegov advert stigne do tebe. Repetitori podrazumevano šalju flood advert na svakih 47 sati, pa je prazna lista prvog dana normalna.
4. **Dodaj nekoga ručno.** Ne moraš da čekaš advert: aplikacijom skeniraj QR kod njegovog čvora. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) ga prikazuje na stranici svakog čvora koji je čuo.
5. **Pošalji privatnu poruku.** Otvori kontakt i piši. I druga osoba mora da ima tebe među kontaktima.
6. **Dodaj kanal.** Dodirni 3 tačkice gore desno u aplikaciji, izaberi *Add Channel* pa *Join a Hashtag Channel* i ukucaj naziv. Za isprobavanje koristi `#test`. Tvoja [lokalna grupa](/community/) zna koji su kanali aktivni u tvojoj blizini, na primer `#nl`.

Želiš da upoznaš ostale uživo? Pogledaj [susrete](/meetings/) u svojoj blizini.

## Kada nešto ne radi {#troubleshooting}

- **Aplikacija ne nalazi tvoj čvor ili uparivanje ne uspeva.** Na pločici je možda USB verzija. Pogledaj [Bluetooth i uparivanje](/support/bluetooth/).
- **Lista kontakata je prazna i posle 2 dana.** Pogledaj [nema čvorova ni kontakata](/support/no-nodes/).
- **Čitaš druge, a niko ne odgovara.** Prvo proveri svoj region. Pogledaj [poruke ne stižu](/support/messages/#reach).
- **Nešto drugo.** [Pomoć](/support/) ima stranicu za svaki problem, a tvoja [lokalna grupa](/community/) poznaje mrežu oko tebe.
