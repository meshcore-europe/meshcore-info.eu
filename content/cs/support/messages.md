---
title: Zprávy nedorazí
lead: Pošleš zprávu a druhá strana ji nikdy nedostane. Zjisti, jestli jde o přímou zprávu, nebo o kanál, a pak projdi příčiny pro daný případ.
description: Nedorazí ti zprávy v MeshCore? Zkontroluj kontakty na obou stranách, regiony na repeaterech, název a klíč kanálu a dosah svého uzlu. Ověřeno na firmwaru 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-12'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Tato stránka vychází z firmwaru MeshCore 1.19.0. Nejdřív ověř, že tvůj uzel
vůbec vidí jiné uzly. Pokud ne, začni stránkou
[žádné uzly ani kontakty](/support/no-nodes/).

## Přímá zpráva nedorazí {#direct}

**Musíte se mít navzájem v kontaktech.** Uzel zahodí zprávu od někoho, koho
nezná, a odesílateli to neoznámí. Pošli flood advert a požádej druhou osobu,
ať taky jeden pošle. Pak se oba objevíte v seznamu toho druhého.

**Staré kontakty fungují, nové nikdy.** První zpráva se šíří jako flood. Když
nese region, repeater ji předá dál, jen pokud ten region má nastavený. Zprávu
bez regionu předá, pokud repeater takové zprávy neblokuje. Další zprávy jdou
po naučené trase a tu žádná kontrola regionu nezastaví. Zeptej se své
[místní skupiny](/community/), jaké regiony mají repeatery kolem tebe,
a zkontroluj [nastavení pro svou oblast](/guides/settings/#traffic).

**Zpráva dorazí, ale potvrzení ne.** Druhá osoba tvou zprávu přečetla a tvoje
aplikace pořád čeká. Cesta zpátky může být slabší než cesta tam. U první
zprávy pošle aplikace příjemce potvrzení jako flood ve svém vlastním regionu.
Když se tvůj region a region příjemce liší a žádný repeater nemá oba, potvrzení k tobě nikdy
nedorazí. Domluv se s kontaktem na jednom regionu, nebo se zeptej své
[místní skupiny](/community/), který použít.

**Dřív to fungovalo a přestalo.** Zpráva známému kontaktu jde po trase,
kterou se naučila. Když repeater na té trase zmizí, zpráva se cestou ztratí.
Resetuj v aplikaci cestu k tomuto kontaktu. Další zpráva se pak pošle jako
flood a najde novou trasu.

## Zpráva v kanálu nedorazí {#channel}

**Používáte stejný kanál.** Kanál tvoří název a klíč. U hashtagového kanálu
jako `#nl` se klíč odvozuje z názvu, takže stejný název znamená stejný kanál.
Zkontroluj pravopis i se znakem `#`. U soukromého kanálu potřebujete oba
stejný klíč. Na stránce [Najdi kanály](/guides/channels/) uvidíš kanály
slyšené ve tvé zemi i s jejich klíči.

**Repeatery kolem tebe mají region kanálu.** Zpráva v kanálu se vždy šíří
jako flood. Když nese region, repeater bez tohoto regionu ji dál nepředá,
stejně jako u první přímé zprávy výše. Bez regionu projde, pokud repeater
takové zprávy neblokuje.

## Tvoje zpráva se nedostane ven {#reach}

Čteš, co píšou ostatní, ale nikdo ti neodpovídá. Tvoje předvolba je tedy
správná: se špatnou bys neslyšel vůbec nic.

**Podívej se, jestli tě repeater slyšel.** Aplikace umí spočítat, kolikrát
tvůj uzel slyšel repeater předávat tvou zprávu dál. Pokud se to stalo, má tvou
zprávu repeater ve tvé blízkosti. O příjemci to ale nic neříká. Přímá zpráva
dostane potvrzení od příjemce, zpráva v kanálu nikdy.

**Repeater dosáhne k tobě, ty k němu ne.** Repeater vysoko s dobrou anténou
dosáhne až k malému uzlu. Signál toho uzlu je ale na místě repeateru příliš
slabý, aby byl slyšet přes šum. Repeater v seznamu kontaktů nemusí být
v dosahu: repeatery předávají adverty dál, ve výchozím nastavení až přes
8 skoků. Na [mapách](/map/) uvidíš, kde repeatery jsou. Vezmi uzel ven nebo
k vysokému oknu a zkontroluj, že je anténa přišroubovaná. Stavitelé hlásí
antény prodávané pro 868 MHz, které jsou ve skutečnosti vyrobené pro 915 MHz.
Viz [průvodce anténami](/guides/antenna/).
[Vystopuj trasu](/support/reach-repeater/#ping) a zjistíš, který skok je slabý.

**Tvoje zprávy nenesou žádný region.** Nový companion nemá nastavený žádný
region. V mnoha oblastech mají repeatery nastavené, aby zprávu bez regionu
zahodily, hned nebo po určitém počtu skoků. Tvůj uzel přijaté zprávy podle
regionu nefiltruje, takže zprávy ostatních čteš dál. Zeptej se své
[místní skupiny](/community/), jaký region nastavit.

**Nastavil sis delší hashe cesty.** Repeatery s firmwarem 1.13 nebo starším
zahazují zprávy s hashem cesty o velikosti 2 nebo 3 bajty. V experimentálním
nastavení aplikace ho vrať na 1 bajt a pošli zprávu znovu.

**U Heltec V4 ukazuje aplikace 10 dBm.** To je správně, takže výkon
nezvyšuj: zesilovač na desce z toho udělá asi 22 dBm.

**Pořád to nejde?** Zeptej se své [místní skupiny](/community/), nebo se
podívej na další [problémy](/support/).
