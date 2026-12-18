---
title: Meta d-dawl jintefa għal ġranet
lead: MeshCore ma jeħtieġx internet u lanqas elettriku mill-mejns, iżda biss jekk tissettjah qabel ma jintefa d-dawl. X'għandek tirranġa issa, u kif tuża l-mesh waqt li d-dawl ikun mitfi.
description: 'Ipprepara MeshCore għal qtugħ twil tad-dawl: iċċarġja u ittestja l-companion tiegħek, kun af il-kanal tal-grupp lokali tiegħek, żomm ir-repeater tiegħek jaħdem fuq batterija jew bix-xemx, u ibgħat inqas waqt li d-dawl ikun mitfi.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Companion u repeater fuq batterija jibqgħu jgħaddu l-messaġġi meta
d-dawl u l-internet ikunu marru. Dan jaħdem biss jekk tissettja kollox
minn qabel. Waqt qtugħ tad-dawl ma tistax tniżżel app, tfittex kanal
jew tixtri board. Din il-paġna ssegwi l-firmware MeshCore 1.19.0.

{{< callout type="warning" >}}
MeshCore mhuwiex servizz ta' emerġenza. Jekk tkun f'periklu, ċempel 112.
Ħadd ma jaf jekk il-mesh ta' madwarek iwassalx messaġġ waqt kriżi: dan
jiddependi mir-repeaters ta' madwarek, mill-batteriji tagħhom u mit-traffiku.
{{< /callout >}}

## Qabel ma jintefa d-dawl {#before}

- **Issettja l-companion tiegħek issa.** Companion huwa n-node li minnu
  tibgħat il-messaġġi, imqabbel mat-telefon tiegħek. L-app MeshCore
  tikkomunika miegħu permezz ta' Bluetooth, mingħajr internet. Agħmillu
  flash, qabbilu u agħżel il-[preset](/guides/settings/) taż-żona tiegħek
  illum.
- **Ħażen il-kuntatti u l-kanali tiegħek.** Żid lin-nies li trid
  tilħaq bħala kuntatti, u ingħaqad mal-kanali lokali tiegħek. Waqt
  il-qtugħ tad-dawl m'hemmx sit fejn tfittixhom.
- **Ftiehem fuq kanal man-nies ta' darek.** Agħżel kanal wieħed u ħin
  biex tiċċekkjah, pereżempju kull siegħa sħiħa. Ikteb dan fuq karta.
- **Agħraf il-grupp lokali tiegħek.** Il-[grupp lokali](/community/)
  tiegħek jaf liema repeaters għandhom batteriji, u jista' jkollu kanal
  apposta għal dan. Staqsi issa.
- **Iċċarġja u żomm iċċarġjat.** Żomm power bank għat-telefon u
  għall-companion tiegħek, u ċċarġja t-tnejn kull xahar. Iċċekkja kemm
  idum jaħdem il-companion tiegħek b'ċarġ wieħed.
- **Ittestjah.** Ibgħat messaġġ lil xi ħadd ftit toroq 'il bogħod darba
  fix-xahar. Hekk taf li jaħdem qabel ma jkollok bżonnu.

## Ir-repeater tiegħek {#repeater}

Repeater jgħaddi l-messaġġi 'il quddiem għal kulħadd. Fuq il-mejns,
jieqaf meta jintefa d-dawl. Biex iżżommu jaħdem:

- **Agħtih batterija.** Ippjana għal mill-inqas 5 sa 7 ijiem mingħajr
  xemx. Il-[gwida tar-repeater](/repeater-guide/#power) turik kif tkejjel
  il-konsum u kif tagħżel id-daqs tal-batterija u tal-pannell.
- **Ixgħel l-iffrankar tal-enerġija.** Bil-kmand `powersaving on`,
  ir-repeater jorqod bejn pakkett u ieħor.
- **Ħejji l-arloġġ għall-qtugħ.** Repeater mingħajr modulu tal-arloġġ
  jitlef il-ħin f'kull qtugħ tad-dawl. Bil-kmand `clock sync` mit-telefon
  tiegħek, terġa' tissettjah.

## Waqt li d-dawl ikun mitfi {#during}

- **Ibgħat inqas.** Kull repeater li jisma' l-messaġġ tiegħek jerġa'
  jibagħtu, u lkoll jaqsmu l-istess ħin fuq l-arja. Żomm il-messaġġi
  qosra, u terġax tibgħat messaġġ li għadu ma ġiex imwieġeb.
- **Ibqa' fir-reġjun tiegħek.** Ibgħat fl-iżgħar
  [reġjun](/guides/settings/#traffic) li jilħaq lin-nies li qed tikteb
  lilhom.
- **Iffranka l-batteriji tiegħek.** Naqqas id-dawl tal-iskrin
  tat-telefon tiegħek, u ċċekkja l-mesh fil-ħinijiet miftiehma minflok
  il-ġurnata kollha.
- **Stenna xi lakuni.** Il-[mapep tal-kopertura](/map/) u l-analizzaturi
  jeħtieġu l-internet, għalhekk jieqfu. Repeater li tispiċċalu l-batterija
  joħroġ mill-mesh, u l-messaġġi mbagħad jistgħu jieħdu path ieħor jew
  ma jaslux.

## X'għandek bżonn ukoll {#else}

MeshCore iġorr messaġġi tat-test qosra. Ma jissostitwix radju għall-aħbarijiet
jew linja tat-telefon għas-servizzi ta' emerġenza. Il-gvern tiegħek jgħidlek
x'għandek iżżomm ukoll id-dar, bħal
[Denk vooruit](https://www.denkvooruit.nl) fl-Olanda u
l-[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
fil-Ġermanja.

Il-[linji gwida dwar it-tħejjija tal-popolazzjoni](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
tal-Kummissjoni Ewropea, ta' Novembru 2026, jissuġġerixxu li pjan tad-dar
jgħid kif tilħaq lill-familja u lill-ħbieb meta n-netwerks mobbli ma
jkunux jaħdmu. Il-mesh jista' jkun mod wieħed, ladarba tkun ittestjajtu
mid-dar. Il-linji gwida ma jsemmu l-ebda radju mesh.
