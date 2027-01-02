---
title: Urob sieť odolnou
lead: Je sieť vo tvojom okolí pomalá alebo plná smetí? Zisti príčinu, zapni na repeateri nastavenie, ktoré ju zastaví, a povedz to svojej miestnej skupine.
description: 'Záplavy a spam v sieti MeshCore: ako rozpoznáš jednotlivé druhy, ktoré nastavenie repeatera pomáha, ako záplavu uvidíš a ako nájdeš jej zdroj.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '24d9791e'
  seeded: '2026-12-18'
  fields: {title: '33ec7ac8', lead: '780da19b', description: '1826e5e8'}
  sections: ['68ca5d36', 'c4df52b3', 'e6451420', 'f4cc9cad', '85eed9f2', 'e9193e3e', 'a3cc1a5d', '3e3554f1', '036abbc7', 'f348e208']
  blocks: ['68ca5d36', 'c9cfbe6c', 'bcb31992', 'de7f60e4', '1fa88772', '3f7df4cf', '25f34d1d', 'c3c3ea52', 'ade4303a', 'ca345747', '2bcea703', '871a7661', '2690aacf', 'a4aec3a1', 'd6da27c6', 'e8405458', 'f9150ee6', '0a314e18', '4b03ccd5', 'ff5fffa6', '695adde7', 'eba5a5b5', '836e0bac', '3497c5e8', '71c78fa1', 'a56b38b3', '6a315252', '7c84dc56', '682e08e6', '258d7a27', '67ef8637', '53af1400', '0dbebf97', 'ac0dca3c', '2d049f37', '9f055f50', 'ae90facc']
---

Prichádzajú správy neskoro alebo vôbec nie? Plní sa Public smeťami? To je
záplava: viac prevádzky, než sieť unesie, či už omylom, alebo zámerne.
Nájdi v tabuľkách nižšie to, čo vidíš. Každý riadok uvádza nastavenie,
ktoré to zastaví. Zapni ho na svojom repeateri, teda uzle, ktorý posúva
správy ďalej. Potom to povedz svojej [miestnej skupine](/community/), aby
to isté urobili aj repeatery okolo teba. Každý repeater, ktorý záplavu
zahodí, uvoľní vysielací čas pre všetkých ostatných.

## Záplavy omylom {#mistake}

Záplava omylom pochádza z uzla, ktorého majiteľ nevie, že ju spôsobuje. Skončí,
keď sa to dozvie. Advert v tabuľkách nižšie je pozdrav, ktorým sa uzol ohlasuje,
aby ho ostatní našli.

Nastavenia v tabuľkách vychádzajú z toho, čo robí firmvér. Nie každé z nich
už zastavilo záplavu v skutočnej sieti.

