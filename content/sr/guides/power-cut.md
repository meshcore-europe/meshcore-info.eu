---
title: Kada struje nema danima
lead: MeshCore ne treba internet ni struju iz utičnice, ali samo ako ga podesiš pre nestanka struje. Šta da pripremiš sada i kako da koristiš mesh dok nema struje.
description: 'Pripremi MeshCore za dug nestanak struje: napuni i testiraj svoj companion, znaj kanal svoje lokalne grupe, drži repetitor da radi na bateriju ili sunce i šalji manje dok nema struje.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Companion i repetitor na bateriji nastavljaju da prenose poruke kad nestanu struja i internet. To radi samo ako sve podesiš unapred. Dok nema struje, ne možeš da preuzmeš aplikaciju, potražiš kanal ili kupiš ploču. Ova stranica prati MeshCore firmver 1.19.0.

{{< callout type="warning" >}}
MeshCore nije služba za hitne slučajeve. Ako si u opasnosti, pozovi 112. Niko ne zna
da li će mesh u tvojoj blizini preneti poruku u krizi: to zavisi od
repetitora oko tebe, njihovih baterija i saobraćaja.
{{< /callout >}}

## Pre nego što nestane struje {#before}

- **Podesi companion odmah.** Companion je čvor sa kog šalješ poruke,
  uparen sa tvojim telefonom. MeshCore aplikacija s njim komunicira preko
  Bluetooth veze, bez interneta. Flešuj ga, upari ga i danas podesi
  [preset](/guides/settings/) za svoj kraj.
- **Sačuvaj kontakte i kanale.** Dodaj kao kontakte ljude kojima želiš da
  pišeš. Pridruži se lokalnim kanalima. Dok nema struje, nema ni sajta na
  kom bi ih potražio.
- **Dogovori kanal sa ukućanima.** Izaberi jedan kanal i vreme za proveru,
  na primer svaki pun sat. Zapiši to na papir.
- **Upoznaj svoju lokalnu grupu.** Tvoja [lokalna grupa](/community/) zna
  koji repetitori imaju baterije. Možda vodi i kanal za ovo. Pitaj sada.
- **Puni i održavaj napunjeno.** Drži power bank za telefon i za companion.
  Napuni oba svakog meseca. Proveri koliko dugo tvoj companion radi na jedno
  punjenje.
- **Testiraj.** Jednom mesečno pošalji poruku nekome par ulica dalje. Tako
  ćeš znati da radi pre nego što ti zatreba.

## Tvoj repetitor {#repeater}

Repetitor prosleđuje poruke dalje za sve. Ako radi na struju iz mreže, staje kad nestane struje. Da bi nastavio da radi:

- **Daj mu bateriju.** Planiraj najmanje 5 do 7 dana bez sunca.
  [Vodič za repetitor](/repeater-guide/#power) pokazuje kako da izmeriš
  potrošnju i odrediš veličinu baterije i panela.
- **Uključi štednju energije.** Komanda `powersaving on` omogućava repetitoru da spava
  između paketa.
- **Neka sat preživi nestanak struje.** Repetitor bez modula za sat gubi tačno vreme pri
  svakom nestanku struje. Komandom `clock sync` sa telefona ponovo ga podešavaš.

## Dok nema struje {#during}

- **Šalji manje.** Svaki repetitor koji čuje tvoju poruku šalje je ponovo,
  a svi dele isto vreme u etru. Piši kratke poruke. Ne ponavljaj poruku
  na koju još nije stigao odgovor.
- **Ostani u svom regionu.** Šalji u najmanji
  [region](/guides/settings/#traffic) koji obuhvata ljude kojima pišeš.
- **Štedi baterije.** Smanji osvetljenost ekrana telefona. Proveravaj mesh u
  dogovoreno vreme, a ne ceo dan.
- **Računaj na prekide.** [Mape pokrivenosti](/map/) i analizatori zavise od
  interneta, pa prestaju da rade. Repetitor kom se isprazni baterija ispada iz
  mesh mreže. Poruke tada mogu da idu drugom putanjom ili da ne stignu.

## Šta ti još treba {#else}

MeshCore prenosi kratke tekstualne poruke. Ne zamenjuje ni radio za vesti
ni telefonsku vezu sa hitnim službama. Tvoja vlada navodi šta još treba da držiš
kod kuće, na primer
[Denk vooruit](https://www.denkvooruit.nl) u Holandiji i
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
u Nemačkoj.

Evropska komisija je u novembru 2026. objavila
[smernice o pripremljenosti stanovništva](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness).
One predlažu da plan domaćinstva navede kako stupaš u vezu sa porodicom
i prijateljima kad mobilne mreže ne rade. Mesh može biti jedan od načina, kad
ga isprobaš od kuće. Smernice ne pominju nijedan mesh radio.
