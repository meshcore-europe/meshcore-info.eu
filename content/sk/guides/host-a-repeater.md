---
title: Repeater na tvojej budove
lead: Niekto ťa požiadal, či môže dať MeshCore repeater na tvoju strechu alebo stožiar. Rozhoduješ ty. Prečítaj si, čo sa tam montuje, čo to od teba vyžaduje a ako sa to zase odstráni.
description: 'MeshCore repeater na tvojej streche alebo stožiari: čo vyžaduje od tvojej budovy, čo sa môže pokaziť a vzor zmluvy na podpis.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd74effb6'
  seeded: '2026-12-25'
  fields: {title: 'c48c0c90', lead: '5c09c7aa', description: 'c5fccc6f'}
  sections: ['f29b106e', 'ab54b994', 'c8ea6547', 'fd10a18e', '71f20e96', '4302b7b8', '875239dd']
  blocks: ['94e92b22', 'ab70f4aa', '773e2256', 'b81b10f7', 'a0d3d0cf', '306c4aaa', '84690fad', 'afed1ca8', 'c8aa3e48', '06cdcd6e', '000205e5', '06bdf598', '9b44838e', '87d25959', 'a2fbe844', '4a15c7c8', 'b6de4f0b', 'd28a50ca', '7328e552', 'bce9b588', '6a884e42', '64c312eb', '3502393c', '17338e4b', '3882dce9', '2aa5dba6', '65b34a95', '95d40c13', 'e26d6478', '8b9879b6']
---

Repeater je malé rádio, ktoré cez [MeshCore](/about/) posúva krátke textové
správy pre ľudí v okolí. Funguje bez internetu a z vysokého miesta dosiahne
ďalej. Preto ťa niekto požiadal o tvoju strechu alebo stožiar.

Repeatery montujú a starajú sa o ne dobrovoľníci. Toho, kto ťa oslovil, táto
stránka volá **staviteľ**. Nižšie nájdeš, čo si predstaviť, čo zvážiť a na čo
sa staviteľa opýtať, kým odpovieš. Pýtať sa môžeš aj v
[miestnej skupine](/community/) pre tvoju oblasť.

## Čo sa montuje {#what}

Repeater je skrinka odolná voči počasiu, v ktorej je rádio a batéria. Na
skrinke alebo vedľa nej stojí zvislá anténa. Repeater na solárne napájanie má
aj malý panel. Pre predstavu o veľkosti: jeden hotový model, SenseCAP Solar
Node, má asi 19 krát 20 cm a hĺbku 4 cm. Iné sa stavajú ručne, preto požiadaj
staviteľa, nech ti ukáže ten svoj.

Opýtaj sa aj, ako sa skrinka upevní. Objímky alebo pásky na existujúcom
stožiari či zábradlí nevyžadujú vŕtanie. Ak musí staviteľ vŕtať alebo budovu
inak upraviť, počká na tvoj písomný súhlas.

## Čo to od teba vyžaduje {#building}

Staviteľ ťa žiada o miesto, a to bezplatne. Repeater zostáva jeho: zaplatí ho,
namontuje a udržiava. Ty sa o nič starať nemusíš.

Či používa tvoju elektrinu, závisí od toho, ako je postavený. Vonku môže repeater bežať na vlastnú batériu a malý solárny panel a do budovy potom nevedie žiadny kábel. Môže byť napájaný aj káblom, takže sa opýtaj, či tento potrebuje zásuvku. Preposielanie správ nepotrebuje Wi-Fi ani internet a krabica nefilmuje ani nenahráva.

Občas to však znamená návštevu. Staviteľ sa vráti kvôli údržbe, napríklad pre
novú batériu. Dohodni sa s ním, koľko dní vopred požiada o prístup a koho
kontaktuje.

## Rádiový signál {#radio}

Repeater vysiela rádiom, preto zákon určuje, kde, akou silou a ako dlho.

{{< callout type="legal" verified="2026-10-02" >}}
Repeater vysiela medzi 869.40 a 869.65 MHz. V EÚ, Spojenom kráľovstve,
Švajčiarsku a Nórsku na to netreba licenciu, ak dodrží tieto limity:

- najviac 500 mW e.r.p., teda výkon, ktorý anténa vyžiari;
- najviac 10% času: 6 minút za hodinu.
{{< /callout >}}

