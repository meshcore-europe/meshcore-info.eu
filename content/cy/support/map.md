---
title: Dydy dy nod ddim ar y map
lead: Mae dy nod yn gweithio, ond dydy map ddim yn ei ddangos. Mae pob map yn dod i wybod am nodau yn ei ffordd ei hun, felly gwiria'n gyntaf pa fap rwyt ti'n edrych arno.
description: Dydy dy nod MeshCore ddim ar y map? Ar fap MeshCore, rhaid i ti ychwanegu dy nod. Ar y MeshCore Analyzer, rhaid i arsylwr glywed ei advert. Mae angen lleoliad ar y ddau. Wedi'i wirio yn erbyn cadarnwedd 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-13'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Mae'r dudalen hon yn seiliedig ar gadarnwedd MeshCore 1.19.0. Ar y [dudalen mapiau](/map/)
fe weli di'r mapiau ar gyfer Ewrop ac ar gyfer pob gwlad.

## Map MeshCore {#meshcore-map}

Mae'r [map MeshCore](https://map.meshcore.io) yn dangos dim ond y nodau a ychwanegodd eu perchennog.
Does dim byd yn ymddangos ohono'i hun.

- **Dy gydymaith:** yn yr ap, agora'r ddewislen ar y dde uchaf, wedyn
  `Internet Map`, a dewisa `Add me to the Map`.
- **Dy ailadroddydd neu dy weinydd ystafell:** yn y rhestr gysylltiadau, agora'r
  ddewislen wrth ei ymyl, wedyn `Share`, a dewisa `Upload to Internet Map`.

Defnyddia'r un cydymaith i'w tynnu oddi yno eto.

## Y MeshCore Analyzer a mapiau byw eraill {#live}

Mae map byw yn dangos nod pan fydd arsylwr wedi clywed ei advert. Arsylwr ydy
ailadroddydd sy'n adrodd dros MQTT yr hyn mae'n ei glywed.

- **Anfona advert.** Yn ddiofyn, dim ond bob 47 awr mae ailadroddydd yn anfon
  advert gorlif. Ar ôl i ti osod un, anfona `advert` unwaith, drwy fewngofnodi o
  bell neu dros USB, fel bod y map yn dod i wybod amdano nawr.
- **Rhaid i arsylwr ei glywed.** Heb arsylwr yn agos atat ti, fydd dy adverts di byth
  yn cyrraedd y map. Ar dudalen [y rhwydwaith](/network/) fe weli di ble mae
  arsylwyr. Mae [MQTT ar dy arsylwr](/guides/mqtt/) yn esbonio sut i droi dy
  ailadroddydd dy hun yn un.

## Mae angen lleoliad ar bob map {#location}

Does gan nod heb leoliad ddim lle ar unrhyw fap. Ar gydymaith, gosoda'r lleoliad
yn yr ap. Ar ailadroddydd neu weinydd ystafell, gosoda fe gyda:

```
set lat 52.0907
set lon 5.1214
```

Defnyddia ledred a hydred safle'r ailadroddydd, nid rhai dy dŷ.

**Dal yn sownd?** Gofynna i dy [grŵp lleol](/community/), neu edrycha ar y
[problemau](/support/) eraill.
