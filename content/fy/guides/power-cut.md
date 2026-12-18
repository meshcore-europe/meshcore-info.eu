---
title: As de stroom dagen fuort is
lead: MeshCore hat gjin ynternet en gjin stroom fan it net nedich, mar allinnich as do it ynrichtest foardat de stroom útfalt. Wat do no regelest, en hoe'tsto de mesh brûkst wylst de stroom fuort is.
description: 'Meitsje MeshCore klear foar in lange stroomûnderbrekking: laad en test dyn companion, ken it kanaal fan dyn pleatslike groep, hâld dyn repeater draaiend op in batterij of de sinne, en stjoer minder wylst de stroom fuort is.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

In companion en in repeater op in batterij jouwe berjochten troch as de
stroom en it ynternet fuort binne. Dat wurket allinnich as do alles foarôf
ynrichtest. By in stroomûnderbrekking kinsto gjin app downloade, gjin
kanaal opsykje en gjin board keapje. Dizze side giet út fan MeshCore
firmware 1.19.0.

{{< callout type="warning" >}}
MeshCore is gjin needtsjinst. By gefaar belsto 112. Nimmen wit oft de mesh
by dy yn de buert in berjocht trochjout yn in krisis: dat hinget ôf fan de
repeaters om dy hinne, harren batterijen en it ferkear.
{{< /callout >}}

## Foardat de stroom útfalt {#before}

- **Rjocht dyn companion no yn.** In companion is de node dêr'tsto
  berjochten mei stjoerst, keppele oan dyn telefoan. De MeshCore-app praat
  der oer Bluetooth mei, sûnder ynternet. Flash him, keppelje him en stel
  hjoed de [preset](/guides/settings/) foar dyn gebiet yn.
- **Bewarje dyn kontakten en kanalen.** Foegje de minsken dy'tsto berikke
  wolst ta as kontakt, en doch mei oan dyn pleatslike kanalen. By de
  stroomûnderbrekking is der gjin webside om se op te sykjen.
- **Meitsje mei dyn húshâlding ôfspraken oer in kanaal.** Kies ien kanaal en
  in tiid om it te kontrolearjen, bygelyks elk hiel oere. Skriuw it op
  papier.
- **Ken dyn pleatslike groep.** Dyn [pleatslike groep](/community/) wit
  hokker repeaters in batterij hawwe, en hat dêr miskien in kanaal foar.
  Freegje it no.
- **Laad op en hâld it opladen.** Hâld in powerbank foar dyn telefoan en dyn
  companion, en laad se allebeide elke moanne op. Sjoch nei hoe lang dyn
  companion op ien lading draait.
- **Test it.** Stjoer ien kear yn 'e moanne in berjocht nei ien in pear
  strjitten fierderop. Dan witsto dat it wurket foardatsto it nedich hast.

## Dyn repeater {#repeater}

In repeater jout berjochten troch foar elkenien. Op netstroom hâldt er op
as de stroom útfalt. Sa hâldsto him oan 'e gong:

- **Jou him in batterij.** Rekkenje mei op syn minst 5 oant 7 dagen sûnder
  sinne. Yn de [repeaterhantlieding](/repeater-guide/#power) sjochsto hoe'tsto
  de belesting mjitst en de batterij en it paniel op maat kiest.
- **Set enerzjybesparring oan.** Mei `powersaving on` sliept de repeater
  tusken de pakketten troch.
- **Soargje dat de klok it oerlibbet.** In repeater sûnder klokmodule ferliest
  by elke stroomûnderbrekking de tiid. Mei `clock sync` fan dyn telefoan
  setsto him wer gelyk.

## Wylst de stroom fuort is {#during}

- **Stjoer minder.** Elke repeater dy't dyn berjocht heart, stjoert it
  opnij, en se diele allegearre de sindtiid. Hâld berjochten koart, en
  stjoer in berjocht net opnij as der noch gjin antwurd op kommen is.
- **Bliuw yn dyn regio.** Stjoer nei de lytste
  [regio](/guides/settings/#traffic) dy't de minsken berikt dêr'tsto nei
  skriuwst.
- **Sparje dyn batterijen.** Set de helderheid fan dyn telefoanskerm leger,
  en sjoch op de ôfprate tiden nei de mesh ynstee fan de hiele dei.
- **Rekkenje op gatten.** De [dekkingskaarten](/map/) en de analysers hawwe
  ynternet nedich, dus dy wurkje net mear. In repeater mei in lege batterij
  falt út de mesh, en berjochten nimme dan miskien in oar paad of komme net oan.

## Wat do fierder nedich hast {#else}

MeshCore bringt koarte tekstberjochten oer. It ferfangt gjin radio foar it
nijs en gjin telefoanline nei de needtsjinsten. Dyn oerheid seit wat do
fierder yn hûs hâlde moatst, lykas
[Denk vooruit](https://www.denkvooruit.nl) yn Nederlân en it
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
yn Dútslân.

De
[rjochtlinen foar de tarieding fan de befolking](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
fan de Europeeske Kommisje fan novimber 2026 riede oan dat in húshâldingsplan
beskriuwt hoe'tsto famylje en freonen berikst as de mobile netwurken plat
lizze. De mesh kin ien manier wêze, as do him fan hûs út test hast. De
rjochtlinen neame gjin meshradio.
