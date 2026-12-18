---
title: Kad struje nema danima
lead: MeshCore radi bez interneta i bez struje iz mreže, ali samo ako ga postaviš prije nestanka struje. Što trebaš pripremiti sada i kako koristiti mesh dok struje nema.
description: 'Pripremi MeshCore za dugi nestanak struje: napuni i isprobaj svoj companion, saznaj kanal svoje lokalne grupe, održi repetitor na bateriji ili suncu i šalji manje dok struje nema.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Companion i repetitor na bateriji prenose poruke i kad nestane struje i
interneta. To radi samo ako sve postaviš unaprijed. Za vrijeme nestanka
struje ne možeš preuzeti aplikaciju, potražiti kanal ni kupiti pločicu.
Ova stranica opisuje MeshCore firmware 1.19.0.

{{< callout type="warning" >}}
MeshCore nije hitna služba. U opasnosti nazovi 112. Nitko ne zna hoće li
mesh u tvojoj blizini prenijeti poruku u krizi. To ovisi o repetitorima oko
tebe, njihovim baterijama i prometu.
{{< /callout >}}

## Prije nestanka struje {#before}

- **Postavi svoj companion sada.** Companion je čvor s kojeg šalješ poruke,
  uparen s tvojim mobitelom. Aplikacija MeshCore s njim komunicira preko
  Bluetootha, bez interneta. Već danas flashaj firmware, upari uređaj i
  postavi [preset](/guides/settings/) za svoje područje.
- **Spremi kontakte i kanale.** Dodaj kao kontakte ljude do kojih želiš
  doći i pridruži se lokalnim kanalima. Dok struje nema, nema ni web
  stranice na kojoj ih možeš potražiti.
- **Dogovori kanal s ukućanima.** Odaberi jedan kanal i vrijeme za
  provjeru, na primjer svaki puni sat. Zapiši to na papir.
- **Upoznaj svoju lokalnu grupu.** Tvoja [lokalna grupa](/community/) zna
  koji repetitori imaju baterije i možda za to vodi kanal. Pitaj sada.
- **Puni i drži napunjeno.** Imaj pri ruci prijenosnu bateriju za mobitel i
  za companion i napuni oboje svaki mjesec. Provjeri koliko dugo tvoj
  companion radi na jednom punjenju.
- **Isprobaj.** Jednom mjesečno pošalji poruku nekome nekoliko ulica dalje.
  Tako ćeš znati da radi prije nego što ti zatreba.

## Tvoj repetitor {#repeater}

Repetitor prosljeđuje poruke za sve. Ako radi na struji iz mreže, ugasi se
kad nestane struje. Da bi nastavio raditi:

- **Daj mu bateriju.** Planiraj barem 5 do 7 dana bez sunca. U
  [vodiču za repetitor](/repeater-guide/#power) piše kako izmjeriti
  potrošnju i odrediti veličinu baterije i panela.
- **Uključi štednju energije.** Uz `powersaving on` repetitor spava između
  paketa.
- **Pobrini se da sat preživi.** Repetitor bez modula sata gubi vrijeme pri
  svakom nestanku struje. Naredbom `clock sync` s mobitela ponovno ga
  namjestiš.

## Dok struje nema {#during}

- **Šalji manje.** Svaki repetitor koji čuje tvoju poruku šalje je ponovno,
  a svi dijele isto vrijeme emitiranja. Piši kratke poruke i ne ponavljaj
  poruku na koju još nitko nije odgovorio.
- **Ostani u svojoj regiji.** Šalji u najmanju
  [regiju](/guides/settings/#traffic) koja doseže ljude kojima pišeš.
- **Štedi baterije.** Smanji svjetlinu zaslona mobitela i provjeravaj mesh
  u dogovoreno vrijeme, a ne cijeli dan.
- **Računaj na prekide.** [Karte pokrivenosti](/map/) i analizatori trebaju
  internet, pa prestaju raditi. Repetitor kojem se isprazni baterija ispada
  iz mesha. Poruke tada mogu ići drugim putem ili uopće ne stići.

## Što ti još treba {#else}

MeshCore prenosi kratke tekstualne poruke. Ne zamjenjuje radio za vijesti
ni telefonsku vezu s hitnim službama. Što još trebaš imati kod kuće, kaže
tvoja država, na primjer
[Denk vooruit](https://www.denkvooruit.nl) u Nizozemskoj i
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
u Njemačkoj.

Europska komisija u svojim
[smjernicama o pripravnosti stanovništva](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
iz studenoga 2026. predlaže da kućni plan opiše kako doći do obitelji i
prijatelja kad mobilne mreže ne rade. Mesh može biti jedan od načina, kad
ga isprobaš kod kuće. Smjernice ne spominju mesh radio.
