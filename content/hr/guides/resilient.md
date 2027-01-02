---
title: Učini mesh otpornijim
lead: Je li mesh u tvojoj blizini spor ili pun smeća? Otkrij što to uzrokuje, uključi postavku repetitora koja to zaustavlja i javi svojoj lokalnoj grupi.
description: 'Poplave i spam na MeshCore meshu: kako prepoznati svaku vrstu, koja postavka repetitora pomaže, kako vidjeti poplavu i kako pronaći njezin izvor.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '24d9791e'
  seeded: '2026-12-18'
  fields: {title: '33ec7ac8', lead: '780da19b', description: '1826e5e8'}
  sections: ['68ca5d36', 'c4df52b3', 'e6451420', 'f4cc9cad', '85eed9f2', 'e9193e3e', 'a3cc1a5d', '3e3554f1', '036abbc7', 'f348e208']
  blocks: ['68ca5d36', 'c9cfbe6c', 'bcb31992', 'de7f60e4', '1fa88772', '3f7df4cf', '25f34d1d', 'c3c3ea52', 'ade4303a', 'ca345747', '2bcea703', '871a7661', '2690aacf', 'a4aec3a1', 'd6da27c6', 'e8405458', 'f9150ee6', '0a314e18', '4b03ccd5', 'ff5fffa6', '695adde7', 'eba5a5b5', '836e0bac', '3497c5e8', '71c78fa1', 'a56b38b3', '6a315252', '7c84dc56', '682e08e6', '258d7a27', '67ef8637', '53af1400', '0dbebf97', 'ac0dca3c', '2d049f37', '9f055f50', 'ae90facc']
---

Stižu li ti poruke kasno ili uopće ne stižu? Puni li se Public smećem? To je
poplava: više prometa nego što mesh može prenijeti, poslano greškom ili
namjerno. Pronađi u tablicama ispod ono što vidiš. U svakom retku piše koja
postavka to zaustavlja. Uključi je na svojem repetitoru, čvoru koji prosljeđuje
poruke. Zatim javi svojoj [lokalnoj grupi](/community/) da isto učine i
repetitori oko tebe. Svaki repetitor koji odbaci poplavu ostavlja vrijeme u
eteru svima ostalima.

## Poplave nastale greškom {#mistake}

Poplavu nastalu greškom stvara čvor čiji vlasnik ne zna da je uzrokuje. Prestaje
čim to sazna. U tablicama ispod advert je pozdrav koji čvor šalje da ga drugi
mogu pronaći.

Postavke u tablicama temelje se na onome što firmware radi. Nije svaka od njih
dosad zaustavila poplavu na stvarnom meshu.

