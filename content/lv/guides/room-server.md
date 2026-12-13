---
title: Room server iestatīšana
lead: Room server ir ziņojumu dēlis tavai apkārtnei. Tie, kas bija ārpus sasniedzamības, vēlāk pieslēdzas un saņem nokavētos ierakstus.
description: 'Iestati MeshCore room server: ieraksti programmaparatūru, iestati priekšiestatījumu, nosaukumu un paroles, novieto to vietā, kur to sasniedz mesh tīkls, un pieslēdzies no lietotnes. Pārbaudīts ar programmaparatūru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e6b089dc'
  seeded: '2026-12-13'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', 'd5a2ba81', 'a2cac539', 'd9f101ec', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '7e664843', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'ab1e7d03', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Šī lapa atbilst MeshCore programmaparatūrai 1.19.0.

Kanāla ziņa sasniedz tikai tos, kas tajā brīdī ir sasniedzamības zonā. Room
server ierakstus saglabā. Kad tu pieslēdzies, tas tev nosūta nokavētos, ne
vairāk kā pēdējos 32. Vietējā grupa to izmanto paziņojumiem un sanāksmju
piezīmēm.

## Kas jāzina vispirms {#limits}

- **Ierakstus tas glabā tikai atmiņā.** Restarts vai strāvas pārtraukums tos
  izdzēš. Pieslēdz to stabilam barošanas avotam.
- **Tas nepārraida ziņas tālāk.** Šim nolūkam uz atsevišķas plates uzstādi
  [retranslatoru](/repeater-guide/).
- **Ierakstā ietilpst līdz 151 baitam**, mazliet mazāk nekā īsziņā.

## 1. Ieraksti programmaparatūru {#flash}

Der jebkura plate no [ierīču lapas](/devices/), pie kuras norādīts room server.
Atver [programmētāju](/firmware/flasher/), izvēlies savu plati un izvēlies
**Room server**.

MeshCore programmaparatūra darbojas uz LoRa platēm, nevis uz Raspberry Pi
datora. Tās pirmkodā ir room server versija priekš Raspberry Pi Pico W, nelielas
mikrokontrollera plates.

## 2. Iestati to ar USB {#setup}

Atstāj plati pieslēgtu USB kabelim. Atver [seriālo konsoli](/firmware/console/)
pārlūkā Chrome vai Edge un ievadi šīs komandas:

| Ko | Komanda |
| --- | --- |
| Tava apgabala priekšiestatījums | `set radio <freq>,<bw>,<sf>,<cr>` |
| Tā nosaukums | `set name <name>` |
| Administratora parole | `password <new password>` |
| Pievienošanās parole | `set guest.password <password>` |
| Tā atrašanās vieta, pēc izvēles | `set lat <lat>` un `set lon <lon>` |
| Restarts | `reboot` |

[Ieteicamie iestatījumi](/guides/settings/) uzskaita priekšiestatījumu vērtības pa
apgabaliem. Bez pareiza priekšiestatījuma room server mesh tīklu nedzird.

**Nomaini administratora paroli.** Sākumā tā ir `password`, un ikviens, kas ar to
pieslēdzas, kļūst par administratoru. Kopš 1.19 tai jāatšķiras no pievienošanās
paroles.

**Izvēlies pievienošanās paroli.** Lielākajai daļai būvējumu tā sākumā ir `hello`;
`get
guest.password` parāda tavu. Ikviens, kas to zina, var lasīt un rakstīt.
Dalies ar to ar cilvēkiem, kurus vēlies redzēt istabā.

**Ļauj citiem lasīt bez paroles**, ja vēlies: `set allow.read.only on` ielaiž
ikvienu lasīšanai, bet ne rakstīšanai. Pēc noklusējuma tas ir izslēgts, tāpēc
nepareiza parole atbildi nesaņem.

## 3. Novieto to {#place}

Novieto to vietā, kur to dzird kāds mesh tīkla retranslators. Tas ik pēc 47
stundām nosūta flood advert, lai citi to varētu pievienot. Pēc novietošanas
vienreiz ievadi `advert`, lai nevienam nav tik ilgi jāgaida.

## 4. Pieslēdzies no lietotnes {#login}

1. Atrodi room server savos kontaktos. Tas parādās, kad tevi ir sasniedzis tā
   advert.
2. Atver to un pieslēdzies ar paroli pievienošanai.
3. Nokavētie ieraksti pienāk pa vienam. Ierakstu raksti tāpat kā ziņu tērzēšanā.

Ar administratora paroli tev pieejami arī tā iestatījumi. Tad tu to pārvaldi
pa radio ar tām pašām komandām kā caur USB. Dažas komandas darbojas tikai caur
USB, piemēram, `set freq` un `erase`.

Ar `room.post <text>` tu publicē ziņu paša room server vārdā, piemēram,
paziņojumu.

Visas komandas ar to darbību un sākotnējo vērtību atradīsi lapā
[CLI komandas](/guides/cli/).
