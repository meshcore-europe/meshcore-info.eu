---
title: Ko elektrike ni več dni
lead: MeshCore ne potrebuje interneta ne omrežnega napajanja, a le, če ga nastaviš, preden zmanjka elektrike. Kaj urediti zdaj in kako uporabljati mrežo, ko ni elektrike.
description: 'Pripravi MeshCore na daljši izpad elektrike: napolni in preizkusi svoj companion, poznaj kanal svoje lokalne skupine, ohrani repetitor v delovanju na baterijo ali sonce in med izpadom pošiljaj manj.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Companion in repetitor na bateriji še naprej prenašata sporočila, ko zmanjka elektrike in interneta. To deluje le, če vse nastaviš vnaprej. Med izpadom elektrike ne moreš prenesti aplikacije, poiskati kanala ali kupiti plošče. Ta stran velja za vdelano programsko opremo MeshCore 1.19.0.

{{< callout type="warning" >}}
MeshCore ni služba za nujne primere. V nevarnosti pokliči 112. Nihče ne ve,
ali mreža v tvoji bližini v krizi prenese sporočilo. To je odvisno od
repetitorjev okoli tebe, njihovih baterij in prometa.
{{< /callout >}}

## Preden zmanjka elektrike {#before}

- **Že zdaj nastavi companion.** Companion je vozlišče, s katerega pošiljaš
  sporočila, in je seznanjeno s tvojim telefonom. Aplikacija MeshCore z njim
  komunicira prek povezave Bluetooth, brez interneta. Še danes vanj naloži vdelano programsko
  opremo, ga seznani in nastavi [prednastavitev](/guides/settings/) za svoje območje.
- **Shrani stike in kanale.** Ljudi, ki jih želiš doseči, dodaj kot stike in
  se pridruži lokalnim kanalom. Med izpadom elektrike ni spletne strani, kjer
  bi jih poiskal.
- **S člani gospodinjstva se dogovori za kanal.** Izberi en kanal in čas, ko ga
  preverjate, na primer vsako polno uro. Zapiši to na papir.
- **Spoznaj svojo lokalno skupino.** Tvoja [lokalna skupina](/community/) ve,
  kateri repetitorji imajo baterije, in morda ima kanal prav za to. Vprašaj že zdaj.
- **Skrbi za polne baterije.** Imej pripravljeno prenosno baterijo za telefon in
  companion ter oba napolni vsak mesec. Preveri, koliko časa companion deluje
  z enim polnjenjem.
- **Preizkusi delovanje.** Enkrat na mesec pošlji sporočilo nekomu nekaj ulic stran.
  Tako boš vedel, da deluje, še preden ga boš potreboval.

## Tvoj repetitor {#repeater}

Repetitor posreduje sporočila za vse. Če ga napaja električno omrežje, se ustavi, ko zmanjka elektrike. Da bo deloval naprej:

- **Daj mu baterijo.** Računaj z vsaj 5 do 7 dnevi brez sonca. V
  [vodniku za repetitor](/repeater-guide/#power) piše, kako izmeriš porabo
  ter določiš velikost baterije in sončnega panela.
- **Vklopi varčevanje z energijo.** Ukaz `powersaving on` repetitorju omogoči,
  da med paketi spi.
- **Poskrbi, da ura preživi.** Repetitor brez modula za uro ob vsakem izpadu
  napajanja izgubi čas. Z ukazom `clock sync` ga s telefonom ponovno nastaviš.

## Med izpadom elektrike {#during}

- **Pošiljaj manj.** Vsak repetitor, ki sliši tvoje sporočilo, ga odda znova,
  in vsi si delijo čas oddajanja. Piši kratka sporočila. Ne ponavljaj sporočila,
  na katerega še ni odgovora.
- **Ostani v svoji regiji.** Pošiljaj v najmanjšo
  [regijo](/guides/settings/#traffic), ki doseže ljudi, ki jim pišeš.
- **Varčuj z baterijami.** Zmanjšaj svetlost zaslona na telefonu. Mrežo preveri
  ob dogovorjenih časih, ne ves dan.
- **Pričakuj vrzeli.** [Zemljevidi pokritosti](/map/) in analizatorji potrebujejo
  internet, zato prenehajo delovati. Repetitor, ki mu zmanjka baterije, izpade
  iz mreže. Sporočila takrat morda uberejo drugo pot ali pa ne pridejo.

## Kaj še potrebuješ {#else}

MeshCore prenaša kratka besedilna sporočila. Ne nadomesti radia za novice
ali telefonske zveze s službami za pomoč v sili. Kaj naj imaš še doma, ti pove
država, na primer
[Denk vooruit](https://www.denkvooruit.nl) na Nizozemskem in
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
v Nemčiji.

Evropska komisija v [smernicah o pripravljenosti prebivalstva](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
iz novembra 2026 predlaga, naj načrt gospodinjstva določa, kako stopiš v stik z družino
in prijatelji, ko mobilna omrežja ne delujejo. Mreža je lahko ena od poti, ko jo
enkrat preizkusiš od doma. Smernice ne omenjajo nobenega mrežnega radia.