Staviteľ musí repeater udržať v týchto limitoch. Návod na repeater uvádza
[pravidlá a ich zdroje](/repeater-guide/#legal).

WiFi, televízia a mobilné telefóny používajú iné frekvencie ako repeater.
Niektoré bezdrôtové alarmy, meradlá a meteostanice však vysielajú blízko 868 MHz.
Ak niektoré z tvojich prestane po montáži repeatera fungovať, povedz to
staviteľovi, aby ho mohol vypnúť a skontrolovať.

Pre ľudí v blízkosti antény platí medzinárodný limit. Pre verejnosť ho stanovuje
ICNIRP, Medzinárodná komisia pre ochranu pred neionizujúcim žiarením. Pri tejto
frekvencii je to
[4.3 wattu na meter štvorcový](https://www.icnirp.org/cms/upload/publications/ICNIRPrfgdl2020.pdf).
Vypočítali sme, koľko repeater dosiahne 1 m od svojej antény pri plnom
zákonnom výkone a nepretržitom vysielaní. Zostane pod 0.07 wattu na meter
štvorcový, teda pod 2% limitu. Tento výpočet je náš a vychádza zo zákonných
limitov uvedených vyššie.

## Čo sa môže pokaziť {#risks}

V skrinke môže byť lítiová batéria a poškodená lítiová batéria môže začať
horieť. Opýtaj sa, aká batéria je vnútri, ako je chránená a čo je pod
skrinkou.

Do antény na streche môže udrieť blesk. Každá krajina má vlastné pravidlá pre
uzemnenie, preto sa staviteľa opýtaj, ako dodrží tie vo tvojej krajine.

Repeater alebo práce na ňom môžu poškodiť tvoju budovu. Podľa zmluvy nižšie
takú škodu platí staviteľ. Opýtaj sa, či ju kryje jeho poistenie
zodpovednosti. Škodu na samotnom repeateri neplatíš ty, či ju spôsobilo
počasie, krádež alebo niekto iný.

Ak sa repeater stane nebezpečným, nemusíš čakať na staviteľa. Môžeš ho dať
hneď vypnúť alebo zložiť a staviteľovi to oznámiš.

## Súhlas a jeho ukončenie {#yes}

Najprv si over, či môžeš súhlas dať sám. Niekde treba na anténu povolenie,
napríklad na pamiatkovo chránenej budove: opýtaj sa na obecnom úrade. Ak budovu
prenajímaš alebo ju zdieľaš, musí súhlasiť aj jej vlastník alebo ostatní
vlastníci.

Súhlas ťa neviaže navždy. Zmluvu môžeš kedykoľvek písomne ukončiť a staviteľ
tiež. Staviteľ potom do dohodnutého počtu týždňov repeater odstráni a opraví,
čo po ňom zostalo. Ak budova dostane nového vlastníka alebo repeater prevezme
niekto iný, ty a staviteľ si to navzájom oznámite.

## Zmluva {#agreement}

Vzor nižšie to všetko zachytáva písomne. Skopíruj text do dokumentu, vyplň
prázdne riadky a zmeň, čo chceš. Vytlač 2 kópie, obe ich podpíšete a každý si
nechá 1.

Je to vzor, nie právna rada, a žiadny právnik ho nečítal. Zákon v tvojej
krajine môže vyžadovať viac. Pri veľkej budove alebo stožiari ho pred podpisom
daj prečítať právnikovi alebo svojej poisťovni.

**Zmluva o MeshCore repeateri**

- Vlastník budovy: meno, adresa, telefón, e-mail
- Staviteľ repeatera: meno, adresa, telefón, e-mail
- Miesto repeatera: adresa a miesto na budove
- Čo sa montuje: skrinka, anténa, panel, typ batérie, spôsob upevnenia

1. Vlastník dovoľuje staviteľovi umiestniť repeater na toto miesto bezplatne.
2. Repeater zostáva majetkom staviteľa, ktorý ho zaplatí, namontuje a
   udržiava.
3. Staviteľ udržiava repeater v zákonných limitoch pre rádiové zariadenia.
4. Staviteľ žiada o prístup aspoň ___ dní vopred. Kontakt pre prístup je
   ___.
5. Staviteľ nevŕta ani neupravuje budovu bez písomného súhlasu vlastníka.
6. Staviteľ uhradí škodu, ktorú repeater alebo práce na ňom spôsobia budove,
   ľuďom alebo ich majetku.
7. Vlastník sa nemusí o repeater starať a neplatí jeho poškodenie počasím,
   krádežou alebo inými osobami.
8. Vlastník alebo staviteľ môže túto zmluvu kedykoľvek písomne ukončiť.
   Staviteľ potom do ___ týždňov repeater odstráni a opraví, čo po ňom
   zostalo.
9. Ak je repeater nebezpečný, vlastník ho môže dať hneď vypnúť alebo zložiť
   a oznámi to staviteľovi.
10. Ak budova dostane nového vlastníka alebo repeater prevezme niekto iný,
    2 strany si to navzájom oznámia do ___ týždňov.

Dátum, miesto a podpisy oboch strán.
