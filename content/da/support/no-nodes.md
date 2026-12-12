---
title: Der vises ingen noder eller kontakter
lead: Din companion er tændt, appen har forbindelse, og kontaktlisten forbliver tom. Tjek disse 4 ting, den mest sandsynlige først.
description: Viser MeshCore ingen noder eller kontakter? Tjek radioens forudindstilling, send en flood-advert, find en repeater inden for rækkevidde, og tjek uret. Kontrolleret med firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'df4a3078'
  seeded: '2026-12-12'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'b9e83500', '6685312e', 'e5022857', '6c90aa03', 'eb515a45']
  blocks: ['83a99ea7', 'b94e1928', '581cdc25', 'b48d4393', 'ffb1cdc7', '2b8e3c89', '2290e84b', 'b762c6c1', '51486804', 'c545c4d1', '13154768', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Denne side følger MeshCore-firmware 1.19.0.

## 1. Din forudindstilling passer til dit område {#preset}

To noder hører kun hinanden, når de bruger samme frekvens, båndbredde,
spreading factor og coding rate. Tilsammen udgør de radioens forudindstilling.
Hvis bare én af dem er anderledes, hører din node slet ingenting, uanset hvor
tæt de andre er på.

Find den forudindstilling, dit område bruger, under
[indstillinger for dit område](/guides/settings/), og vælg den samme i appen.
Navnet på forudindstillingen alene er ikke nok: tjek de 4 værdier.

## 2. Du har sendt en advert {#advert}

Med en advert fortæller en node meshet sit navn og sin nøgle. En companion er
den node, du skriver beskeder fra. Den sender kun en advert, når du trykker på
advert-knappen i appen. Vælg flood-advert: repeatere sender den videre. Så lærer
noder længere væk dig at kende, og deres svar når tilbage til dig.

Repeatere sender selv en flood-advert, men som standard kun hver 47. time. Et
stille mesh kan se tomt ud i et døgn, efter du er kommet med. Vil du se en
repeater hurtigere, så bed dens ejer eller din [lokale gruppe](/community/) om at
sende en advert.

## 3. Der er en repeater inden for rækkevidde {#reach}

Din companion sender ikke beskeder videre. Uden en repeater inden for
rækkevidde hører du kun radioerne tæt på dig. Indendørs mindsker vægge
rækkevidden.

- Tag noden med udenfor eller hen til et højt vindue, og send en flood-advert
  igen.
- Se på [kortene](/map/), om der er repeatere i nærheden, eller spørg din
  [lokale gruppe](/community/), hvor den nærmeste repeater står.
- Tjek, at antennen er skruet på. En radio, der sender uden antenne, kan gå i
  stykker.

## 4. Appen tilføjer nye kontakter {#auto-add}

Appen har en indstilling, så den selv tilføjer nye kontakter. Er den slået fra,
havner de noder, du hører, ikke på din liste. Appen tilføjer også kun noder
inden for sin hop-grænse. Tjek begge dele i appens indstillinger.

## Tjek også {#also}

**En kontakt viser "sidst set" for flere dage siden, selvom den er aktiv.** En
af de 2 noder har forkert tid. En companion henter tiden fra din telefon. En
repeater eller room server får sin tid fra ejeren: `clock sync` via et
fjernlogin eller `time` via USB.

**Stadig ingenting?** Spørg din [lokale gruppe](/community/), eller se de andre
[problemer](/support/).
