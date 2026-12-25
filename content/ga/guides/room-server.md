---
title: Freastalaí seomra a shocrú
lead: Is clár fógraí do do cheantar é freastalaí seomra. Logálann daoine a bhí as raon isteach níos déanaí, agus faigheann siad na postálacha a chaill siad.
description: 'Socraigh freastalaí seomra MeshCore: lódáil na dochtearraí, socraigh an réamhshocrú, an t-ainm agus na pasfhocail, cuir é áit a sroicheann an mogalra é, agus logáil isteach ón aip. Seiceáilte in aghaidh dochtearraí 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Leanann an leathanach seo dochtearraí MeshCore 1.19.0.

Ní shroicheann teachtaireacht chainéil ach na daoine atá i raon ag an nóiméad sin.
Coinníonn freastalaí seomra na postálacha. Nuair a logálann tú isteach, seolann
sé chugat na cinn a chaill tú, suas leis na 32 is déanaí. Úsáideann grúpa
áitiúil ceann le haghaidh fógraí agus nótaí cruinnithe.

## Rudaí le fios agat ar dtús {#limits}

- **Ní choinníonn sé postálacha ach sa chuimhne.** Scriosann atosú nó cliseadh cumhachta iad. Tabhair cumhacht chobhsaí dó.
- **Ní dhéanann sé athsheoladh de réir réamhshocraithe.** Chuige sin, cuir [athsheoltóir](/repeater-guide/) ar bhord ar leith.
- **Coinníonn postáil suas le 151 beart**, beagán níos lú ná teachtaireacht téacs.

## 1. Lódáil na dochtearraí {#flash}

Oibríonn aon bhord ar an [leathanach gléasanna](/devices/) a liostaíonn
freastalaí seomra. Oscail an [lódálaí](/firmware/flasher/), roghnaigh do bhord
agus roghnaigh **Room server**.

Ritheann dochtearraí MeshCore ar bhoird LoRa, ní ar ríomhaire Raspberry Pi.
Tá leagan freastalaí seomra ina fhoinse don Raspberry Pi Pico W, bord beag
micrea-rialaitheora.

## 2. Socraigh suas thar USB é {#setup}

Fág an bord ar an gcábla USB. Oscail an [consól sraitheach](/firmware/console/) in Chrome, Edge nó Opera agus clóscríobh na horduithe seo:

| Cad | Ordú |
| --- | --- |
| Réamhshocrú do cheantair | `set radio <freq>,<bw>,<sf>,<cr>` |
| A ainm | `set name <name>` |
| Pasfhocal an riarthóra | `password <new password>` |
| Pasfhocal le dul isteach | `set guest.password <password>` |
| A shuíomh, roghnach | `set lat <lat>` agus `set lon <lon>` |
| Atosú | `reboot` |

Liostaíonn [Socruithe molta](/guides/settings/) luachanna an réamhshocraithe do gach
ceantar. Gan an réamhshocrú ceart, ní chloiseann an freastalaí seomra an mogalra.

**Athraigh pasfhocal an riarthóra.** Is `password` é ar dtús, agus éiríonn riarthóir
de dhuine ar bith a logálann isteach leis. Ó 1.19 ar aghaidh, caithfidh sé a bheith
difriúil ón bpasfhocal le dul isteach.

**Roghnaigh an pasfhocal le dul isteach.** Tosaíonn formhór na dtógálacha le `hello`;
taispeánann `get
guest.password` an ceann atá agatsa. Is féidir le gach duine a bhfuil sé ar
eolas aige léamh agus postáil. Roinn é leis na daoine ba mhaith leat sa seomra.

**Lig do dhaoine eile léamh gan pasfhocal**, más maith leat: ligeann
`set allow.read.only on` d'aon duine isteach le léamh, ach ní le postáil. Tá sé
múchta de réir réamhshocraithe, mar sin ní fhaigheann pasfhocal mícheart freagra.

## 3. Cuir in áit é {#place}

Cuir é áit a gcloiseann athsheoltóir den mhogalra é. Seolann sé fógra tuile gach
47 uair an chloig, ionas gur féidir le daoine eile é a chur leo. Clóscríobh
`advert` uair amháin tar éis duit é a chur in áit, ionas nach gá d'aon duine
fanacht chomh fada sin.

## 4. Logáil isteach ón aip {#login}

1. Aimsigh an freastalaí seomra i do theagmhálaithe. Feictear é nuair a
   shroich a fhógra thú.
2. Oscail é agus logáil isteach leis an bpasfhocal le dul isteach.
3. Tagann na postálacha a chaill tú isteach ceann ar cheann. Scríobh postáil
   mar a scríobhfá teachtaireacht i gcomhrá.

Tugann an pasfhocal riarthóra rochtain ar a shocruithe freisin. Bainistíonn tú
ansin é thar an raidió, leis na horduithe céanna agus thar USB. Ní oibríonn
roinnt orduithe ach thar USB, mar shampla `set freq` agus `erase`.

Postálann `room.post <text>` teachtaireacht mar an freastalaí seomra féin, mar
shampla fógra.

Tá gach ordú, lena bhfeidhm agus a luach tosaigh, ar an leathanach
[Orduithe CLI](/guides/cli/).
