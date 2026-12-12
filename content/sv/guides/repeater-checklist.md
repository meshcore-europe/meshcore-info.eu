---
title: Checklista för repeatern
lead: Kontrollera din repeater innan den sätts upp. Varje rad säger vad du kontrollerar, vilket kommando som visar det och vilken guide som förklarar det.
description: 'En checklista för en MeshCore-repeater innan den hamnar på ett tak eller en mast: vad du kontrollerar via USB, hur du monterar den och vilket test du gör innan du går.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

En repeater på ett tak är svår att nå, så kontrollera den medan den fortfarande
står på skrivbordet. [Repeaterguiden](/repeater-guide/) går igenom varje steg. Värdena,
till exempel förinställningen och hoppgränserna, hittar du i
[inställningarna för ditt område](/guides/settings/). Skriv kommandona via USB,
till exempel i [seriekonsolen](/firmware/console/). Listan gäller
MeshCore firmware 1.19.0.

## Innan du börjar {#start}

- [ ] [Täckningskartorna](/map/) eller din [lokala grupp](/community/) säger att
      området behöver en repeater. Se [Behöver du en?](/repeater-guide/#need)
- [ ] Ägaren till platsen har gått med på det, och du kan komma åt repeatern för
      underhåll. Se [En repeater på din byggnad](/guides/host-a-repeater/).
- [ ] Batteri och panel är dimensionerade för den sämsta vintermånaden. Se
      [Dimensionering av ström och solpanel](/repeater-guide/#power).

## Vid skrivbordet, via USB {#usb}

- [ ] Kortet kör **Repeater**-firmware: `ver` visar dess version. Se
      [Sätt upp den](/repeater-guide/#config).
- [ ] På ett nRF52-kort innehåller svaret på `get bootloader.ver` texten `OTAFIX`.
      Se [Uppdatera den trådlöst](/repeater-guide/#update).
- [ ] `get radio` visar förinställningen för ditt område.
- [ ] `get dutycycle` visar 10. Se [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] `get tx` plus din antennförstärkning håller sig inom 500 mW e.r.p. Se
      [Effekt: e.r.p. och din antenn](/repeater-guide/#erp).
- [ ] Adminlösenordet är inte längre `password`.
- [ ] `get guest.password` visar ett lösenord.
- [ ] `get name` visar det namn din lokala grupp använder för sina repeatrar.
- [ ] `get lat` och `get lon` visar platsens position.
- [ ] `get owner.info` visar hur andra operatörer når dig.
- [ ] `region` visar ditt områdes regioner. `get flood.max.advert` och
      `get flood.max.unscoped` visar områdets hoppgränser. Se
      [Håll nere trafiken](/guides/settings/#traffic).
- [ ] Du har sparat den privata nyckeln från `get prv.key` på ett säkert ställe.
- [ ] `clock` visar aktuell tid i UTC.
- [ ] Vid soldrift visar `powersaving` värdet `on`.

## På taket {#roof}

- [ ] Antennen är monterad innan repeatern får ström.
- [ ] Antennen står upprätt högst upp på masten, en bit från metall. Se
      [Montering](/guides/antenna/#mounting).
- [ ] Alla kontaktdon utomhus är tätade, och kabeln har en droppslinga.
- [ ] Lådan är stängd och har ett ventilations- eller dräneringshål. Se
      [Hårdvara](/repeater-guide/#hardware).
- [ ] En etikett på lådan talar om hur man når dig, med länken
      `meshcore-info.eu/found`. Den förklarar för den som hittar lådan
      [vad det är för låda](/found-a-repeater/).

## Innan du går {#leave}

- [ ] På avstånd når din companion repeatern i appen.
- [ ] Du har skickat `advert`, så att noder i hela meshen får veta att repeatern finns.
- [ ] Din [lokala grupp](/community/) vet att den är igång.
