---
title: Ühtegi sõlme ega kontakti ei ilmu
lead: Sinu companion on sees, rakendus on ühendatud, aga kontaktide loend jääb tühjaks. Kontrolli neid 4 asja, kõige tõenäolisem on esimesena.
description: MeshCore ei näita ühtegi sõlme ega kontakti? Kontrolli raadio eelseadistust, saada üleujutusega kuulutus, leia levialas repiiter ja kontrolli kella. Kontrollitud püsivara 1.19.0 järgi.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '269e2e62'
  seeded: '2026-12-25'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'c9471222', '2697fe93', 'e7d1fd3c', '0e4e6163', 'eb515a45']
  blocks: ['83a99ea7', '55d07a06', '581cdc25', 'b48d4393', '7b901d1b', '2b8e3c89', '7b43ed6d', 'cdf7970e', '51486804', 'c545c4d1', 'd8fb9e38', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

See leht vastab MeshCore'i püsivara versioonile 1.19.0.

## 1. Kontrolli oma eelseadistust {#preset}

Kaks sõlme kuulevad teineteist ainult siis, kui neil on sama sagedus, ribalaius,
laotustegur ja kodeerimiskiirus. Koos moodustavad need raadio eelseadistuse.
Kui üks neist erineb, ei kuule sinu sõlm mitte midagi. Pole vahet, kui lähedal
teised on.

Vaata [oma piirkonna seadetest](/guides/settings/), millist eelseadistust sinu
piirkonnas kasutatakse. Seejärel sea rakenduses sama. Eelseadistuse nimest
üksi ei piisa: kontrolli kõiki 4 väärtust.

## 2. Saada kuulutus {#advert}

Kuulutusega teatab sõlm võrgule oma nime ja võtme. Companion on sõlm, millelt
sa sõnumeid saadad. See saadab kuulutuse ainult siis, kui vajutad rakenduses
kuulutuse nuppu. Vali üleujutusega kuulutus. Repiitrid saadavad selle edasi,
nii saavad kaugemad sõlmed sinust teada ja nende vastused jõuavad sinuni.

Repiiterid saadavad flood-kuulutuse ise, aga vaikimisi ainult iga 47 tunni järel ja mõni omanik lülitab selle välja. Sinu loend võib pärast liitumist jääda tühjaks 2 päevaks. Et repiiterit varem näha, palu omanikul või oma [kohalikul grupil](/community/) kuulutus saata.

## 3. Leia levialas olev repiiter {#reach}

Sinu companion ei saada sõnumeid edasi. Kui levialas pole repiitrit, kuuled
ainult lähedal olevaid raadioid. Siseruumides vähendavad seinad leviala.

- Vii sõlm õue või kõrge akna juurde ja saada uuesti üleujutusega kuulutus.
- Otsi [kaartidelt](/map/) enda lähedal olevaid repiitreid või küsi oma
  [kohalikult grupilt](/community/), kus on lähim repiiter.
- Kontrolli, et antenn oleks kinni keeratud. Raadio, mis saadab ilma antennita,
  võib rikki minna.

## 4. Lase rakendusel uusi kontakte lisada {#auto-add}

Rakenduses on seade uute kontaktide automaatseks lisamiseks. Kui seade on väljas,
ei jõua kuuldud sõlmed sinu loendisse. Samuti lisab rakendus ainult sõlmi,
mis jäävad tema hüpete piiri sisse. Kontrolli rakenduse seadetes mõlemat.

## Kontrolli ka {#also}

**Kontakti juures on „viimati nähtud“ mitu päeva tagasi, kuigi ta on aktiivne.** Ühel
neist 2 sõlmest on vale kellaaeg. Companion võtab kellaaja sinu telefonist.
Repiitri või room serveri kellaaja seab selle omanik: kaugsisselogimisega
käsuga `clock sync` või USB kaudu käsuga `time`.

**Ikka ei midagi?** Küsi oma [kohalikult grupilt](/community/) või vaata teisi
[probleeme](/support/).
