---
title: Retranslatora pārbaudes saraksts
lead: Pārbaudi savu retranslatoru, pirms to uzstādi. Katrā rindā ir norādīts, kas jāpārbauda, kura komanda to parāda un kura rokasgrāmata to izskaidro.
description: 'MeshCore retranslatora pārbaudes saraksts pirms uzstādīšanas uz jumta vai masta: ko pārbaudīt caur USB, kā to nostiprināt un kāds tests jāveic pirms aiziešanas.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-13'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Retranslatoru uz jumta ir grūti sasniegt, tāpēc pārbaudi to, kamēr tas vēl ir uz tava galda. [Retranslatora ceļvedis](/repeater-guide/) apraksta katru soli. Vērtības, piemēram, priekšiestatījumu un lēcienu ierobežojumus, ņem no [tava apgabala iestatījumiem](/guides/settings/). Ievadi komandas pa USB, piemēram, [seriālajā konsolē](/firmware/console/). Šis saraksts atbilst MeshCore programmaparatūras versijai 1.19.0.

## Pirms sāc {#start}

- [ ] [Pārklājuma kartes](/map/) vai tava [vietējā grupa](/community/) norāda, ka
      apgabalā vajag retranslatoru. Skaties [Vai tev tāds vajadzīgs?](/repeater-guide/#need)
- [ ] Vietas īpašnieks ir piekritis, un tu vari piekļūt retranslatoram
      apkopes darbiem. Skaties [Retranslators uz tavas ēkas](/guides/host-a-repeater/).
- [ ] Akumulators un panelis ir aprēķināti sliktākajam ziemas mēnesim. Skaties
      [Barošana un saules paneļa izmēri](/repeater-guide/#power).

## Pie galda, caur USB {#usb}

- [ ] Platē darbojas **Repeater** programmaparatūra: `ver` parāda tās versiju. Skat.
      [Iestati to](/repeater-guide/#config).
- [ ] Ja plate ir nRF52, atbildē uz `get bootloader.ver` ir `OTAFIX`.
      Skat. [Atjaunini to pa gaisu](/repeater-guide/#update).
- [ ] `get radio` parāda tava apgabala priekšiestatījumu.
- [ ] `get dutycycle` parāda 10. Skat. [Darba cikls](/repeater-guide/#duty-cycle).
- [ ] `get tx` kopā ar tavas antenas pastiprinājumu nepārsniedz 500 mW e.r.p. Skat.
      [Jauda: e.r.p. un tava antena](/repeater-guide/#erp).
- [ ] Administratora parole vairs nav `password`.
- [ ] `get guest.password` parāda paroli.
- [ ] `get name` parāda nosaukumu, ko tava vietējā grupa lieto saviem retranslatoriem.
- [ ] `get lat` un `get lon` parāda uzstādīšanas vietas koordinātas.
- [ ] `get owner.info` parāda, kā citi operatori var ar tevi sazināties.
- [ ] `region` parāda tava apgabala reģionus. `get flood.max.advert` un
      `get flood.max.unscoped` parāda šī apgabala lēcienu ierobežojumus. Skat.
      [Samazini datplūsmu](/guides/settings/#traffic).
- [ ] Privāto atslēgu no `get prv.key` tu esi saglabājis drošā vietā.
- [ ] `clock` parāda pašreizējo laiku pēc UTC.
- [ ] Ja barošana ir no saules paneļa, `powersaving` parāda `on`.

## Uz jumta {#roof}

- [ ] Antena ir pievienota, pirms retranslators saņem barošanu.
- [ ] Antena stāv vertikāli masta galā, tālāk no metāla. Skat.
      [Montāža](/guides/antenna/#mounting).
- [ ] Katrs ārējais savienotājs ir hermetizēts, un kabelim ir pilienu cilpa.
- [ ] Korpuss ir aizvērts, un tam ir ventilācijas vai drenāžas atvere. Skat.
      [Aparatūra](/repeater-guide/#hardware).
- [ ] Uzlīme uz kastes norāda, kā ar tevi sazināties, un tajā ir saite
      `meshcore-info.eu/found`. Tā atradējam izskaidro,
      [kas ir šī kaste](/found-a-repeater/).

## Pirms aizej {#leave}

- [ ] No attāluma tu lietotnē ar savu companion sasniedz retranslatoru.
- [ ] Tu esi nosūtījis `advert`, tāpēc mezgli visā mesh tīklā uzzina par retranslatoru.
- [ ] Tava [vietējā grupa](/community/) zina, ka retranslators darbojas.
