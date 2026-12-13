---
title: Lista ta' kontroll għar-repeater
lead: Iċċekkja r-repeater tiegħek qabel ma ttellgħu. Kull linja tgħidlek x'għandek tiċċekkja, liema kmand juri dan u liema gwida tispjegah.
description: 'Lista ta'' kontroll għal repeater ta'' MeshCore qabel ma jitla'' fuq bejt jew arblu: x''tiċċekkja permezz tal-USB, kif twaħħlu, u t-test qabel ma titlaq.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-13'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Repeater fuq il-bejt diffiċli tilħqu, allura iċċekkjah sakemm għadu fuq l-iskrivanija tiegħek. Il-[gwida tar-repeater](/repeater-guide/) tispjega kull pass. Il-valuri, bħall-preset u l-limiti tal-hop, tiħodhom mill-[issettjar għaż-żona tiegħek](/guides/settings/). Ikteb il-kmandi bil-USB, pereżempju fil-[console serjali](/firmware/console/). Din il-lista timxi mal-firmware MeshCore 1.19.0.

## Qabel ma tibda {#start}

- [ ] Il-[mapep tal-kopertura](/map/) jew il-[grupp lokali tiegħek](/community/) juru
      li ż-żona teħtieġ repeater. Ara [Għandek bżonn wieħed?](/repeater-guide/#need)
- [ ] Is-sid tal-post ta l-kunsens tiegħu, u tista' tilħaq ir-repeater għall-manutenzjoni.
      Ara [Repeater fuq il-bini tiegħek](/guides/host-a-repeater/).
- [ ] Il-batterija u l-pannell għandhom daqs biżżejjed għall-agħar xahar tax-xitwa. Ara
      [Id-daqs tal-enerġija u tal-pannell solari](/repeater-guide/#power).

## Fuq il-mejda, permezz tal-USB {#usb}

- [ ] Il-bord iħaddem il-firmware **Repeater**: `ver` juri l-verżjoni tiegħu. Ara
      [Issettjah](/repeater-guide/#config).
- [ ] Fuq bord nRF52, it-tweġiba għal `get bootloader.ver` fiha `OTAFIX`.
      Ara [Aġġornah bla wajers](/repeater-guide/#update).
- [ ] `get radio` juri l-preset taż-żona tiegħek.
- [ ] `get dutycycle` juri 10. Ara [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] `get tx` flimkien mal-gain tal-antenna tiegħek ma jaqbiżx 500 mW e.r.p. Ara
      [Il-qawwa: e.r.p. u l-antenna tiegħek](/repeater-guide/#erp).
- [ ] Il-password tal-admin m'għadhiex `password`.
- [ ] `get guest.password` juri password.
- [ ] `get name` juri l-isem li l-grupp lokali tiegħek juża għar-repeaters tiegħu.
- [ ] `get lat` u `get lon` juru l-pożizzjoni tas-sit.
- [ ] `get owner.info` juri kif l-operaturi l-oħra jikkuntattjawk.
- [ ] `region` juri r-reġjuni taż-żona tiegħek. `get flood.max.advert` u
      `get flood.max.unscoped` juru l-limiti tal-hop tagħha. Ara
      [Naqqas it-traffiku](/guides/settings/#traffic).
- [ ] Ħżint iċ-ċavetta privata minn `get prv.key` f'post sigur.
- [ ] `clock` juri l-ħin attwali, f'UTC.
- [ ] Jekk taħdem bl-enerġija solari, `powersaving` juri `on`.

## Fuq il-bejt {#roof}

- [ ] L-antenna mwaħħla qabel ma r-repeater jingħata l-elettriku.
- [ ] L-antenna wieqfa fuq nett tal-arblu, 'il bogħod mill-metall. Ara
      [L-immuntar](/guides/antenna/#mounting).
- [ ] Kull konnettur fil-beraħ issiġillat, u l-kejbil għandu drip loop.
- [ ] Il-kaxxa magħluqa, b'toqba għall-ventilazzjoni jew għad-drenaġġ. Ara
      [Hardware](/repeater-guide/#hardware).
- [ ] Tikketta fuq il-kaxxa tgħid kif jistgħu jikkuntattjawk, bil-link
      `meshcore-info.eu/found`. Tispjega lil min isibha
      [x'inhi l-kaxxa](/found-a-repeater/).

## Qabel ma titlaq {#leave}

- [ ] Mill-bogħod, il-companion tiegħek jilħaq ir-repeater fl-app.
- [ ] Bgħatt `advert`, biex in-nodes fil-mesh kollu jsiru jafu bir-repeater.
- [ ] Il-[grupp lokali tiegħek](/community/) jaf li r-repeater qed jaħdem.