{{< callout type="warning" >}}
Neke postavke na ovoj stranici zahtijevaju DMC firmware. Standardni **MeshCore** 1.19.0
ima regije, ograničenja skokova `flood.max.*`, otkrivanje petlji i radni
ciklus (duty cycle). Filtar paketa čine pravila kojima tvoj repetitor odbacuje
smeće. Njega donosi **DMC firmware** iz projekta
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Isto vrijedi za
ograničavanje prema radnom ciklusu i filtar za companion. Ova stranica prati
DMC 1.19.0.1 dev build od 5. prosinca 2026. (`99e4f96`). Na stranici
[filtar paketa](/guides/filter/#firmware) piše gdje ga možeš nabaviti.
{{< /callout >}}

| Što vidiš | Što je to | Što pomaže |
| --- | --- | --- |
| Zahtjevi repetitorima od jednog čvora, danju i noću, i mesh koji danima ostaje spor | Sustav za kućnu automatizaciju ili bot koji prečesto traži status od repetitora | `filter on`. Filtar paketa tada propušta 5 zahtjeva u minuti. Javi vlasniku. |
| Ista vrsta poruke na kanalu, svake minute | Bot koji prečesto objavljuje | [Blokiraj kanal](/guides/filter/#channel) ili [uspori pošiljatelja](/guides/filter/#sender). Javi vlasniku. |
| Nečitljive poruke na Public i drugim kanalima | Čvor s pokvarenim firmwareom ili pogrešnim radijskim postavkama | `filter malformed on` ih odbacuje na Public. Javi vlasniku. |
| Advert jednog čvora svakih nekoliko minuta | Čvor podešen da prečesto šalje adverte | `filter advert 24` propušta advert svakog čvora jednom dnevno. `set flood.max.advert 3` drži adverte unutar 3 skoka. |
| Poruke izdaleka, s regijama koje ne pripadaju ovamo | Most koji povezuje meshove preko interneta | `set flood.max.unscoped 1`, a svoj repetitor stavi samo u [regije koje opslužuje](/guides/settings/#traffic). |
| Ista poruka prolazi iznova i iznova, a ID tvojeg repetitora više je puta u njezinu putu | Repetitor koji mijenja pakete i prosljeđuje ih, pa kruže u petlji | Otkrivanje petlji zadano radi na `minimal`. `set loop.detect moderate` ranije odbacuje petlju. |

## Namjerne poplave {#purpose}

Neke poplave su spam: smeće koje netko namjerno šalje da zaguši mesh. Pošiljatelj
mijenja imena, ključeve i putanje, pa nijedno pojedinačno pravilo ne zaustavlja
poplavu.

| Što vidiš | Što je to | Što pomaže |
| --- | --- | --- |
| Mnogo novih čvorova s nasumičnim imenima, svaki s novim ključem | Lažni adverti | `filter rate 04 5 60` propušta 5 adverta u minuti. `filter advert` ne pomaže: svaki advert dolazi s [novog ključa](#forged). |
| Poruke s nečitljivim tekstom od izmišljenih pošiljatelja, često s datumom starijim od godinu dana | Spam na kanalima | `filter malformed on` ih odbacuje na Public. `filter age 60` odbacuje one sa starim datumom na Public i na [praćenim kanalima](/guides/filter/#settings). Odbacuje i one s datumom u budućnosti. |
| Do 200 izravnih poruka u minuti čvorovima koji ne postoje, a natrag ne stiže nijedna potvrda | Poplava izravnih poruka | `filter rate 02 5 60`. Tvoja aplikacija ne prikazuje te poruke, ali observer ih prikazuje. |
| Naleti zahtjeva od jednog čvora prema desecima drugih | Spam zahtjeva | Uz `filter on`, filtar paketa propušta 5 zahtjeva u minuti. |
| Poruka se vraća 10 do 20 minuta kasnije, s gotovo istim putem | Replay: ponovno poslana kopija | Repetitor pamti zadnjih 160 paketa koje je vidio. Na prometnom meshu kasnija kopija zato ponovno prolazi. `filter age` odbacuje grupnu poruku stariju od granice koju zadaš. |
| Poruke s kanala Public ponovno poslane pod izmišljenim pošiljateljem, ponekad sa starim datumom | Echo spam | `filter age 60`. `filter malformed on` odbacuje i datum koji odstupa više od tjedan dana. |
| Poruka svakih nekoliko sekundi na više kanala, svaki put s novim imenom, s običnim pitanjima | Val botova | `filter rate 05 10 60` i [blokiraj kanale](/guides/filter/#channel) koje tvoje područje ne koristi. Svako je ime novo, pa ga [pravila za pošiljatelje](#forged) ne hvataju. |

Na companionu, čvoru s kojeg šalješ poruke, ne podešavaš ništa protiv spama: postavke u ovom vodiču su za repetitore. Ne odgovaraj na spam, jer svaki odgovor troši vrijeme emitiranja svima oko tebe. Stranica Kanali na [MeshCore Analyzer](https://meshcore-analyzer.eu/) označava spam i ima gumb za njegovo skrivanje.

## Što je pomoglo {#worked}

Lokalne grupe zaustavile su poplave ovim koracima:

1. **Javi vlasniku.** Poplava nastala greškom prestaje čim njezin vlasnik sazna
   za nju. Pošalji mu prijateljsku poruku.
2. **Ne reagiraj na meshu.** Odgovor pokazuje spameru da spam djeluje.
3. **Zatraži promatrače.** Promatrač (observer) je čvor koji preko MQTT-a javlja
   svaki paket koji čuje. Što je više promatrača oko tebe, to ćeš prije vidjeti
   gdje poplava ulazi. Pretvori svoj repetitor u promatrača uz
   [MQTT na svojem promatraču](/guides/mqtt/).
4. **Pronađi izvor.** Promatrači smještaju pošiljatelja u neko područje. Zadnji
   kilometar ljudi prelaze pješice, s radiom u ruci. Pogledaj
   [Pronađi izvor](#source).
5. **Pokreni svoju lokalnu grupu.** Jedan repetitor s pravim postavkama pomaže.
   Poplavu zaustavljaju svi repetitori u području zajedno. Tvoja
   [lokalna grupa](/community/) potiče svakog vlasnika da uključi postavku.

## Izmišljeni pošiljatelji i putanje {#forged}

Ove dijelove paketa piše pošiljatelj i ništa ih ne provjerava:

- **Ime pošiljatelja.** U poruci na kanalu ime je dio teksta. Svatko tko ima
  ključ kanala može upisati bilo koje ime.
- **Početak putanje.** Svaki repetitor dodaje svoj ID na kraj putanje. Ništa ne
  provjerava ID-ove koji su već tamo, pa pošiljatelj može započeti putanju
  izmišljenima. Kraj putanje je stvaran.

{{< forged-path >}}

Zato `filter sender` i `filter path` zaustavljaju pošiljatelja samo dok ne promijeni
ime ili put. Ako dio imena ili teksta ostane isti, pravilo za taj dio i dalje
vrijedi: pogledaj
[Pošiljatelj koji mijenja ime](/guides/filter/#changing-name). [Blokada puta](/guides/filter/#path) odbacuje i
stvarni promet repetitora čiji je ID u njoj. Ograničenja brzine i skokova,
provjere starosti i neispravnih paketa, blokade kanala, regije i radni ciklus
i dalje rade.

## Postavke za svaku poplavu {#always}

Ove postavke pomažu svemu što se floodom širi kroz mesh:

- **Duty cycle na 10%.** Tvoj repetitor tada nikad ne odašilje više nego što
  zakon dopušta, što god stizalo. Više o tome piše u
  [vodiču za repetitore](/repeater-guide/#duty-cycle).
- **Regije i ograničenja skokova.** Regija je područje unutar kojeg poruka ostaje.
  Repetitor prosljeđuje samo poruke u regijama koje ima, a `flood.max.*` drži
  promet u blizini. Oboje je opisano u
  [Smanji promet](/guides/settings/#traffic).
- **Filtar paketa za prometan repetitor.**
  [Gotove postavke](/guides/filter/#busy) prepolovljuju grupne poruke i adverte.
  Prvo ih isprobaj u načinu [dry-run](/guides/filter/#dryrun): on samo broji što
  bi odbacio.
- **Companion filtar, u DMC firmwareu.** Tvoj companion, čvor s kojeg šalješ
  poruke, ne pušta smeće u tvoju aplikaciju. Skriva neispravne i stare poruke te
  poruke od repetitora ili pošiljatelja koje blokiraš, kao i one s blokiranom
  riječi. Pravilo za pošiljatelja ili riječ skriva poruku samo od tebe; drugi je
  i dalje primaju.

### Duty-cycle gating {#gate}

U DMC firmwareu tvoj repetitor može dati prednost vlastitoj regiji kad postane
opterećen. Čim je odašiljao više od 35% zadnje minute, prestaje prosljeđivati
poruke bez regije. Ako ostane opterećen, zatim odbacuje najširu regiju, razinu po
razinu. Njegova vlastita regija uvijek prolazi. Gating radi samo s regijama
postavljenima na tvojem repetitoru. Uključi ga i provjeri:

```text
set dc.gate on
get dc.gate.status
```

{{< dc-gate >}}

Ono što odbacuje ne vidi se u `filter stats`. Kad se repetitor ponovno smiri,
regije se vraćaju, najprije najuža. To počinje ispod 25%: prag od 35% minus
razmak od 10. Promijeni ih naredbama `set dc.gate.thresh` i `set dc.gate.hyst`.
Drži razmak ispod praga, inače se regije nikad ne vrate. Na podpojasu od 1%
bolje odgovara prag od 10 do 15.

## Kako vidjeti poplavu {#see}

Tvoja aplikacija prikazuje samo ono što stigne do tebe. Poplavu izravnih poruka
prema nepostojećim čvorovima čuje samo promatrač. Svaki promatrač javlja promet
[MeshCore Analyzeru](https://meshcore-analyzer.eu/), gdje ga svatko može vidjeti.
Pretvori svoj repetitor u promatrača uz
[MQTT na svojem promatraču](/guides/mqtt/).

Na Analyzeru pogledaj svaku kopiju jednog paketa. Njegova putanja obično pokazuje
odakle je došao. Pošiljatelj poplave može započeti putanju
[izmišljenim ID-ovima](#forged), pa ti njezini prvi ID-ovi ne govore ništa. No
svaka kopija nosi isti izmišljeni početak. Kopija s najkraćom putanjom prošla je
najmanje stvarnih repetitora, pa je čuta najbliže pošiljatelju.

{{< copies >}}

U Nizozemskoj [MC Spam Detector](https://mc-spamdetector.nl/) pokazuje
je li flood upravo u tijeku i navodi one ranije.

Na tvojem repetitoru `filter stats` pokazuje što je filtar paketa odbacio.
`filter stats top` pokazuje prvi bajt ID-ova čvorova koji stoje iza većine
odbacivanja. Taj bajt dijele mnogi čvorovi, pa on sužava potragu, ali ne otkriva
pošiljatelja.

## Pronađi izvor {#source}

Kad se poplava stalno vraća:

1. **Prati putanje.** Čitaj putanju od kraja: zadnji ID-ovi su repetitori kroz
   koje je poplava prošla. Najraniji stvarni repetitor nalazi se blizu izvora;
   ID-ovi ispred njega mogu biti [izmišljeni](#forged).
2. **Suzi područje.** Više promatrača koji čuju isti paket smješta pošiljatelja u
   neko područje. [Localizer](https://meshcore-analyzer.eu/#localizer)
   izračunava područje na temelju repetitora koji su čuli paket.
3. **Prijeđi zadnji kilometar pješice.** Repetitori čuju izvor samo na rubu svojeg
   dometa, pa zadnji dio ljudi prelaze pješice.
   [Mesh-Hunter](https://mesh-hunter.eu/) se povezuje s tvojim companionom i uz tvoj
   GPS položaj bilježi svaki paket koji čuje. Više ljudi koji hodaju istodobno
   pronaći će izvor prije.
4. **Javi svojoj [lokalnoj grupi](/community/).** Oni vide veći dio mesha, odlučuju
   što dalje i kontaktiraju onoga tko namjerno stvara poplavu.

## Dodaj ono što si vidio {#add}

Je li te pogodila poplava koje nema u ovim tablicama? Je li neka postavka
zaustavila poplavu? Javi nam na [Discord](https://discord.meshcore-info.eu/): što
si vidio i što si uključio. Dodajemo to na stranicu.
