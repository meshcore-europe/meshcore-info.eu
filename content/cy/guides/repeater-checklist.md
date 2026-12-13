---
title: Rhestr wirio'r ailadroddydd
lead: Gwiria dy ailadroddydd cyn iddo fynd i fyny. Mae pob llinell yn enwi beth i'w wirio, y gorchymyn sy'n ei ddangos a'r canllaw sy'n ei esbonio.
description: 'Rhestr wirio ar gyfer ailadroddydd MeshCore cyn iddo fynd ar do neu fast: beth i''w wirio dros USB, sut i''w osod, a''r prawf cyn i ti adael.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-13'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Mae'n anodd cyrraedd ailadroddydd ar do, felly gwiria ef tra bo ar dy ddesg o hyd. Mae'r [canllaw ailadroddydd](/repeater-guide/) yn esbonio pob cam. Mae'r gwerthoedd, fel y rhagosodiad a'r terfynau naid, yn dod o'r [gosodiadau ar gyfer dy ardal](/guides/settings/). Teipia'r gorchmynion dros USB, er enghraifft yn y [consol cyfresol](/firmware/console/). Mae'r rhestr hon yn dilyn cadarnwedd MeshCore 1.19.0.

## Cyn i ti ddechrau {#start}

- [ ] Mae'r [mapiau darpariaeth](/map/) neu dy [grŵp lleol](/community/) yn dweud
      bod angen ailadroddydd yn yr ardal. Gwela [Oes angen un arnat ti?](/repeater-guide/#need)
- [ ] Mae perchennog y safle wedi cytuno, a gelli di gyrraedd yr ailadroddydd
      i'w gynnal a'i gadw. Gwela [Ailadroddydd ar dy adeilad](/guides/host-a-repeater/).
- [ ] Mae'r batri a'r panel yn ddigon mawr ar gyfer mis gwaethaf y gaeaf. Gwela
      [Maint pŵer a solar](/repeater-guide/#power).

## Wrth dy ddesg, dros USB {#usb}

- [ ] Mae'r bwrdd yn rhedeg cadarnwedd **Repeater**: mae `ver` yn dangos ei fersiwn. Gwela
      [Ei osod](/repeater-guide/#config).
- [ ] Ar fwrdd nRF52, mae'r ateb i `get bootloader.ver` yn cynnwys `OTAFIX`.
      Gwela [Ei ddiweddaru dros yr awyr](/repeater-guide/#update).
- [ ] Mae `get radio` yn dangos rhagosodiad dy ardal.
- [ ] Mae `get dutycycle` yn dangos 10. Gwela [Cylch dyletswydd](/repeater-guide/#duty-cycle).
- [ ] Mae cyfanswm `get tx` ac enillion dy antena yn aros o fewn 500 mW e.r.p. Gwela
      [Pŵer: e.r.p. a dy antena](/repeater-guide/#erp).
- [ ] Nid `password` yw'r cyfrinair gweinyddu mwyach.
- [ ] Mae `get guest.password` yn dangos cyfrinair.
- [ ] Mae `get name` yn dangos yr enw mae dy grŵp lleol yn ei ddefnyddio ar gyfer ei ailadroddyddion.
- [ ] Mae `get lat` a `get lon` yn dangos lleoliad y safle.
- [ ] Mae `get owner.info` yn dangos sut gall gweithredwyr eraill dy gyrraedd.
- [ ] Mae `region` yn dangos rhanbarthau dy ardal. Mae `get flood.max.advert` a
      `get flood.max.unscoped` yn dangos ei therfynau naid. Gwela
      [Cadw'r traffig yn isel](/guides/settings/#traffic).
- [ ] Rwyt ti wedi cadw'r allwedd breifat o `get prv.key` mewn lle diogel.
- [ ] Mae `clock` yn dangos yr amser cyfredol, yn UTC.
- [ ] Ar bŵer solar, mae `powersaving` yn dangos `on`.

## Ar y to {#roof}

- [ ] Mae'r antena wedi'i chysylltu cyn i'r ailadroddydd gael pŵer.
- [ ] Mae'r antena'n sefyll yn syth ar ben y mast, i ffwrdd o fetel. Gwela
      [Mowntio](/guides/antenna/#mounting).
- [ ] Mae pob cysylltydd awyr agored wedi'i selio, ac mae dolen ddiferu ar y cebl.
- [ ] Mae'r cas ar gau, gyda thwll awyru neu dwll draenio. Gwela
      [Caledwedd](/repeater-guide/#hardware).
- [ ] Mae label ar y blwch yn dweud sut i gysylltu â thi, gyda'r ddolen
      `meshcore-info.eu/found`. Mae'n esbonio i rywun sy'n dod o hyd iddo
      [beth yw'r blwch](/found-a-repeater/).

## Cyn i ti adael {#leave}

- [ ] O bell, mae dy gydymaith yn cyrraedd yr ailadroddydd yn yr ap.
- [ ] Rwyt ti wedi anfon `advert`, felly mae nodau ar draws y rhwyll yn dysgu am yr ailadroddydd.
- [ ] Mae dy [grŵp lleol](/community/) yn gwybod ei fod ar waith.
