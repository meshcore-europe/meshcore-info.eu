---
title: Čo je MeshCore?
lead: MeshCore posiela textové správy rádiom, od uzla k uzlu. Funguje bez internetu a bez predplatného.
description: MeshCore posiela textové správy cez LoRa rádio, z uzla na uzol, bez internetu a bez predplatného. Druhy uzlov, smerovanie, šifrovanie a pásmo 868 MHz.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '12801d33'
  seeded: '2026-12-25'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', '8bcb0f35', 'efbcc998', 'ed7ee065', '99466d49', '179c1163', 'e6b1bf13']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '29800589', '62e5cecb', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', '4c1e2720', 'da56063f', 'fad1588e', '52e0859f', '446e9527', 'aabff6fd', '10998bc8', 'ba7c6c43', 'a51c9c99', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '10d44ee6', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc']
---

MeshCore je bezplatný softvér pre malé LoRa rádiá. LoRa je rádiová technológia, ktorá posiela malé množstvá dát na veľké vzdialenosti pri veľmi nízkej spotrebe. Rádio s MeshCore sa volá *uzol*. Spáruješ ho s aplikáciou v telefóne alebo notebooku, alebo použiješ jeho vlastnú obrazovku a klávesnicu. Potom ním posielaš text ľuďom, ktorí sú kilometre ďaleko. Medzi vami nie je žiadny vysielač, router ani poskytovateľ.

Softvér má otvorený zdrojový kód. Vyvíja sa v repozitári
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) pod licenciou MIT.

## Čo MeshCore nie je {#not}

Začínaš s rádiom? Toto ľudia od MeshCore najčastejšie očakávajú, no MeshCore to nerobí.

- **Nie je to internet ani telefón.** MeshCore posiela krátke textové správy,
  zhruba také dlhé ako SMS v tvojom telefóne. Žiadny hlas, fotky, video
  ani webové stránky. Bežné telefónne číslo cez neho nezastihneš.
- **Nie je to záchranná služba.** Žiadna záchranná služba nesľubuje, že
  bude mesh počúvať. Vieme, že mesh môže fungovať. Či funguje v núdzi,
  nevie nikto.
- **Nie je to okamžité a nefunguje to všade.** Správa skáče z rádia na rádio
  a môže trvať pár sekúnd, alebo nedôjde vôbec. Či prejde, závisí od repeaterov
  okolo teba, od výšky, budov a tvojej antény. Malé rádio v interiéri
  často nedosiahne nikoho. Repeater na streche má dosah na kilometre.
- **Nie je to služba, ktorú pre teba niekto prevádzkuje.** Nie je tu
  poskytovateľ, helpdesk ani sľub pokrytia. Mesh existuje tam, kde ľudia
  z komunity postavili repeatery.
