---
title: Athsheoltóir a bhainistiú
lead: Logáil isteach mar riarthóir ón aip agus athraigh socruithe d'athsheoltóra thar an raidió. Ní gá duit dreapadh suas chuige. Tá an cábla USB ag teastáil do roinnt orduithe.
description: 'Cumraigh athsheoltóir MeshCore ó chian: logáil isteach mar riarthóir ón aip, athraigh a shocruithe thar an mogalra, socraigh a chlog, agus feic cad a dteastaíonn USB uaidh. Seiceáilte in aghaidh dochtearraí 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-13'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Tá an leathanach seo bunaithe ar dhochtearraí MeshCore 1.19.0. D'fhéadfadh ainmneacha na
roghchlár a bheith beagán difriúil ó leagan go leagan den aip.

Socraíonn tú athsheoltóir nua trí USB ar dtús: a réamhshocrú, a ainm agus a
phasfhocail. Taispeánann an [treoir athsheoltóra](/repeater-guide/#config) duit conas é sin a dhéanamh.
Nuair a bhíonn sé ar an mogalra, bainistíonn tú é ó áit ar bith a shroicheann an mogalra.

## Logáil isteach mar riarthóir {#login}

1. Aimsigh an t-athsheoltóir i do theagmhálaithe agus oscail é.
2. Logáil isteach le pasfhocal an riarthóra. Féach
   [athsheoltóir a shroichint](/support/reach-repeater/) mura bhfreagraíonn sé.
3. Oscail a shocruithe, nó a líne ordaithe chun orduithe a chlóscríobh.

Ar Android agus iOS, cuireann an aip ort fanacht idir iarratais, mura ndíghlasálann tú
an bhainistíocht chianda le ceannach san aip. Tá sí díghlasáilte cheana in aipeanna
Windows agus macOS. Féach [aipeanna MeshCore](/apps/#cost).

## Cad is féidir leat a athrú {#settings}

Tríd an raidió, úsáideann tú na horduithe céanna agus a úsáideann tú trí USB.
Seo iad na horduithe is minice a bheidh uait:

| Cad | Ordú |
| --- | --- |
| A ainm | `set name <name>` |
| A shuíomh | `set lat <degrees>` agus `set lon <degrees>` |
| A chlog, ó am do ghutháin | `clock sync` |
| Na huaireanta idir fógraí tuile | `set flood.advert.interval <hours>` |
| É a fhógairt anois | `advert` |
| Atosú | `reboot` |

**Úsáid luachanna do cheantair.** B'fhéidir gur athraigh do cheantar cuid de na
réamhluachanna, mar shampla na huaireanta idir fógraí. Liostaíonn
[Socruithe molta](/guides/settings/) iad de réir ceantair, leis na horduithe le
cóipeáil. Baineann an chuid [coinnigh an trácht íseal](/guides/settings/#traffic)
le gach ceantar.

**Socraigh an clog ó am go chéile.** Gan modúl cloig, cailleann athsheoltóir an
t-am gach uair a bhíonn briseadh cumhachta ann. Socraíonn `clock sync` é ó do ghuthán.

**Nuashonraigh é thar an aer.** Tosaíonn `start ota` nuashonrú dochtearraí ar
bhoird a thacaíonn leis. Tá na céimeanna sa [treoir athsheoltóra](/repeater-guide/#update).

## Cad a éilíonn USB {#usb}

Ní oibríonn roinnt orduithe ach trí USB, mar shampla `set freq` agus an t-athshocrú
monarchan `erase`. Má athraíonn tú an réamhshocrú tríd an raidió, d'fhéadfá tú féin
a ghearradh amach freisin: ní chloiseann an t-athsheoltóir do chompánach a thuilleadh.
Athraigh an réamhshocrú trí USB.

Tá gach ordú, lena fheidhm agus lena luach tosaigh, in
[orduithe CLI](/guides/cli/).
