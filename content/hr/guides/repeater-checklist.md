---
title: Kontrolni popis za repetitor
lead: Provjeri svoj repetitor prije nego što ga postaviš. Svaka stavka navodi što provjeravaš, naredbu koja to prikazuje i vodič koji to objašnjava.
description: 'Kontrolni popis za MeshCore repetitor prije postavljanja na krov ili jarbol: što provjeriti preko USB-a, kako ga montirati i koji test napraviti prije odlaska.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Do repetitora na krovu teško je doći, zato ga provjeri dok je još na tvom
stolu. [Vodič za repetitor](/repeater-guide/) objašnjava svaki korak. Vrijednosti,
poput preseta i ograničenja skokova, nalaze se u
[postavkama za tvoje područje](/guides/settings/). Naredbe upisuj preko USB-a, na
primjer u [serijskoj konzoli](/firmware/console/). Ovaj popis vrijedi za
MeshCore firmware 1.19.0.

## Prije nego što počneš {#start}

- [ ] [Karte pokrivenosti](/map/) ili tvoja [lokalna grupa](/community/) kažu
      da je tom području potreban repetitor. Pogledaj [Treba li ti repetitor?](/repeater-guide/#need)
- [ ] Vlasnik lokacije pristao je, a ti možeš doći do repetitora radi
      održavanja. Pogledaj [Repetitor na tvojoj zgradi](/guides/host-a-repeater/).
- [ ] Baterija i panel dimenzionirani su za najgori zimski mjesec. Pogledaj
      [Napajanje i dimenzioniranje solarnog sustava](/repeater-guide/#power).

## Za stolom, preko USB-a {#usb}

- [ ] Na ploči radi firmware **Repeater**: `ver` prikazuje njegovu verziju. Pogledaj
      [Postavi ga](/repeater-guide/#config).
- [ ] Na ploči nRF52 odgovor na `get bootloader.ver` sadrži `OTAFIX`.
      Pogledaj [Ažuriraj ga bežično](/repeater-guide/#update).
- [ ] `get radio` prikazuje preset za tvoje područje.
- [ ] `get dutycycle` prikazuje 10. Pogledaj [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] `get tx` zajedno s pojačanjem tvoje antene ne prelazi 500 mW e.r.p.
      Pogledaj [Snaga: e.r.p. i tvoja antena](/repeater-guide/#erp).
- [ ] Administratorska lozinka više nije `password`.
- [ ] `get guest.password` prikazuje lozinku.
- [ ] `get name` prikazuje ime koje tvoja lokalna grupa koristi za svoje repetitore.
- [ ] `get lat` i `get lon` prikazuju položaj lokacije.
- [ ] `get owner.info` prikazuje kako te drugi operateri mogu kontaktirati.
- [ ] `region` prikazuje regije tvog područja. `get flood.max.advert` i
      `get flood.max.unscoped` prikazuju njegova ograničenja broja skokova. Pogledaj
      [Smanji promet](/guides/settings/#traffic).
- [ ] Privatni ključ iz `get prv.key` spremio si na sigurno mjesto.
- [ ] `clock` prikazuje trenutačno vrijeme u UTC-u.
- [ ] Na solarnom napajanju `powersaving` prikazuje `on`.

## Na krovu {#roof}

- [ ] Antena je spojena prije nego što repetitor dobije napajanje.
- [ ] Antena stoji uspravno na vrhu stupa, podalje od metala. Vidi
      [Montaža](/guides/antenna/#mounting).
- [ ] Svaki vanjski konektor je zabrtvljen, a kabel ima petlju za otjecanje vode.
- [ ] Kućište je zatvoreno i ima otvor za ventilaciju ili odvod vode. Vidi
      [Hardver](/repeater-guide/#hardware).
- [ ] Naljepnica na kutiji navodi kako te mogu dobiti, uz poveznicu
      `meshcore-info.eu/found`. Onome tko pronađe kutiju objašnjava
      [što je ta kutija](/found-a-repeater/).

## Prije nego što odeš {#leave}

- [ ] U aplikaciji vidiš da tvoj companion i iz daljine dopire do repetitora.
- [ ] Poslao si `advert`, pa čvorovi diljem mesha saznaju za repetitor.
- [ ] Tvoja [lokalna grupa](/community/) zna da repetitor radi.
