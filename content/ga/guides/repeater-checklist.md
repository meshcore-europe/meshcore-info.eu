---
title: Seicliosta athsheoltóra
lead: Seiceáil d'athsheoltóir sula gcuireann tú suas é. Ainmníonn gach líne an rud le seiceáil, an t-ordú a thaispeánann é agus an treoir a mhíníonn é.
description: 'Liosta seiceála d''athsheoltóir MeshCore sula dtéann sé ar dhíon nó ar chrann: cad atá le seiceáil thar USB, conas é a fheistiú, agus an tástáil sula bhfágann tú.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-13'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Is deacair teacht ar athsheoltóir ar dhíon, mar sin seiceáil é agus é fós ar do dheasc. Míníonn an [treoir athsheoltóra](/repeater-guide/) gach céim. Tagann na luachanna, mar shampla an réamhshocrú agus na teorainneacha léime, ó na [socruithe do do cheantar](/guides/settings/). Clóscríobh na horduithe trí USB, mar shampla sa [chonsól sraitheach](/firmware/console/). Baineann an liosta seo le dochtearraí MeshCore 1.19.0.

## Sula dtosaíonn tú {#start}

- [ ] Deir na [léarscáileanna clúdaigh](/map/) nó do [ghrúpa áitiúil](/community/) go bhfuil
      athsheoltóir ag teastáil sa cheantar. Féach [An bhfuil ceann ag teastáil uait?](/repeater-guide/#need)
- [ ] Tá úinéir an láithreáin tar éis aontú, agus is féidir leat teacht ar an athsheoltóir
      chun é a chothabháil. Féach [Athsheoltóir ar d'fhoirgneamh](/guides/host-a-repeater/).
- [ ] Tá an cadhnra agus an painéal mór go leor don mhí gheimhridh is measa. Féach
      [Méid na cumhachta agus an phainéil ghréine](/repeater-guide/#power).

## Ag do dheasc, trí USB {#usb}

- [ ] Tá na dochtearraí **Repeater** ar an mbord: taispeánann `ver` a leagan. Féach
      [Socraigh é](/repeater-guide/#config).
- [ ] Ar bhord nRF52, tá `OTAFIX` san fhreagra ar `get bootloader.ver`.
      Féach [Nuashonraigh é thar an aer](/repeater-guide/#update).
- [ ] Taispeánann `get radio` réamhshocrú do cheantair.
- [ ] Taispeánann `get dutycycle` 10. Féach [Timthriall dualgais](/repeater-guide/#duty-cycle).
- [ ] Fanann `get tx` móide gnóthachan d'aeróige laistigh de 500 mW e.r.p. Féach
      [Cumhacht: e.r.p. agus d'aeróg](/repeater-guide/#erp).
- [ ] Ní `password` an focal faire riaracháin a thuilleadh.
- [ ] Taispeánann `get guest.password` focal faire.
- [ ] Taispeánann `get name` an t-ainm a úsáideann do ghrúpa áitiúil dá athsheoltóirí.
- [ ] Taispeánann `get lat` agus `get lon` suíomh an láithreáin.
- [ ] Taispeánann `get owner.info` conas a théann oibreoirí eile i dteagmháil leat.
- [ ] Taispeánann `region` réigiúin do cheantair. Taispeánann `get flood.max.advert` agus
      `get flood.max.unscoped` a theorainneacha léime. Féach
      [Coinnigh an trácht íseal](/guides/settings/#traffic).
- [ ] Tá an eochair phríobháideach ó `get prv.key` stóráilte agat in áit shábháilte.
- [ ] Taispeánann `clock` an t-am reatha, in UTC.
- [ ] Ar chumhacht ghréine, taispeánann `powersaving` `on`.

## Ar an díon {#roof}

- [ ] Tá an aeróg ceangailte sula bhfaigheann an t-athsheoltóir cumhacht.
- [ ] Tá an aeróg ina seasamh go hingearach ar bharr an chrainn, glan ó mhiotal. Féach
      [Feistiú](/guides/antenna/#mounting).
- [ ] Tá gach nascóir amuigh faoin aer séalaithe, agus tá lúb sileála ar an gcábla.
- [ ] Tá an cás dúnta, agus gaothaire nó poll draenála ann. Féach
      [Crua-earraí](/repeater-guide/#hardware).
- [ ] Insíonn lipéad ar an mbosca conas teagmháil a dhéanamh leat, agus an nasc
      `meshcore-info.eu/found` air. Míníonn sé don té a aimsíonn é
      [cén rud é an bosca](/found-a-repeater/).

## Sula n-imíonn tú {#leave}

- [ ] Ó chian, sroicheann do chompánach an t-athsheoltóir san aip.
- [ ] Tá `advert` seolta agat, ionas go bhfaigheann nóid ar fud an mhogalra eolas faoin athsheoltóir.
- [ ] Tá a fhios ag do [ghrúpa áitiúil](/community/) go bhfuil sé ag obair.