- **Nie všetko je v ňom súkromné.** Priame správy sú šifrované. Kanál Public
  a hashtag kanály si však môže prečítať ktokoľvek. Meno tvojho uzla
  a zdieľanú polohu vidí každý v dosahu.
  [Observery](/network/) hlásia, čo počujú, na verejné mapy.
  [Časť o šifrovaní](#encryption) vysvetľuje, čo zostane súkromné.
- **Nie je to neobmedzené.** Všetci v oblasti zdieľajú jeden rádiový kanál.
  Pravidlá pre [pásmo 868 MHz](#band) obmedzujú, ako dlho smie každé rádio
  vysielať. Každá správa berie vysielací čas všetkým ostatným. Boty, časté
  adverty a testovacie správy preto spomaľujú mesh pre všetkých.
- **Nie je to Meshtastic.** Meshtastic je iný systém, ktorý beží na
  takmer rovnakých doskách. Oba systémy spolu nedokážu komunikovať.

## Sieť mesh za minútu {#mesh}

Jedno LoRa rádio dosiahne v meste niekoľko kilometrov, z kopca alebo strechy oveľa ďalej. Aby sa správy dostali ešte ďalej, rádiá si ich navzájom odovzdávajú: to je *mesh*, teda sieť. V MeshCore správy odovzdávajú rádiá nazývané *repeatery*. Keď repeater zachytí správu, odvysiela ju znova, takže správa môže prejsť celým regiónom.

Sieť nikto nevlastní. Každý uzol a každý repeater patrí niekomu z komunity. Sieť siaha tak ďaleko, kam dosiahnu ich repeatery.

## Druhy uzlov {#roles}

Druh uzla si vyberáš, keď naň inštaluješ MeshCore. Tvoj prvý uzol je companion. Okrem 3 nižšie existuje aj senzorový uzol, ktorý meria rôzne veci: pozri, [na čo ho ľudia používajú](#uses).

**Companion.** Tvoje vlastné rádio. Cez Bluetooth alebo USB ho spáruješ s aplikáciou MeshCore v telefóne alebo notebooku. Niektoré majú vlastný displej a klávesnicu. V aplikácii čítaš a píšeš. Companion uchováva tvoje kontakty a kanály a tiež správy, ktoré prišli, kým aplikácia nebola pripojená. Správy pre ostatných companion neodovzdáva.

**Repeater.** Rádio umiestnené vysoko, ktoré odovzdáva správy pre všetkých. Väčšina repeaterov beží na solárnu energiu. Vlastný potrebuješ len tam, kam sieť ešte nedosahuje. Nemá vlastnú aplikáciu. Nastavíš ho cez USB alebo sa prihlásiš heslom a spravuješ ho cez rádio. Postup nájdeš v [príručke k repeateru](/repeater-guide/).

**Room server.** Malá nástenka so správami v sieti. Po prihlásení dostaneš príspevky, ktoré ti ušli mimo dosahu, najviac posledných 32. Room server ich drží len v pamäti, takže reštart alebo výpadok napájania ich vymaže. Miestna skupina ho používa na oznamy.

## Ako si správa nájde cestu {#routing}

Každý uzol má tajný kľúč a verejný kľúč. Verejný kľúč je jeho identita. Uzol sa ohlasuje *advertom*: podpísaným paketom s názvom uzla a, ak chceš, aj s jeho polohou. Niekto sa objaví v tvojich kontaktoch, keď k tebe dorazí jeden z jeho advertov alebo keď naskenuješ jeho QR kód. V aplikácii je tlačidlo na odoslanie tvojho vlastného advertu.

Tvoja prvá správa pre kontakt odíde ako *flood*. Každý repeater, ktorý
ju zachytí, ju raz pošle ďalej a pridá k nej svoje krátke ID. Odpoveď
prinesie tento zoznam ID späť. Odvtedy idú tvoje správy pre tento kontakt
zaznamenanou cestou a vysielajú len repeatery na nej. Keď sa cesta
preruší, aplikácia znova pošle flood. Každý smer má vlastnú cestu, takže
tvoje správy a odpovede môžu prechádzať cez rôzne repeatery.

Príjemca potvrdí každú priamu správu a tvoja aplikácia ju potom označí ako doručenú. Niekedy sa cestou späť stratí len potvrdenie. Druhý človek už tvoju správu prečítal, kým tvoja aplikácia ešte čaká.

Správy do kanála nemajú jednu adresu, preto vždy idú ako flood. Nikto
ich nepotvrdzuje: nevidíš, kto správu dostal, a uzol mimo dosahu o ňu
príde natrvalo. Príspevky na neskôr uchováva len [room server](#roles).

Repeatery si pamätajú, čo nedávno poslali ďalej, a kópie, ktoré prídu znova inou trasou, zahodia. Správa môže prejsť cez najviac 64 repeaterov. Ak predvoľba používa 2-bajtové ID, je to najviac 32.

## Ako ďaleko sa správa dostane {#reach}

Observery sú uzly, ktoré hlásia, čo počujú, na [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Ich hlásenia ukazujú, ako ďaleko sa správy dostanú v praxi. Tieto čísla sú z 25. decembra 2026.

Observery počuli za 24 hodín približne 590 000 rôznych paketov z 38 krajín. Len v kanáli Public písali ľudia v týždni predtým 7500 až 9500 správ denne.

Väčšina spojení je krátka. Viac ako polovica spojení medzi 2 uzlami je kratšia ako 20 km a 9 z 10 je kratších ako 100 km. Najdlhšie spojenie z Holandska, ktoré funguje oboma smermi, siaha 149 km až do Nemecka.

Väčšina paketov dorazí po niekoľkých hopoch. Hop je jeden krok od jedného repeatera k ďalšiemu. Polovicu všetkých advertov počuť do 4 hopov a 9 z 10 do 8.

Dosiahneš teda svoje mesto a svoj región a niekedy aj susednú krajinu. S druhým koncom Európy si nepíšeš a je to zámer: [regióny](/guides/settings/) držia správy lokálne, takže vysielací čas ostáva ľuďom nablízku.

## Šifrovanie a súkromie {#encryption}

Tvoje priame správy sú šifrované end-to-end: čítať ich môžeš len ty a druhá osoba. Repeater vidí adresáta paketu len ako 1-bajtovú nápovedu.

Kanály sú šifrované zdieľaným kľúčom, takže to, kto ich môže čítať, závisí od toho, kto má tento kľúč:

- **Public** je nastavený na každom companione. Jeho kľúč je zverejnený, takže ho môže čítať ktokoľvek.
- **Hashtagové kanály**, napríklad `#utrecht`, odvodzujú svoj kľúč z názvu. Pripojiť sa môže každý, kto názov pozná, preto ich tiež ber ako verejné.
- **Súkromné kanály** používajú náhodný kľúč, ktorý zdieľaš ty, napríklad ako QR kód.

Meno odosielateľa v správe do kanála je obyčajný text. Nikto ho nekontroluje, takže
ktokoľvek s kľúčom môže písať pod akýmkoľvek menom. Priamu správu podpisuje
odosielateľ svojím kľúčom, takže tam vieš, kto ju napísal.

Adverty sú podpísané, ale nie šifrované. Názov tvojho uzla a jeho polohu, ak ju zdieľaš, vidí každý v dosahu. Vyber si názov, ktorý neprezradí viac, než chceš.

## Pásmo 868 MHz v Európe {#band}

V Európe používa MeshCore malú časť pásma 868 MHz, ktorú môže každý používať bez licencie. *Predvoľba* je hotová sada rádiových hodnôt. Európska, EU/UK (Narrow), používa 869.618 MHz s kanálom 62.5 kHz. Leží v podpásme 869.40-869.65 MHz, ktoré povoľuje až 500 mW e.r.p. Zariadenie tam smie vysielať najviac 10% času. [Právna časť návodu k repeaterom](/repeater-guide/#legal) uvádza podrobnosti a limity podľa krajín.

Všetci v oblasti používajú rovnakú predvoľbu, inak sa ich rádiá navzájom nepočujú. Niektoré krajiny a regióny používajú variant: tvoja [miestna skupina](/community/) vie, ktorý.

## Na čo to ľudia používajú {#uses}

- Zostaneš v spojení na túrach, na mori a na festivaloch, kde je mobilná sieť
  preťažená alebo chýba. Funguje to aj
  [bez repeatera](/guides/without-a-repeater/).
- Záložný kanál pre rodinu alebo susedov, keď vypadne elektrina alebo mobilné
  siete. 28. apríla 2025 prišli Španielsko a Portugalsko o elektrinu, miestami
  až na 20 hodín. Návod [Keď elektrina vypadne na celé dni](/guides/power-cut/)
  ukazuje, čo si nastaviť vopred.
- Záloha pre miestne úrady, keď zlyhajú ich bežné siete. V Amsterdame to
  [Waag a mesto](https://waag.org/en/project/nodenet/) testovali od decembra 2025
  do mája 2026 s 30 uzlami MeshCore, ktoré mali obyvatelia doma.
  V Drenthe [bezpečnostný región a 2 firmy](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/)
  umiestnili repeater na televíznu vežu v Hoogersmilde, aby to otestovali.
- Miestny chat na rádiách, ktoré ľudia sami vlastnia.
- Spojenie pre pátrací a záchranný tím tam, kde nie je mobilná sieť.
  MeshCore SAR, komunitná aplikácia v časti [Projekty](/projects/), pridáva mapy
  a zdieľané polohy.
- Kontrola vzdialeného miesta z domu. Repeatery a senzorové uzly ti na požiadanie
  pošlú napätie batérie a ďalšie hodnoty.
- Sledovanie senzora. Na senzorovom uzle beží firmvér MeshCore určený na meranie.
  Uchováva históriu napätia svojej batérie. Keď sa prihlásiš ako admin, upozorní ťa
  na slabú batériu. Upozornenia na iné hodnoty si pridáš vlastným kódom.
- Zapínanie a vypínanie vzdialeného zariadenia, napríklad čerpadla. To si pridáš
  do senzorového firmvéru vlastným kódom.
- Experimentovanie s rádiom, anténami, solárnou energiou a softvérom
  s otvoreným zdrojovým kódom.

Niektoré úrady budujú alebo testujú záložné riešenie postavené na MeshCore. Tieto príklady sme overili
v novembri 2026.

- Cyklón Gabrielle prerušil všetku komunikáciu v Tairāwhiti na Novom Zélande. V
  septembri 2025 krízové riadenie regiónu uviedlo MeshCore ako
  [jeden z najmenej 6 záložných spôsobov komunikácie](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Zároveň budovalo solárne repeatery ako chrbticu siete.
- Nemecký okres Bad Kissingen
  [buduje textovú sieť postavenú na MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  pre úrady, záchranné zložky a kritické objekty. Ako prvé sa pripoja
  hasičské stanice.
- Mestské zastupiteľstvo v holandskom Hilversume
  [odhlasovalo pomerom 34 ku 1 skúšobnú prevádzku](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  s repeaterom na veži radnice. Mesto
  [ju vyhodnotí na jeseň 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 holandské bezpečnostné regióny, ktoré organizujú reakciu na krízu,
  experimentujú s MeshCore:
  [Južný Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  a [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Podľa Drenthe je priskoro povedať, ako alebo kedy by ho mohli použiť.
- V Dalfsene, tiež v Holandsku, dobrovoľníci
  [vedú pilotný projekt spolu s obcami](https://noodnetoverijssel.nl/).
  Na prvom mieste používajú hlasové rádio a MeshCore ako druhú vrstvu na text.

Či mesh v tvojom okolí funguje v núdzi, nevie nikto.
