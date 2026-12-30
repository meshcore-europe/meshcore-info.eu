---
title: Prvi koraci
lead: Od novog radija do prve poruke na mesh mreži. Trebaju ti mali LoRa radio, računalo kojim na njega instaliraš MeshCore te mobitel ili prijenosnik za aplikaciju.
description: Instaliraj MeshCore na svoj radio iz preglednika, upari aplikaciju, postavi radijski preset i regiju koje koristi tvoje područje i pošalji prvu poruku.
eyebrow: 6 koraka · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Ovi su koraci pisani za MeshCore firmware 1.19.0. U tvojoj verziji aplikacije izbornici se mogu zvati malo drukčije.

Ove se riječi vraćaju u svakom koraku:

- **Pločica** je mali LoRa uređaj koji kupiš. LoRa je radijska tehnika koja šalje kratke poruke na veliku udaljenost i troši malo energije.
- **Firmware** je softver koji radi na pločici. Kad ga staviš na nju, to se zove **flashati**.
- **Čvor** je pločica sa sustavom MeshCore. Čvor s kojeg šalješ svoje poruke zove se **companion**.
- **Repetitor** je čvor koji prosljeđuje poruke drugih.

## 1. Odaberi pločicu {#device}

Na [stranici uređaja](/devices/) uz svaku pločicu piše čemu služi. Odaberi onu uz koju piše companion. Upariš je s mobitelom ili prijenosnikom preko veze Bluetooth ili USB. Ima i pločica s vlastitim zaslonom i tipkovnicom, a za njih ti ne treba mobitel.

Uzmi verziju za 868 MHz. S antenom iz kutije možeš slobodno početi.

Na pločici ti je sada Meshtastic? Onda ga zamijeni sustavom MeshCore. Nakon toga više ne možeš razgovarati s Meshtastic čvorovima.

{{< callout type="warning" >}}
Uvijek najprije spoji antenu, a tek onda uključi pločicu. Kad LoRa radio odašilje bez antene, čip se može pokvariti.
{{< /callout >}}

## 2. Instaliraj MeshCore na nju {#flash}

1. Spoji pločicu na računalo USB kabelom. Ako računalo ne vidi pločicu, probaj drugi kabel. Neki kabeli mogu samo puniti.
2. Otvori [flasher](/firmware/flasher/) u pregledniku Chrome, Edge ili Opera.
3. Odaberi svoju pločicu, a zatim ulogu **Companion, Bluetooth**. Ako ćeš je koristiti samo s kabelom, odaberi **Companion, USB**.
4. Za novu pločicu odaberi **Nova instalacija** i pritisni **Poveži i flashaj**. Kod nekih pločica ti kopiraš datoteku na pločicu. Flasher ti tada pokaže kako se to radi.

Ako poslije želiš noviju verziju, odaberi **Ažuriranje**. Tako ti ostaju kontakti, a i ključ po kojem drugi prepoznaju tvoj čvor. S novom instalacijom gubiš oboje.

Ako ne uspije, pogledaj [web flasher ne radi](/support/flasher/).

## 3. Instaliraj aplikaciju {#app}

Službena aplikacija MeshCore postoji za Android, iOS, Windows, macOS i Linux. Na stranici [MeshCore aplikacije](/apps/) su sve verzije i njihove cijene. Na računalu ne moraš ništa instalirati: otvori [app.meshcore.nz](https://app.meshcore.nz) u pregledniku Chrome ili Edge i spoji čvor USB kabelom.

Sviđa nam se i [KiekR](https://kiekr.app/). U toj aplikaciji šalješ poruke i na karti vidiš gdje imaš pokrivenost. KiekR je još u beta fazi i samo za mobitel. Sljedeći koraci govore o službenoj aplikaciji.

## 4. Upari svoj čvor {#pair}

Uključi čvor, otvori aplikaciju i poveži se preko Bluetooth veze. Ako aplikacija zatraži PIN, naći ćeš ga na zaslonu čvora. Ako čvor nema zaslon, PIN je `123456`.

Zatim daj čvoru ime. Svi na mreži vide to ime, pa je bolje da ne koristiš puno ime ni adresu.

## 5. Postavi svoj preset i regiju {#preset}

Tvoj radio mora imati iste vrijednosti kao čvorovi oko tebe, inače ne čuješ ništa. Tome služe **preseti**: 1 odabir postavi sve vrijednosti kako treba. U radijskim postavkama aplikacije odaberi preset koji se koristi u tvojoj blizini.

{{< presets >}}

Ako tvoje zemlje nema na popisu, odaberi **EU/UK (Narrow)**. Ako tvog preseta nema u aplikaciji, vrijednosti možeš upisati i ručno.

U nekim područjima treba ti i **regija**. To je kratka oznaka područja do kojeg tvoja poruka treba stići, primjerice `nl` za Nizozemsku. Novi companion je još nema. Tada možeš čitati što drugi pišu, ali repetitori koji gledaju regiju ne prosljeđuju tvoje poruke.

1. Potraži svoje područje u [preporučenim postavkama](/guides/settings/) ili pitaj svoju [lokalnu grupu](/community/) koja ti oznaka treba.
2. Upiši tu oznaku u aplikaciji kao zadanu regiju. Polje je u eksperimentalnim postavkama.

Ako se u tvojoj blizini ne koriste regije, ostavi polje prazno.

## 6. Javi se {#hello}

1. **Javi da si tu.** Pritisni gumb za advert u aplikaciji i odaberi *flood*. *Advert* je kratka poruka s imenom tvog čvora. Repetitori ga prosljeđuju, kako bi te mogli dodati i ljudi koji su dalje.
2. **Napiši nešto na kanalu Public.** Taj je kanal već u tvojoj aplikaciji. Za njega ne trebaš kontakte, a svatko tko primi tvoju poruku može je pročitati.
3. **Daj popisu kontakata malo vremena.** Nekoga vidiš tek kad primiš advert s njegova čvora. Repetitori ga prema zadanim postavkama šalju svakih 47 sati, pa prvog dana popis još može biti prazan.
4. **Dodaj nekoga ručno.** Može i bez adverta: aplikacijom skeniraj QR kod čvora. Na [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) ga nađeš na stranici svakog čvora koji se ondje čuo.
5. **Pošalji privatnu poruku.** Otvori kontakt i upiši poruku. I druga osoba mora imati tebe među kontaktima.
6. **Dodaj kanal.** Dodirni 3 točkice gore desno, odaberi *Add Channel* pa *Join a Hashtag Channel* i upiši naziv. Za test koristi `#test`. Tvoja [lokalna grupa](/community/) zna koji kanali postoje u tvojoj blizini, primjerice `#nl`.

Želiš upoznati ostale i uživo? Pogledaj ima li [susret](/meetings/) u tvojoj blizini.

## Kad nešto ne radi {#troubleshooting}

- **Aplikacija ne nalazi tvoj čvor ili uparivanje ne uspijeva.** Možda je na pločici USB verzija. Čitaj dalje na stranici [Bluetooth i uparivanje](/support/bluetooth/).
- **Popis kontakata prazan je i nakon 2 dana.** Čitaj dalje na stranici [nema čvorova ni kontakata](/support/no-nodes/).
- **Čitaš druge, ali nitko ne odgovara.** Najprije provjeri je li ti regija točna. Čitaj dalje na stranici [poruke ne stižu](/support/messages/#reach).
- **Nešto drugo.** U odjeljku [Pomoć](/support/) ima stranica za svaki problem, a tvoja [lokalna grupa](/community/) poznaje mrežu oko tebe.
