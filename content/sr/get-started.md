---
title: Prvi koraci
lead: Od novog radija do prve poruke na mesh mreži. Potrebni su ti mali LoRa radio, računar kojim na njega instaliraš MeshCore i telefon ili laptop za aplikaciju.
description: Instaliraj MeshCore na svoj radio iz pregledača, upari aplikaciju, podesi radio preset i region koje koristi tvoj kraj i pošalji prvu poruku.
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

Ovi koraci su pisani za MeshCore firmver 1.19.0. U tvojoj verziji aplikacije meniji mogu da se zovu malo drugačije.

Ove reči se vraćaju u svakom koraku:

- **Pločica** je mali LoRa uređaj koji kupiš. LoRa je radio tehnika koja šalje kratke poruke na veliku daljinu i troši malo energije.
- **Firmver** je softver koji radi na pločici. Kada ga staviš na nju, to se zove **flešovati**.
- **Čvor** je pločica sa sistemom MeshCore. Čvor sa kog šalješ svoje poruke zove se **companion**.
- **Repetitor** je čvor koji prosleđuje poruke drugih.

## 1. Izaberi pločicu {#device}

Na [stranici o uređajima](/devices/) za svaku pločicu piše čemu služi. Izaberi onu uz koju piše companion. Upariš je sa telefonom ili laptopom preko veze Bluetooth ili USB. Ima i pločica sa sopstvenim ekranom i tastaturom, i za njih ti ne treba telefon.

Uzmi verziju za 868 MHz. Sa antenom iz kutije možeš slobodno da počneš.

Na pločici ti je sada Meshtastic? Onda ga zameni sistemom MeshCore. Posle toga više ne možeš da razgovaraš sa Meshtastic čvorovima.

{{< callout type="warning" >}}
Uvek prvo priključi antenu, pa tek onda uključi pločicu. Kada LoRa radio emituje bez antene, čip može da se pokvari.
{{< /callout >}}

## 2. Instaliraj MeshCore na nju {#flash}

1. Poveži pločicu sa računarom USB kablom. Ako računar ne vidi pločicu, probaj drugi kabl. Neki kablovi mogu samo da pune.
2. Otvori [flešer](/firmware/flasher/) u pregledaču Chrome, Edge ili Opera.
3. Izaberi svoju pločicu, a zatim ulogu **Companion, Bluetooth**. Ako ćeš je koristiti samo sa kablom, izaberi **Companion, USB**.
4. Za novu pločicu izaberi **Nova instalacija** i pritisni **Poveži i flešuj**. Kod nekih pločica ti kopiraš datoteku na pločicu. Flešer ti tada pokaže kako se to radi.

Ako kasnije želiš noviju verziju, izaberi **Ažuriranje**. Tako ti ostaju kontakti, a i ključ po kom drugi prepoznaju tvoj čvor. Sa novom instalacijom gubiš oba.

Ako ne uspe, pogledaj [veb flešer ne radi](/support/flasher/).

## 3. Instaliraj aplikaciju {#app}

Zvanična aplikacija MeshCore postoji za Android, iOS, Windows, macOS i Linux. Na stranici [MeshCore aplikacije](/apps/) su sve verzije i njihove cene. Na računaru ne moraš ništa da instaliraš: otvori [app.meshcore.nz](https://app.meshcore.nz) u pregledaču Chrome ili Edge i priključi čvor USB kablom.

Sviđa nam se i [KiekR](https://kiekr.app/). U toj aplikaciji šalješ poruke i na mapi vidiš gde imaš pokrivenost. KiekR je još u beta fazi i samo za telefon. Sledeći koraci su o zvaničnoj aplikaciji.

## 4. Upari svoj čvor {#pair}

Uključi čvor, otvori aplikaciju i poveži se preko Bluetooth-a. Ako aplikacija zatraži PIN, naći ćeš ga na ekranu čvora. Ako čvor nema ekran, PIN je `123456`.

Zatim daj čvoru ime. Svi na mreži vide to ime, pa je bolje da ne koristiš puno ime ni adresu.

## 5. Podesi svoj preset i region {#preset}

Tvoj radio mora da ima iste vrednosti kao čvorovi oko tebe, inače ne čuješ ništa. Tome služe **preseti**: 1 izbor podesi sve vrednosti kako treba. U radio podešavanjima aplikacije izaberi preset koji se koristi u tvojoj blizini.

{{< presets >}}

Ako tvoje zemlje nema na spisku, izaberi **EU/UK (Narrow)**. Ako tvog preseta nema u aplikaciji, vrednosti možeš da uneseš i ručno.

U nekim krajevima ti treba i **region**. To je kratka oznaka područja do kog tvoja poruka treba da stigne, na primer `nl` za Holandiju. Novi companion ga još nema. Tada možeš da čitaš šta drugi pišu, ali repetitori koji gledaju region ne prosleđuju tvoje poruke.

1. Potraži svoj kraj u [preporučenim podešavanjima](/guides/settings/) ili pitaj svoju [lokalnu grupu](/community/) koja oznaka ti treba.
2. Unesi tu oznaku u aplikaciji kao podrazumevani region. Polje se nalazi u eksperimentalnim podešavanjima.

Ako se u tvojoj blizini ne koriste regioni, ostavi polje prazno.

## 6. Javi se {#hello}

1. **Javi da si tu.** Pritisni dugme za advert u aplikaciji i izaberi *flood*. *Advert* je kratka poruka sa imenom tvog čvora. Repetitori ga prosleđuju, da bi mogli da te dodaju i ljudi koji su dalje.
2. **Napiši nešto na kanalu Public.** Taj kanal je već u tvojoj aplikaciji. Za njega ti ne trebaju kontakti, a svako ko primi tvoju poruku može da je pročita.
3. **Daj listi kontakata malo vremena.** Nekoga vidiš tek kada primiš advert sa njegovog čvora. Repetitori ga podrazumevano šalju na svakih 47 sati, pa prvog dana lista može još da bude prazna.
4. **Dodaj nekoga ručno.** Može i bez adverta: aplikacijom skeniraj QR kod čvora. Na [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) ga nađeš na stranici svakog čvora koji se tamo čuo.
5. **Pošalji privatnu poruku.** Otvori kontakt i ukucaj poruku. I druga osoba mora da ima tebe među kontaktima.
6. **Dodaj kanal.** Dodirni 3 tačkice gore desno, izaberi *Add Channel* pa *Join a Hashtag Channel* i ukucaj naziv. Za test koristi `#test`. Tvoja [lokalna grupa](/community/) zna koji kanali postoje u tvojoj blizini, na primer `#nl`.

Želiš da upoznaš ostale i uživo? Pogledaj da li ima neki [susret](/meetings/) u tvojoj blizini.

## Kada nešto ne radi {#troubleshooting}

- **Aplikacija ne nalazi tvoj čvor ili uparivanje ne uspeva.** Možda je na pločici USB verzija. Čitaj dalje na stranici [Bluetooth i uparivanje](/support/bluetooth/).
- **Lista kontakata je prazna i posle 2 dana.** Čitaj dalje na stranici [nema čvorova ni kontakata](/support/no-nodes/).
- **Čitaš druge, ali niko ne odgovara.** Prvo proveri da li ti je region tačan. Čitaj dalje na stranici [poruke ne stižu](/support/messages/#reach).
- **Nešto drugo.** U odeljku [Pomoć](/support/) ima stranica za svaki problem, a tvoja [lokalna grupa](/community/) poznaje mrežu oko tebe.
