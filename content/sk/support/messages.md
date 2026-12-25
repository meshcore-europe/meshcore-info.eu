---
title: Správy neprichádzajú
lead: Pošleš správu a druhá strana ju nikdy nedostane. Zisti, či ide o priamu správu alebo o kanál, a potom prever príčiny pre daný typ.
description: Neprichádzajú ti správy v MeshCore? Skontroluj kontakty na oboch stranách, regióny na repeateroch, názov a kľúč kanála a dosah svojho uzla. Overené na firmvéri 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '8c894a90'
  seeded: '2026-12-25'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '31284f58', '48dd029a']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', 'a94f9826', 'da9cd91a', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', '3bafa587', '13ac74c7', '203ae516', '9f6efd17']
---

Táto stránka vychádza z firmvéru MeshCore 1.19.0. Najprv over, či tvoj uzol
vôbec vidí iné uzly. Ak nie, začni stránkou
[žiadne uzly ani kontakty](/support/no-nodes/).

## Priama správa neprichádza {#direct}

**Musíte sa navzájom mať v kontaktoch.** Uzol zahodí správu od niekoho, koho
nepozná, a odosielateľovi o tom nedá vedieť. Pošli flood advert a požiadaj
druhú osobu, aby poslala svoj. Potom sa objavíte jeden druhému v zozname.

**Staré kontakty fungujú, nové nikdy.** Prvá správa sa šíri ako flood. Keď nesie
región, repeater ju pošle ďalej, len ak má tento región nastavený. Správu bez
regiónu pustí, pokiaľ také správy neblokuje. Ďalšie správy idú naučenou trasou a
tam ich kontrola regiónu nezastaví. Opýtaj sa svojej
[miestnej skupiny](/community/), aké regióny majú repeatery okolo teba, a
pozri si [nastavenia pre svoju oblasť](/guides/settings/#traffic).

**Správa príde, ale potvrdenie nie.** Druhá osoba tvoju správu prečítala, no
tvoja aplikácia stále čaká. Cesta späť môže byť slabšia ako cesta tam. Pri
prvej správe aplikácia príjemcu pošle potvrdenie ako flood vo svojom regióne.
Keď sa tvoj región a región príjemcu líšia a žiadny repeater nemá oba, potvrdenie k tebe nikdy
nedorazí. Dohodni sa so svojím kontaktom na jednom regióne alebo sa opýtaj
svojej [miestnej skupiny](/community/), ktorý použiť.

**Predtým to fungovalo a prestalo.** Správa pre známy kontakt ide trasou, ktorú
sa naučila. Keď repeater na tejto trase zmizne, správa sa cestou stratí. V
aplikácii vynuluj cestu k tomuto kontaktu. Ďalšia správa sa potom pošle ako
flood a nájde novú trasu.

## Správa v kanáli neprichádza {#channel}

**Skontroluj, či je kanál na oboch uzloch rovnaký.** Kanál je názov a kľúč. Pri kanáli s hashtagom, napríklad `#nl`, vzniká kľúč z názvu, takže rovnaký názov dáva rovnaký kanál. Skontroluj, ako je napísaný, vrátane `#`. Pri súkromnom kanáli potrebuje každý z dvojice rovnaký kľúč. [Nájdi kanály](/guides/channels/) ukazuje kanály počuté v tvojej krajine aj s ich kľúčmi.

**Skontroluj región kanála.** Správa v kanáli vždy odchádza ako flood. Keď nesie región, repeater, ktorý tento región nemá, ju nepošle ďalej, rovnako ako prvú priamu správu vyššie. Bez regiónu prejde, pokiaľ repeater také správy neblokuje.

## Tvoja správa sa nedostane von {#reach}

Čítaš, čo píšu ostatní, ale nikto ti neodpovedá. Tvoja predvoľba je teda
správna: so zlou by si nepočul vôbec nič.

**Zisti, či ťa repeater počul.** Aplikácia vie spočítať, koľkokrát tvoj uzol
počul repeater posielať tvoju správu ďalej. Ak áno, tvoju správu má repeater
blízko teba. O príjemcovi to však nič nehovorí. Na priamu správu príde
potvrdenie od príjemcu. Na správu v kanáli nikdy.

**Repeater dosiahne teba, ale ty jeho nie.** Repeater umiestnený vysoko s dobrou
anténou dosiahne malý uzol. Signál toho uzla je však príliš slabý, aby ho tam
bolo počuť cez šum. Repeater v zozname kontaktov nemusí byť vždy v dosahu:
repeatery posielajú adverty ďalej, predvolene až cez 8 hopov. Na
[mapách](/map/) uvidíš, kde repeatery sú. Vezmi uzol von alebo k vysokému oknu
a skontroluj, či je anténa priskrutkovaná. Bastlíri hlásia antény predávané
na 868 MHz, ktoré sú vyrobené pre 915 MHz. Pozri si
[návod k anténam](/guides/antenna/).
[Vystopuj trasu](/support/reach-repeater/#ping) a zistíš, ktorý hop je slabý.

**Skontroluj, či tvoje správy nesú región.** Nový companion nemá nastavený žiadny región. V mnohých oblastiach repeatery zahodia správu bez regiónu, hneď alebo po niekoľkých hopoch. Tvoj uzol nefiltruje podľa regiónu to, čo prijíma, takže ostatných čítaš ďalej. Opýtaj sa svojej [miestnej skupiny](/community/), ktorý región nastaviť.

**Skontroluj veľkosť hashu cesty.** Repeatery s firmvérom 1.13 alebo starším zahadzujú správy s hashom cesty s veľkosťou 2 alebo 3 bajty. V experimentálnych nastaveniach aplikácie ho vráť na 1 bajt a pošli znova.

**Aplikácia ukazuje pri Heltec V4 hodnotu 10 dBm.** To je správne, preto hodnotu
nezvyšuj: zosilňovač na doske z nej urobí asi 22 dBm.

**Stále to nejde?** Opýtaj sa svojej [miestnej skupiny](/community/) alebo si
pozri ďalšie [problémy](/support/).
