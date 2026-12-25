---
title: Prvi koraci
lead: Od novog radija do prve poruke na mesh mreži. Trebaju ti mali LoRa radio, računalo kojim na njega instaliraš MeshCore te mobitel ili prijenosnik za aplikaciju.
description: Instaliraj MeshCore na svoj radio iz preglednika, upari aplikaciju, postavi radijski preset i regiju koje koristi tvoje područje i pošalji prvu poruku.
eyebrow: 6 koraka · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'eed24d33'
  seeded: '2026-12-25'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '70322ca0', 'dd3db57f', 'e58586cd', '942aa569', 'ee057d85', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'cd92c142', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', 'f4d94ceb', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', 'a3b346f1', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '02606fa5', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Ovi koraci prate firmware MeshCore 1.19.0. Nazivi izbornika u aplikaciji mogu se malo razlikovati među verzijama.

Ove se riječi vraćaju u svakom koraku:

- **Pločica** je mali LoRa radio koji kupiš. LoRa prenosi kratke poruke daleko uz malo energije.
- **Firmware** je softver na pločici. **Flashati** znači instalirati ga na nju.
- **Čvor** je pločica na kojoj radi MeshCore. Tvoj postaje **companion**: čvor s kojeg pišeš.
- **Repetitor** je čvor koji prosljeđuje poruke drugih.

## 1. Odaberi pločicu {#device}

Na [stranici uređaja](/devices/) odaberi pločicu uz koju piše companion. Upariš je s mobitelom ili prijenosnikom preko veze Bluetooth ili USB. Neke pločice imaju vlastiti zaslon i tipkovnicu i rade bez mobitela.

Uzmi verziju za 868 MHz. Antena iz kutije je dovoljna.

Na tvojoj pločici sada radi Meshtastic? MeshCore ga zamjenjuje, a ta 2 ne mogu razgovarati jedan s drugim.

{{< callout type="warning" >}}
Spoji antenu prije nego što uključiš radio. LoRa radio koji odašilje bez antene
može oštetiti vlastiti čip.
{{< /callout >}}

## 2. Instaliraj MeshCore na nju {#flash}

1. Spoji pločicu na računalo podatkovnim USB kabelom. Neki kabeli samo pune i tada računalo ne vidi pločicu.
2. Otvori [flasher](/firmware/flasher/) u pregledniku Chrome, Edge ili Opera.
3. Odaberi svoju pločicu i **Companion, Bluetooth** kao ulogu. Odaberi **Companion, USB** ako ćeš je koristiti samo s kabelom.
4. Za novu pločicu odaberi **Nova instalacija** i pritisni **Poveži i flashaj**. Kod nekih pločica umjesto toga kopiraš datoteku na pločicu; stranica pokazuje kako.

Odaberi **Ažuriranje** kad kasnije instaliraš noviju verziju. Zadržava tvoje kontakte i tvoj ključ, po kojem drugi prepoznaju tvoj čvor. Nova instalacija briše oboje.

Stane na pola? Pogledaj [web flasher ne radi](/support/flasher/).

## 3. Instaliraj aplikaciju {#app}

Službena aplikacija MeshCore radi na sustavima Android, iOS, Windows, macOS i Linux. [MeshCore aplikacije](/apps/) ima poveznice na svaku verziju i kaže koliko košta. Na računalu možeš koristiti i [app.meshcore.nz](https://app.meshcore.nz) u pregledniku Chrome ili Edge, s USB kabelom.

Sviđa nam se i [KiekR](https://kiekr.app/), aplikacija za poruke za mobitel koja također kartira pokrivenost. U beta je fazi. Koraci u nastavku prate službenu aplikaciju.

## 4. Upari svoj čvor {#pair}

Uključi čvor, otvori aplikaciju i poveži se s njim preko Bluetooth veze. Kad
aplikacija zatraži PIN:

- čvor **sa** zaslonom prikazuje PIN, pa upiši taj broj;
- čvor **bez** zaslona koristi `123456`.

Zatim daj ime svom čvoru. Vide ga svi na mreži, pa izostavi puno ime i adresu, osim ako ih želiš podijeliti.

## 5. Postavi preset i regiju svog područja {#preset}

**Preset je obavezan.** Postavlja frekvenciju i još 3 radijske vrijednosti. S vrijednostima drukčijima od čvorova oko tebe ne čuješ ništa. U radijskim postavkama aplikacije odaberi preset koji koristi tvoje područje:

{{< presets >}}

Tvoje zemlje nema u tablici? Tada koristi **EU/UK (Narrow)**. Tvog preseta nema u aplikaciji? Ručno upiši 4 vrijednosti iz tablice.

**Postavi regiju ako je tvoje područje koristi.** Regija je kratka oznaka područja kojem je poruka namijenjena, primjerice `nl` za Nizozemsku. Novi companion nema nijednu, a u nekim područjima repetitori odbacuju poruku bez regije. Tada čitaš druge, ali tvoje poruke ne prolaze.

1. Potraži svoje područje u [preporučenim postavkama](/guides/settings/) ili pitaj svoju [lokalnu grupu](/community/) koju oznaku koristiti.
2. Upiši je kao zadanu regiju, u eksperimentalnim postavkama aplikacije.

Tvoje područje ne koristi regije? Ostavi polje prazno.

## 6. Javi se {#hello}

1. **Predstavi se.** Pritisni gumb za advert u aplikaciji i odaberi *flood*. *Advert* je kratka poruka s imenom tvog čvora. Repetitori prosljeđuju flood advert kako bi te mogli dodati i ljudi koji su dalje.
2. **Piši na kanalu Public.** Taj je kanal već u aplikaciji i za njega ne trebaš kontakte. Svatko tko primi tvoju poruku može je pročitati.
3. **Daj vremena popisu kontakata.** Netko se ondje pojavi kad njegov advert stigne do tebe. Repetitori prema zadanim postavkama šalju flood advert svakih 47 sati, pa je prazan popis prvog dana normalan.
4. **Dodaj nekoga ručno.** Ne moraš čekati advert: aplikacijom skeniraj QR kod njegova čvora. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) prikazuje ga na stranici svakog čvora koji je čuo.
5. **Pošalji privatnu poruku.** Otvori kontakt i piši. I druga osoba mora imati tebe među kontaktima.
6. **Pridruži se lokalnom kanalu.** Tvoja [lokalna grupa](/community/) zna koji su kanali aktivni. Dodaj kanal upisivanjem njegova naziva, primjerice `#nl`.

Želiš upoznati ostale uživo? Pogledaj [susrete](/meetings/) u svojoj blizini.

## Kad nešto ne radi {#troubleshooting}

- **Aplikacija ne nalazi tvoj čvor ili uparivanje ne uspijeva.** Na pločici je možda USB verzija. Pogledaj [Bluetooth i uparivanje](/support/bluetooth/).
- **Popis kontakata prazan je i nakon 2 dana.** Pogledaj [nema čvorova ni kontakata](/support/no-nodes/).
- **Čitaš druge, a nitko ne odgovara.** Najprije provjeri svoju regiju. Pogledaj [poruke ne stižu](/support/messages/#reach).
- **Nešto drugo.** [Pomoć](/support/) ima stranicu za svaki problem, a tvoja [lokalna grupa](/community/) poznaje mrežu oko tebe.
