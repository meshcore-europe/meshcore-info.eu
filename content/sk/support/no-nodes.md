---
title: Nezobrazujú sa žiadne uzly ani kontakty
lead: Companion je zapnutý, aplikácia je pripojená, no zoznam kontaktov zostáva prázdny. Skontroluj tieto 4 veci, najpravdepodobnejšiu príčinu ako prvú.
description: MeshCore nezobrazuje žiadne uzly ani kontakty? Skontroluj predvoľbu rádia, pošli flood advert, nájdi repeater v dosahu a skontroluj hodiny. Overené na firmvéri 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'df4a3078'
  seeded: '2026-12-12'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'b9e83500', '6685312e', 'e5022857', '6c90aa03', 'eb515a45']
  blocks: ['83a99ea7', 'b94e1928', '581cdc25', 'b48d4393', 'ffb1cdc7', '2b8e3c89', '2290e84b', 'b762c6c1', '51486804', 'c545c4d1', '13154768', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Táto stránka vychádza z firmvéru MeshCore 1.19.0.

## 1. Tvoja predvoľba zodpovedá tvojej oblasti {#preset}

Dva uzly sa navzájom počujú, len keď majú rovnakú frekvenciu, šírku pásma,
spreading factor a coding rate. Tieto hodnoty spolu tvoria predvoľbu rádia.
Ak sa čo i len jedna líši, tvoj uzol nepočuje vôbec nič, nech sú ostatné akokoľvek blízko.

V [nastaveniach pre tvoju oblasť](/guides/settings/) si vyhľadaj predvoľbu, ktorú
tam používajú, a nastav rovnakú v aplikácii. Samotný názov predvoľby nestačí:
skontroluj všetky 4 hodnoty.

## 2. Poslal si advert {#advert}

Advertom uzol oznamuje meshu svoje meno a kľúč. Companion, teda uzol, z ktorého
píšeš správy, pošle advert len vtedy, keď v aplikácii stlačíš tlačidlo advert.
Vyber flood advert: repeatery ho posúvajú ďalej, takže sa o tebe dozvedia
aj vzdialenejšie uzly a ich odpovede sa vrátia k tebe.

Repeatery posielajú flood advert samy, no predvolene len každých 47 hodín.
Tichý mesh môže deň po pripojení vyzerať prázdny. Ak chceš repeater vidieť
skôr, požiadaj jeho majiteľa alebo svoju [miestnu skupinu](/community/), aby poslali advert.

## 3. V dosahu je repeater {#reach}

Tvoj companion správy ďalej neposúva. Bez repeatera v dosahu počuješ len
rádiá vo svojej blízkosti. V budove steny skracujú dosah.

- Vynes uzol von alebo k vysoko položenému oknu a znova pošli flood advert.
- Pozri si na [mapách](/map/) repeatery vo svojom okolí alebo sa opýtaj svojej
  [miestnej skupiny](/community/), kde je najbližší repeater.
- Skontroluj, či je anténa priskrutkovaná. Rádio, ktoré vysiela bez antény,
  sa môže pokaziť.

## 4. Aplikácia pridáva nové kontakty {#auto-add}

Aplikácia má nastavenie na automatické pridávanie nových kontaktov. Keď je vypnuté,
uzly, ktoré počuješ, sa do tvojho zoznamu nedostanú. Aplikácia navyše pridáva
len uzly v rámci svojho limitu hopov. V nastaveniach aplikácie skontroluj oboje.

## Skontroluj aj toto {#also}

**Kontakt má „naposledy videný“ spred niekoľkých dní, hoci je aktívny.**
Jeden z 2 uzlov má nesprávny čas. Companion preberá čas z tvojho telefónu.
Repeateru alebo room serveru nastavuje čas jeho majiteľ: príkazom `clock sync`
po vzdialenom prihlásení alebo príkazom `time` cez USB.

**Stále nič?** Opýtaj sa svojej [miestnej skupiny](/community/) alebo si pozri
ďalšie [problémy](/support/).
