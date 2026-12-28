---
title: Je repeater hoort niets
lead: Je repeater draait, maar geen enkele node in de buurt staat in zijn lijst. Controleer in deze volgorde de preset, de ontvangstversterking, de antenne, de ruisvloer en storing.
description: Hoort je MeshCore-repeater niets? Controleer de radiopreset, de verhoogde ontvangstversterking, de antenne, de ruisvloer en storing rond de frequentie, met de commando's voor elke stap. Gecontroleerd met firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '9109c0d4'
  seeded: '2026-12-28'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '73c86d00', '5121cbf7', '90cf5c96', '04bbd63a', '2430b060', '3e5c4a49', '495cf9f3']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'c37a3f78', '56edc486', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '707c582a', '019e3f1a', 'a3db6910', '7249a2e7', 'd126def0', '56871313', '9f6efd17']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0. Je typt de commando's in de
[seriële console](/firmware/console/) via USB, of via een remote login vanaf je
companion. Op de pagina [CLI-commando's](/guides/cli/) staat elk commando uitgelegd.

## 1. Kijk wat hij hoort {#check}

`neighbors` toont de repeaters die hij rechtstreeks heeft gehoord, op basis van hun laatste 8 adverts.
`stats-radio` werkt alleen via USB. Het toont de ruisvloer, de laatste signaalsterkte
en de ontvangstfouten.

## 2. De preset past bij je omgeving {#preset}

```
get radio
```

De 4 waarden, frequentie, bandbreedte, spreading factor en coding rate, horen overeen te komen met de preset bij de [instellingen voor jouw gebied](/guides/settings/). Wijkt de frequentie, de bandbreedte of de spreading factor af, dan hoort de repeater niets.

De coding rate is de uitzondering. Elk pakket noemt zijn eigen coding rate in de header, dus een repeater ontvangt ook pakketten die met een andere zijn verstuurd. Stel toch de coding rate van je gebied in: een hogere maakt elk pakket dat je repeater verstuurt langer.

## 3. De verhoogde ontvangstversterking staat aan {#rxgain}

```
get radio.rxgain
```

Hier hoort `on` te staan. Als je een repeater naar 1.14.1 of later hebt bijgewerkt zonder het
flashgeheugen te wissen, kan de instelling op `off` staan. Zet hem aan met `set radio.rxgain on`.

## 4. De antenne {#antenna}

Controleer of de antenne stevig vastgeschroefd zit en geschikt is voor 868 MHz. Kijk ook
of de kabel niet geplet of nat is. In de [antennegids](/guides/antenna/) lees je meer over
connectoren en kabelverlies.

## 5. Lees de ruisvloer af {#noise}

`stats-radio` toont de ruisvloer in dBm: de radioruis die je repeater hoort als niemand
zendt. Hoe lager, hoe stiller. Op 2 december 2026 mat de helft van de 1.543 observers op de
[MeshCore Analyzer](https://meshcore-analyzer.eu/#observers) -109 dBm of lager.
Het stilste kwart mat -115 of lager, het luidste tiende -91 of hoger.

- **-110 of lager:** een stille locatie. Hoort de repeater dan nog steeds niets, dan
  ligt de oorzaak in stap 2 tot en met 4.
- **Boven -100:** je repeater is half doof. Elke dB boven -110 betekent dat een
  node een dB meer signaal nodig heeft om hem te bereiken. Zo mist hij de zwakke nodes
  die een stille repeater wel hoort. Zoek naar een sterke zender vlak bij de
  antenne, zoals een gsm-mast op hetzelfde dak. Probeer daarna stap 6, en een filter
  als dat niet helpt.

**Kies het filter.** Een filter tussen de radio en de antenne laat je band door en houdt
de rest tegen. Voor een node op laag vermogen volstaat een klein SAW-filter. Op een
mast met gsm-antennes, of boven het toegestane vermogen van het SAW-filter, gebruik je
een caviteitsfilter: dat verliest minder en kan meerdere watt aan.
In de [antennegids](/guides/antenna/#filters) vind je een vergelijking van de twee en lees je
waar je in de datasheet op moet letten.

Als je repeater ook een observer is, toont zijn pagina op de MeshCore Analyzer de ruisvloer
per uur in een grafiek. Springt de ruisvloer op vaste tijden omhoog, dan wijst dat op een
zender die op die tijden aanstaat.

## 6. Storing maakt de radio doof {#agc}

Een sterke zender vlak bij de frequentie van je repeater kan de radio doof maken voor
zwakke signalen. Het helpt als je de versterkingsregeling van de radio om de paar seconden reset:

```
set agc.reset.interval 4
```

De waarde is in seconden en wordt naar beneden afgerond op een veelvoud van 4. Met `0`
zet je het uit, en dat is de standaardinstelling.

## 7. Hij hangt of herstart {#restarts}

Log in en vraag de status op. Een korte uptime betekent dat de repeater is herstart. `get pwrmgt.bootreason` toont waarom hij het laatst is gereset: de watchdog, de resetpin, of een herstart waar je zelf om vroeg.

Herstart een repeater op zonne-energie 's nachts of in de winter? Kijk eerst naar de voeding: de batterijspanning in de status, en de [grootte van het paneel en de batterij](/repeater-guide/#power).

## 8. Lees de ontvangstfouten {#errors}

`stats-packets`, via USB, toont `recv` en `recv_errors`. Een ontvangstfout is een pakket dat de radio begon te ontvangen en niet kon lezen: de controle aan het eind klopte niet, of de header was beschadigd. Dat gebeurt als 2 nodes tegelijk zenden, en bij signalen op de rand van wat de radio hoort.

Lees de fouten als aandeel van de ontvangen pakketten. Een aandeel dat blijft groeien wijst op botsingen of op storing. Ga terug naar [de noise floor](#noise), en zie [houd het verkeer laag](/guides/settings/#traffic).

**Kom je er nog niet uit?** Vraag het je [lokale groep](/community/), of bekijk de andere
[problemen](/support/).
