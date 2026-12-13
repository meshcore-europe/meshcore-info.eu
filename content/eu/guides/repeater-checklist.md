---
title: Errepikagailuaren egiaztapen-zerrenda
lead: Egiaztatu errepikagailua instalatu aurretik. Lerro bakoitzak zer egiaztatu, hori erakusten duen komandoa eta azaltzen duen gida adierazten ditu.
description: 'MeshCore errepikagailu baterako egiaztapen-zerrenda, teilatuan edo mastan jarri aurretik: USB bidez zer egiaztatu, nola muntatu eta joan aurreko proba.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-13'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Teilatuan dagoen errepikagailu batera iristea zaila da, beraz egiaztatu oraindik zure mahai gainean dagoen bitartean. [Errepikagailuen gidak](/repeater-guide/) urrats guztiak azaltzen ditu. Balioak, adibidez preseta eta jauzi-mugak, [zure eremurako ezarpenetatik](/guides/settings/) datoz. Idatzi komandoak USB bidez, adibidez [serie-kontsolan](/firmware/console/). Zerrenda hau MeshCore firmware 1.19.0 bertsioan oinarritzen da.

## Hasi aurretik {#start}

- [ ] [Estaldura-mapek](/map/) edo zure [tokiko taldeak](/community/) diote
      inguruak errepikagailu bat behar duela. Ikusi [Behar duzu?](/repeater-guide/#need)
- [ ] Gunearen jabeak baimena eman du, eta errepikagailura iritsi zaitezke
      mantentze-lanetarako. Ikusi [Errepikagailu bat zure eraikinean](/guides/host-a-repeater/).
- [ ] Bateria eta panela neguko hilabeterik txarrenerako neurtu dituzu. Ikusi
      [Energia eta eguzki-panelen neurketa](/repeater-guide/#power).

## Mahaian, USB bidez {#usb}

- [ ] Plakak **Repeater** firmwarea darabil: `ver` komandoak haren bertsioa erakusten du. Ikusi
      [Konfiguratu](/repeater-guide/#config).
- [ ] nRF52 plaka batean, `get bootloader.ver` komandoaren erantzunean `OTAFIX` agertzen da.
      Ikusi [Eguneratu airez](/repeater-guide/#update).
- [ ] `get radio` komandoak zure eremuko preseta erakusten du.
- [ ] `get dutycycle` komandoak 10 erakusten du. Ikusi [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] `get tx` balioa gehi zure antenaren irabazia ez da 500 mW e.r.p. baino handiagoa. Ikusi
      [Potentzia: e.r.p. eta zure antena](/repeater-guide/#erp).
- [ ] Administratzailearen pasahitza ez da dagoeneko `password`.
- [ ] `get guest.password` komandoak pasahitz bat erakusten du.
- [ ] `get name` komandoak zure tokiko taldeak errepikagailuei ematen dien izena erakusten du.
- [ ] `get lat` eta `get lon` komandoek gunearen kokapena erakusten dute.
- [ ] `get owner.info` komandoak beste operadoreek zurekin harremanetan jartzeko modua erakusten du.
- [ ] `region` komandoak zure eremuko eskualdeak erakusten ditu. `get flood.max.advert` eta
      `get flood.max.unscoped` komandoek eremu horretako jauzi-mugak erakusten dituzte. Ikusi
      [Murriztu trafikoa](/guides/settings/#traffic).
- [ ] `get prv.key` komandoak ematen duen gako pribatua leku seguru batean gorde duzu.
- [ ] `clock` komandoak uneko ordua erakusten du, UTC-n.
- [ ] Eguzki-energiaz elikatzen bada, `powersaving` komandoak `on` erakusten du.

## Teilatuan {#roof}

- [ ] Antena konektatuta dago errepikagailuari korrontea eman aurretik.
- [ ] Antena zutik dago mastaren goialdean, metaletik urrun. Ikusi
      [Muntatzea](/guides/antenna/#mounting).
- [ ] Kanpoko konektore guztiak zigilatuta daude, eta kableak tanta-begizta bat du.
- [ ] Kaxa itxita dago, eta aireztapen- edo hustubide-zulo bat du. Ikusi
      [Hardwarea](/repeater-guide/#hardware).
- [ ] Kaxako etiketa batean zurekin harremanetan jartzeko modua dago, esteka honekin:
      `meshcore-info.eu/found`. Esteka horrek aurkitzaileari
      [kaxa zer den](/found-a-repeater/) azaltzen dio.

## Joan aurretik {#leave}

- [ ] Urrutitik, zure companion-a errepikagailura iristen da aplikazioan.
- [ ] `advert` bidali duzu, mesh sare osoko nodoek errepikagailuaren berri izan dezaten.
- [ ] Zure [tokiko taldeak](/community/) badaki errepikagailua martxan dagoela.
