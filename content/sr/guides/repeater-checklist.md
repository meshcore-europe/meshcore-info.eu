---
title: Kontrolna lista za repetitor
lead: Proveri repetitor pre nego što ga postaviš. Svaka stavka navodi šta proveravaš, komandu koja to prikazuje i vodič koji to objašnjava.
description: 'Kontrolna lista za MeshCore repetitor pre postavljanja na krov ili jarbol: šta proveravaš preko USB-a, kako ga montiraš i koji test radiš pre odlaska.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Repetitor na krovu je teško dostupan, zato ga proveri dok je još na tvom
stolu. [Vodič za repetitor](/repeater-guide/) objašnjava svaki korak. Vrednosti,
kao što su preset i ograničenja broja hopova, nalaze se u
[podešavanjima za tvoju oblast](/guides/settings/). Komande kucaš preko USB-a, na
primer u [serijskoj konzoli](/firmware/console/). Ova lista važi za
MeshCore firmver 1.19.0.

## Pre nego što počneš {#start}

- [ ] [Mape pokrivenosti](/map/) ili tvoja [lokalna grupa](/community/) kažu
      da je tom području potreban repetitor. Vidi [Da li ti treba?](/repeater-guide/#need)
- [ ] Vlasnik lokacije je pristao, a ti možeš da pristupiš repetitoru radi
      održavanja. Vidi [Repetitor na tvojoj zgradi](/guides/host-a-repeater/).
- [ ] Baterija i panel su dimenzionisani za najgori zimski mesec. Vidi
      [Napajanje i dimenzionisanje solarnog sistema](/repeater-guide/#power).

## Za stolom, preko USB-a {#usb}

- [ ] Ploča radi sa **Repeater** firmverom: `ver` prikazuje njegovu verziju. Vidi
      [Podesi ga](/repeater-guide/#config).
- [ ] Na nRF52 ploči odgovor na `get bootloader.ver` sadrži `OTAFIX`.
      Vidi [Ažuriraj ga bežično](/repeater-guide/#update).
- [ ] `get radio` prikazuje preset za tvoju oblast.
- [ ] `get dutycycle` prikazuje 10. Vidi [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] `get tx` zajedno sa pojačanjem tvoje antene ostaje u okviru 500 mW e.r.p.
      Vidi [Snaga: e.r.p. i tvoja antena](/repeater-guide/#erp).
- [ ] Administratorska lozinka više nije `password`.
- [ ] `get guest.password` prikazuje lozinku.
- [ ] `get name` prikazuje ime koje tvoja lokalna grupa daje svojim repetitorima.
- [ ] `get lat` i `get lon` prikazuju položaj mesta postavljanja.
- [ ] `get owner.info` prikazuje kako drugi operateri mogu da te kontaktiraju.
- [ ] `region` prikazuje regione tvoje oblasti. `get flood.max.advert` i
      `get flood.max.unscoped` prikazuju njena ograničenja broja hopova. Vidi
      [Smanji saobraćaj](/guides/settings/#traffic).
- [ ] Privatni ključ iz `get prv.key` sačuvao si na sigurnom mestu.
- [ ] `clock` prikazuje trenutno vreme po UTC-u.
- [ ] Na solarnom napajanju `powersaving` prikazuje `on`.

## Na krovu {#roof}

- [ ] Antena je priključena pre nego što repetitor dobije napajanje.
- [ ] Antena stoji uspravno na vrhu stuba, podalje od metala. Vidi
      [Montaža](/guides/antenna/#mounting).
- [ ] Svaki spoljni konektor je zaptiven, a kabl ima petlju za oticanje vode.
- [ ] Kućište je zatvoreno i ima otvor za ventilaciju ili odvod vode. Vidi
      [Hardver](/repeater-guide/#hardware).
- [ ] Na nalepnici na kutiji piše kako da te kontaktiraju, uz link
      `meshcore-info.eu/found`. Ona objašnjava onome ko pronađe kutiju
      [šta je ta kutija](/found-a-repeater/).

## Pre nego što odeš {#leave}

- [ ] Sa udaljenosti tvoj companion u aplikaciji dopire do repetitora.
- [ ] Poslao si `advert`, pa čvorovi širom mesh mreže saznaju za repetitor.
- [ ] Tvoja [lokalna grupa](/community/) zna da repetitor radi.
