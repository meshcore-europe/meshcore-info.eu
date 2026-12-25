---
title: Lietotne neatrod mezglu vai nenotur savienojumu
lead: 'MeshCore lietotne neredz tavu mezglu caur Bluetooth, savienošana pārī neizdodas vai savienojums visu laiku pārtrūkst. Vispirms pārbaudi programmaparatūru: tas ir biežākais iemesls.'
description: MeshCore lietotne neatrod tavu mezglu caur Bluetooth? Pārbaudi ierakstīto programmaparatūru, PIN kodu, veco savienojumu tālrunī un glābšanas režīmu. Pārbaudīts ar programmaparatūru 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Šī lapa atbilst MeshCore programmaparatūrai 1.19.0.

## 1. Pārbaudi, vai platē ir Bluetooth companion {#firmware}

Ar lietotni caur Bluetooth sazinās tikai Bluetooth companion programmaparatūra.

- **Companion USB** darbojas tikai ar kabeli.
- **Retranslatoram un room server** Bluetooth nav vispār. Tu tiem piekļūsti
  caur mesh tīklu no sava companion vai caur USB
  [seriālajā konsolē](/firmware/console/).

Ieraksti programmaparatūru vēlreiz ar [ierakstītāju](/firmware/flasher/) un
izvēlies Bluetooth companion.

## 2. Kods savienošanai pārī {#pin}

Lietotne prasa PIN. Plate ar ekrānu to parāda. Ja ekrāna nav, noklusējuma
kods ir `123456`.

## 3. Savienošana pārī visu laiku neizdodas {#pairing}

Tavā tālrunī var būt saglabāts vecs savienojums, piemēram, ja tu plati
ierakstīji vēlreiz. Noņem mezglu tālruņa Bluetooth iestatījumos. Izslēdz un
ieslēdz Bluetooth, tad savieno pārī vēlreiz.

## 4. Savienojums visu laiku pārtrūkst {#drops}

Turi tālruni tuvu mezglam. Heltec V3 iebūvētā Bluetooth antena ir maza un
sniedzas tikai dažus metrus.

## 5. Nekas nelīdz {#rescue}

**Dažām platēm ir lietotāja poga**, piemēram, dažām RAK platēm un Heltec T114.
Turi to nospiestu pirmo 8 sekunžu laikā pēc plates palaišanas. Tad companion
atver glābšanas konsoli caur USB. Konsolē vietnē
[flasher.meshcore.io](https://flasher.meshcore.io) komanda `set pin <pin>`
iestata jaunu Bluetooth PIN, bet `erase` pilnībā notīra ierīci.

**Sāc no jauna.** Ierakstītājā izdzēs zibatmiņu un vēlreiz ieraksti Bluetooth
companion. Tas izdzēš arī tavu atslēgu un tavus kontaktus. Ja lietotne
vēl savienojas, vispirms eksportē iestatījumus un pēc tam tos importē.

**Joprojām nesanāk?** Pajautā savai [vietējai grupai](/community/) vai
apskati citas [problēmas](/support/).
