---
title: Správy neprichádzajú
lead: Pošleš správu a druhá strana ju nikdy nedostane. Zisti, či ide o priamu správu alebo o kanál, a potom prever príčiny pre daný typ.
description: Neprichádzajú ti správy v MeshCore? Skontroluj kontakty na oboch stranách, regióny na repeateroch, názov a kľúč kanála a dosah svojho uzla. Overené na firmvéri 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-12'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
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

**Používate rovnaký kanál.** Kanál tvorí názov a kľúč. Pri hashtagovom kanáli,
napríklad `#nl`, sa kľúč odvodí z názvu, takže rovnaký názov znamená rovnaký
kanál. Skontroluj pravopis aj so znakom `#`. Pri súkromnom kanáli musíte mať
obaja rovnaký kľúč. Na stránke [Nájdi kanály](/guides/channels/) uvidíš kanály,
ktoré počuť v tvojej krajine, aj s ich kľúčmi.

**Repeatery okolo teba majú región kanála.** Správa v kanáli sa vždy šíri ako
flood. Keď nesie región, repeater bez tohto regiónu ju ďalej nepošle, rovnako
ako pri prvej priamej správe vyššie. Správu bez regiónu pustí, pokiaľ také správy
neblokuje.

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

**Tvoje správy nenesú región.** Nový companion nemá nastavený región. V mnohých
oblastiach repeatery zahodia správu bez regiónu, hneď alebo po určitom počte
hopov. Tvoj uzol prijaté správy podľa regiónu nefiltruje, takže ostatných
čítaš ďalej. Opýtaj sa svojej [miestnej skupiny](/community/), aký región
nastaviť.

**Nastavil si dlhšie hashe cesty.** Repeatery s firmvérom 1.13 alebo starším
zahodia správy s hashom cesty 2 alebo 3 bajty. V experimentálnych nastaveniach
aplikácie ho vráť na 1 bajt a pošli správu znova.

**Aplikácia ukazuje pri Heltec V4 hodnotu 10 dBm.** To je správne, preto hodnotu
nezvyšuj: zosilňovač na doske z nej urobí asi 22 dBm.

**Stále to nejde?** Opýtaj sa svojej [miestnej skupiny](/community/) alebo si
pozri ďalšie [problémy](/support/).