{{< callout type="warning" >}}
Niektoré nastavenia na tejto stránke potrebujú firmvér DMC. Štandardný **MeshCore** 1.19.0
má regióny, limity hopov `flood.max.*`, detekciu slučiek a pracovný
cyklus. Filter paketov, teda pravidlá, ktorými tvoj repeater zahadzuje smeti, je súčasťou
**firmvéru DMC** od
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). To isté platí
pre obmedzovanie podľa pracovného cyklu a filter companionu. Táto stránka vychádza z vývojovej
zostavy DMC 1.19.0.1 z 5. decembra 2026 (`99e4f96`). Stránka
[filter paketov](/guides/filter/#firmware) uvádza, kde ju získaš.
{{< /callout >}}

| Čo vidíš | Čo to je | Čo pomôže |
| --- | --- | --- |
| Požiadavky na repeatery od jedného uzla, vo dne v noci, a mesh, ktorý zostáva pomalý celé dni | Systém domácej automatizácie alebo bot, ktorý sa repeaterov pýta na stav príliš často | `filter on`. Filter paketov potom prepustí 5 požiadaviek za minútu. Povedz to majiteľovi. |
| Rovnaký druh správy na kanáli, každú minútu | Bot, ktorý posiela správy príliš často | [Zablokuj kanál](/guides/filter/#channel) alebo [spomaľ odosielateľa](/guides/filter/#sender). Povedz to majiteľovi. |
| Nečitateľné správy na Public a iných kanáloch | Uzol s pokazeným firmvérom alebo nesprávnymi nastaveniami rádia | `filter malformed on` ich na Public zahodí. Povedz to majiteľovi. |
| Advert jedného uzla každých pár minút | Uzol nastavený tak, aby posielal adverty príliš často | `filter advert 24` prepustí advert každého uzla raz za deň. `set flood.max.advert 3` udrží adverty v rámci 3 hopov. |
| Správy zďaleka, s regiónmi, ktoré sem nepatria | Most, ktorý spája mesh siete cez internet | `set flood.max.unscoped 1` a zaraď svoj repeater len do [regiónov, ktoré obsluhuje](/guides/settings/#traffic). |
| Tá istá správa prechádza znova a znova a ID tvojho repeatera je v jej ceste viackrát | Repeater, ktorý mení pakety a posúva ich ďalej, takže krúžia v slučke | Detekcia slučiek beží predvolene na `minimal`. `set loop.detect moderate` zahodí slučku skôr. |

## Zámerné záplavy {#purpose}

Niektoré záplavy sú spam: smeti, ktoré niekto posiela zámerne, aby upchal
sieť. Odosielateľ mení mená, kľúče a cesty, preto záplavu žiadne pravidlo
samo osebe nezastaví.

| Čo vidíš | Čo to je | Čo pomôže |
| --- | --- | --- |
| Veľa nových uzlov s náhodnými menami, každý s novým kľúčom | Falošné adverty | `filter rate 04 5 60` prepustí 5 advertov za minútu. `filter advert` nepomôže: každý advert prichádza z [nového kľúča](#forged). |
| Správy s nečitateľným textom od vymyslených odosielateľov, často s dátumom spred viac ako roka | Spam na kanáli | `filter malformed on` ich na Public zahodí. `filter age 60` zahodí tie so starým dátumom na Public a na [sledovaných kanáloch](/guides/filter/#settings), a aj tie s dátumom v budúcnosti. |
| Až 200 priamych správ za minútu uzlom, ktoré neexistujú, a žiadne potvrdenia späť | Záplava priamych správ | `filter rate 02 5 60`. Tvoja aplikácia tieto správy neukáže, observer áno. |
| Nárazy požiadaviek od jedného uzla na desiatky iných | Spam požiadaviek | S `filter on` prepustí filter paketov 5 požiadaviek za minútu. |
| Správa sa vráti o 10 až 20 minút neskôr, s takmer rovnakou cestou | Replay: kópia poslaná znova | Repeater si pamätá posledných 160 paketov, ktoré videl, preto na vyťaženom meshi neskoršia kópia znova prejde. `filter age` zahodí skupinovú správu staršiu, než povolíš. |
| Správy z Public znova poslané od vymysleného odosielateľa, niekedy so starým dátumom | Echo spam | `filter age 60`. `filter malformed on` zahodí aj správy s dátumom posunutým o viac ako týždeň. |
| Správa každých pár sekúnd na viacerých kanáloch, zakaždým od nového mena, s bežnými otázkami | Vlna botov | `filter rate 05 10 60` a [zablokuj kanály](/guides/filter/#channel), ktoré tvoja oblasť nepoužíva. Každé meno je nové, preto ich [pravidlá pre odosielateľov](#forged) nezachytia. |

Na companione, teda uzle, z ktorého píšeš, proti spamu nič nenastavuješ: nastavenia v tomto návode sú pre repeatery. Na spam neodpovedaj, lebo každá odpoveď uberá vysielací čas všetkým okolo teba. Stránka Kanály v [MeshCore Analyzer](https://meshcore-analyzer.eu/) spam označuje a má tlačidlo, ktorým ho skryješ.

## Čo zafungovalo {#worked}

Miestne skupiny zastavili záplavy týmito krokmi:

1. **Povedz to majiteľovi.** Záplava omylom skončí, keď sa o nej majiteľ
   dozvie. Pošli mu priateľskú správu.
2. **Nereaguj v sieti.** Odpoveď ukáže spamerovi, že jeho spam funguje.
3. **Požiadaj o observery.** Observer je uzol, ktorý cez MQTT hlási každý
   paket, ktorý počuje. Čím viac observerov je okolo teba, tým skôr uvidíš,
   kde záplava vstupuje do siete. Urob zo svojho repeatera observer pomocou
   [MQTT na observeri](/guides/mqtt/).
4. **Nájdi zdroj.** Observery určia oblasť, v ktorej je odosielateľ.
   Posledný kilometer musia ľudia prejsť pešo s rádiom. Pozri si časť
   [Nájdi zdroj](#source).
5. **Rozhýb svoju miestnu skupinu.** Jeden repeater so správnymi nastaveniami
   pomáha. Všetky repeatery v oblasti spolu záplavu zastavia. Tvoja
   [miestna skupina](/community/) zariadi, aby si nastavenie zapol každý
   majiteľ.

## Vymyslení odosielatelia a cesty {#forged}

Tieto časti paketu píše odosielateľ a nič ich nekontroluje:

- **Meno odosielateľa.** V správe na kanáli je meno súčasťou textu. Každý,
  kto má kľúč kanála, môže napísať akékoľvek meno.
- **Začiatok cesty.** Každý repeater pridá na koniec cesty svoje ID. ID,
  ktoré tam už boli, nič nekontroluje, takže odosielateľ môže cestu začať
  vymyslenými ID. Koniec cesty je skutočný.

{{< forged-path >}}

Preto `filter sender` a `filter path` zastavia odosielateľa len dovtedy, kým nezmení
meno alebo cestu. Keď časť mena alebo textu zostáva rovnaká, pravidlo
na túto časť stále platí: pozri si
[Odosielateľ, ktorý mení meno](/guides/filter/#changing-name). [Blokovanie cesty](/guides/filter/#path) zahodí aj
skutočnú prevádzku repeatera, ktorého ID obsahuje. Limity rýchlosti, limity hopov,
kontroly veku a poškodených správ, blokovanie kanálov, regióny a pracovný cyklus
fungujú ďalej.

## Nastavenia pre každú záplavu {#always}

Tieto nastavenia pomáhajú všetkému, čo sa šíri cez mesh ako flood:

- **Duty cycle na 10%.** Tvoj repeater potom nikdy nevysiela viac, než dovoľuje
  zákon, nech prichádza čokoľvek. Viac nájdeš v
  [príručke k repeateru](/repeater-guide/#duty-cycle).
- **Regióny a limity skokov.** Región je oblasť, v ktorej správa zostáva.
  Repeater posúva ďalej len správy v regiónoch, ktoré má nastavené, a
  `flood.max.*` drží prevádzku nablízku. Oboje nájdeš v časti
  [Obmedz prevádzku](/guides/settings/#traffic).
- **Paketový filter pre rušný repeater.**
  [Pripravené nastavenia](/guides/filter/#busy) znížia počet skupinových správ
  a advertov na polovicu. Najprv ich vyskúšaj v režime
  [dry-run](/guides/filter/#dryrun): ten len počíta, čo by zahodil.
- **Filter companionu vo firmvéri DMC.** Tvoj companion, teda uzol, z ktorého
  posielaš správy, drží smeti mimo tvojej aplikácie. Skryje poškodené a staré
  správy aj správy od repeatera, odosielateľa alebo so slovom, ktoré
  zablokuješ. Pravidlo pre odosielateľa alebo slovo skryje správu len tebe,
  ostatní ju dostanú aj tak.

### Duty-cycle gating {#gate}

Vo firmvéri DMC môže tvoj repeater pri veľkej záťaži uprednostniť vlastný
región. Keď vysielal viac ako 35% poslednej minúty, prestane posúvať správy
bez regiónu. Ak záťaž trvá, zahodí ako ďalší najširší región, vždy po jednej
úrovni. Vlastný región prejde vždy. Funguje to len vtedy, keď máš na repeateri
nastavené regióny. Zapni to a skontroluj:

```text
set dc.gate on
get dc.gate.status
```

{{< dc-gate >}}

To, čo zahodí, sa v `filter stats` neukáže. Keď je repeater znova tichý,
regióny sa vrátia, najprv tie najvnútornejšie. Začne to pod 25 %: prah
35 % mínus rezerva 10. Prah a rezervu zmeníš pomocou `set dc.gate.thresh`
a `set dc.gate.hyst`. Rezervu drž pod prahom, inak sa regióny
nikdy nevrátia. Na podpásme s 1 % sa lepšie hodí prah 10 až 15.

## Ako uvidíš záplavu {#see}

Tvoja aplikácia ukazuje len to, čo sa dostane k tebe. Záplavu priamych správ
pre uzly, ktoré neexistujú, počuje len observer. Každý observer posiela hlásenia
do [MeshCore Analyzera](https://meshcore-analyzer.eu/), kde ich môže vidieť
každý. Urob zo svojho repeatera observer pomocou
[MQTT na observeri](/guides/mqtt/).

V Analyzeri si pozri všetky kópie jedného paketu. Jeho cesta zvyčajne ukáže,
odkiaľ prišiel. Odosielateľ záplavy môže cestu začať [vymyslenými ID](#forged),
takže prvé ID ti nič nepovedia. Každá kópia však nesie ten istý vymyslený
začiatok. Kópia s najkratšou cestou prešla cez najmenej skutočných repeaterov,
takže ju niekto počul najbližšie k odosielateľovi.

{{< copies >}}

V Holandsku [MC Spam Detector](https://mc-spamdetector.nl/) ukazuje,
či práve prebieha flood, a vypisuje aj tie predchádzajúce.

Na svojom repeateri uvidíš cez `filter stats`, čo paketový filter zahodil.
`filter stats top` ukáže prvý bajt ID uzlov, ktoré stoja za väčšinou
zahodených paketov. Tento bajt má veľa uzlov, takže hľadanie zúži, ale
odosielateľa neurčí.

## Nájdi zdroj {#source}

Keď sa záplava stále vracia:

1. **Sleduj cesty.** Cestu čítaj od konca: posledné ID patria repeaterom,
   ktorými záplava prešla. Prvé skutočné ID je blízko zdroja. ID pred
   ním môžu byť [vymyslené](#forged).
2. **Zúž oblasť.** Viacero observerov, ktoré počujú ten istý paket, určí
   oblasť, v ktorej je odosielateľ.
   [Localizer](https://meshcore-analyzer.eu/#localizer) ju vypočíta z
   repeaterov, ktoré paket počuli.
3. **Prejdi posledný kilometer pešo.** Repeatery počujú zdroj len na hranici
   svojho dosahu, preto poslednú časť musia ľudia prejsť pešo.
   [Mesh-Hunter](https://mesh-hunter.eu/) sa spáruje s tvojím companionom a
   každý paket, ktorý počuje, zaznamená s tvojou GPS polohou. Keď ide naraz
   viac ľudí, nájdu zdroj skôr.
4. **Povedz to svojej [miestnej skupine](/community/).** Vidí väčšiu časť
   siete, rozhoduje, čo bude ďalej, a kontaktuje toho, kto zaplavuje sieť
   zámerne.

## Doplň, čo si videl {#add}

Zasiahla ťa záplava, ktorá v týchto tabuľkách nie je? Zastavilo niektoré
nastavenie záplavu? Napíš nám na [Discord](https://discord.meshcore-info.eu/),
čo si videl a čo si zapol. Doplníme to na stránku.
