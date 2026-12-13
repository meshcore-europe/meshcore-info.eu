---
title: Checklëscht fir de Repeater
lead: Kontrolléier däi Repeater, ier en eropgeet. All Linn seet, wat s du kontrolléiers, wéi e Kommando et weist a wéi e Guide et erkläert.
description: 'Eng Checklëscht fir e MeshCore-Repeater, ier en op en Daach oder e Mast kënnt: wat s du iwwer USB kontrolléiers, wéi s du en montéiers an den Test, ier s du fortgees.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-13'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

E Repeater um Daach ass schwéier z'erreechen. Préif en dofir, soulaang en nach op dengem Schreifdësch läit. De [Repeater-Guide](/repeater-guide/) erkläert all Schrëtt. D'Wäerter, wéi de Preset an d'Hop-Limitten, kommen aus den [Astellunge fir deng Géigend](/guides/settings/). Gëff d'Befeeler iwwer USB an, zum Beispill an der [serieller Konsol](/firmware/console/). Dës Lëscht riicht sech no der MeshCore-Firmware 1.19.0.

## Ier s de ufänks {#start}

- [ ] D'[Ofdeckungskaarten](/map/) oder deng [lokal Grupp](/community/) soen, datt
      d'Géigend e Repeater brauch. Kuck [Brauchs du een?](/repeater-guide/#need)
- [ ] De Proprietär vum Standuert ass d'accord, an du kanns de Repeater fir
      den Ënnerhalt erreechen. Kuck [E Repeater op dengem Gebai](/guides/host-a-repeater/).
- [ ] Batterie a Panel sinn op de schlechtste Wantermount ausgeluecht. Kuck
      [Stroum a Solar dimensionéieren](/repeater-guide/#power).

## Um Schreifdësch, iwwer USB {#usb}

- [ ] Um Board leeft d'**Repeater**-Firmware: `ver` weist hir Versioun. Kuck
      [Riicht en an](/repeater-guide/#config).
- [ ] Op engem nRF52-Board steet `OTAFIX` an der Äntwert op `get bootloader.ver`.
      Kuck [Iwwer d'Loft aktualiséieren](/repeater-guide/#update).
- [ ] `get radio` weist de Preset vun denger Géigend.
- [ ] `get dutycycle` weist 10. Kuck [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] `get tx` plus de Gewënn vun denger Antenn bleift bannent 500 mW e.r.p. Kuck
      [Leeschtung: e.r.p. an deng Antenn](/repeater-guide/#erp).
- [ ] D'Admin-Passwuert ass net méi `password`.
- [ ] `get guest.password` weist e Passwuert.
- [ ] `get name` weist den Numm, deen deng lokal Grupp fir hir Repeater benotzt.
- [ ] `get lat` a `get lon` weisen d'Positioun vum Standuert.
- [ ] `get owner.info` weist, wéi aner Bedreiwer dech erreechen.
- [ ] `region` weist d'Regioune vun denger Géigend. `get flood.max.advert` an
      `get flood.max.unscoped` weisen hir Hop-Limitten. Kuck
      [Den Traffic niddreg halen](/guides/settings/#traffic).
- [ ] Du hues de private Schlëssel aus `get prv.key` op enger sécherer Plaz gespäichert.
- [ ] `clock` weist déi aktuell Zäit, an UTC.
- [ ] Bei Solarstroum weist `powersaving` den Wäert `on`.

## Um Daach {#roof}

- [ ] D'Antenn ass ugeschloss, ier de Repeater Stroum kritt.
- [ ] D'Antenn steet riicht uewen um Mast, ewech vu Metall. Kuck
      [Montage](/guides/antenna/#mounting).
- [ ] All Stecker dobaussen ass ofgedicht, an de Kabel huet eng Drëpsschleef.
- [ ] D'Gehäis ass zou, mat engem Lëftungs- oder Oflafslach. Kuck
      [Hardware](/repeater-guide/#hardware).
- [ ] En Etikett op der Këscht seet, wéi een dech erreecht, mam Link
      `meshcore-info.eu/found`. Hien erkläert engem Fanner,
      [wat d'Këscht ass](/found-a-repeater/).

## Ier s de fortgees {#leave}

- [ ] Vu wäitem erreecht däin Companion de Repeater an der App.
- [ ] Du hues `advert` geschéckt, sou datt d'Noden am ganze Mesh de Repeater kenneléieren.
- [ ] Deng [lokal Grupp](/community/) weess, datt e leeft.
