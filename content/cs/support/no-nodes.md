---
title: Nezobrazují se žádné uzly ani kontakty
lead: Companion je zapnutý, aplikace je připojená, ale seznam kontaktů zůstává prázdný. Zkontroluj tyto 4 věci, nejpravděpodobnější příčinu najdeš první.
description: MeshCore nezobrazuje žádné uzly ani kontakty? Zkontroluj rádiovou předvolbu, pošli flood advert, najdi repeater v dosahu a zkontroluj hodiny. Ověřeno s firmwarem 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '269e2e62'
  seeded: '2026-12-25'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'c9471222', '2697fe93', 'e7d1fd3c', '0e4e6163', 'eb515a45']
  blocks: ['83a99ea7', '55d07a06', '581cdc25', 'b48d4393', '7b901d1b', '2b8e3c89', '7b43ed6d', 'cdf7970e', '51486804', 'c545c4d1', 'd8fb9e38', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Tato stránka vychází z firmwaru MeshCore 1.19.0.

## 1. Zkontroluj svou předvolbu {#preset}

Dva uzly se slyší jen tehdy, když používají stejnou frekvenci, šířku pásma,
spreading factor a coding rate. Dohromady tvoří rádiovou předvolbu. Když se
jedna z hodnot liší, tvůj uzel neslyší vůbec nic, i když jsou ostatní hodně blízko.

V [nastavení pro tvou oblast](/guides/settings/) si najdi předvolbu, kterou tvá
oblast používá, a nastav stejnou v aplikaci. Samotný název předvolby nestačí:
zkontroluj všechny 4 hodnoty.

## 2. Pošli advert {#advert}

Advertem uzel sděluje mesh síti svůj název a klíč. Companion je uzel, ze kterého
píšeš zprávy. Advert pošle jen tehdy, když v aplikaci stiskneš tlačítko advertu.
Zvol flood advert: repeatery ho předávají dál. Vzdálenější uzly se tak o tobě
dozvědí a jejich odpovědi se k tobě vrátí.

Repeatery posílají flood advert samy, ale ve výchozím nastavení jen každých 47 hodin, a někteří majitelé to vypínají. Tvůj seznam může zůstat prázdný 2 dny po připojení. Pokud chceš repeater vidět dřív, požádej majitele nebo svou [místní skupinu](/community/), aby poslali advert.

## 3. Najdi repeater v dosahu {#reach}

Tvůj companion zprávy dál nepředává. Bez repeateru v dosahu slyšíš jen rádia
ve své blízkosti. Uvnitř budov zdi dosah zkracují.

- Vezmi uzel ven nebo k vysoko položenému oknu a pošli flood advert znovu.
- Na [mapách](/map/) se podívej po repeaterech ve svém okolí, nebo se zeptej
  své [místní skupiny](/community/), kde je nejbližší repeater.
- Zkontroluj, že je anténa přišroubovaná. Rádio, které vysílá bez antény, se
  může poškodit.

## 4. Nech aplikaci přidávat nové kontakty {#auto-add}

V aplikaci je nastavení, které přidává nové kontakty automaticky. Když je vypnuté,
uzly, které slyšíš, se do tvého seznamu nedostanou. Aplikace navíc přidává jen
uzly v rámci svého limitu skoků. Obojí zkontroluj v nastavení aplikace.

## Zkontroluj také {#also}

**Kontakt ukazuje „naposledy viděn“ před několika dny, i když je aktivní.** Jeden ze 2 uzlů má špatný čas. Companion bere čas z tvého telefonu. Repeateru nebo
room serveru nastavuje čas jeho majitel: přes vzdálené přihlášení příkazem
`clock sync`, nebo přes USB příkazem `time`.

**Pořád nic?** Zeptej se své [místní skupiny](/community/), nebo se podívej na další
[problémy](/support/).
