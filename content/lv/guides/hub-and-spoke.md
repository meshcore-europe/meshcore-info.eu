---
title: 'Hub and spoke: mugurkauls mesh tīklam?'
lead: Daži augsti novietoti retranslatori kā mugurkauls, ap tiem nelielas companion šūnas. Šeit uzzināsi, ko tas atrisinātu, kāpēc MeshCore to šodien nevar un kas tev jau tagad dod lielāko daļu ieguvuma.
description: 'Hub and spoke MeshCore tīklā: mugurkauls savā frekvencē vai 2.4 GHz joslā ar vietējām šūnām. Ko tas atrisinātu, kas to kavē programmaparatūrā 1.19.0 un kas darbojas jau šodien.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Šī ideja parādās katru reizi, kad vietējais mesh tīkls kļūst pārpildīts. MeshCore
to šodien nevar. Ar reģioniem, mazāk retranslatoriem un vairāk companion
mezgliem tu iegūsti lielāko daļu solītā, ar to pašu programmaparatūru, kas
tev jau ir. Šī lapa atbilst MeshCore programmaparatūrai 1.19.0.

## Ideja {#idea}

Hub and spoke sadala mesh tīklu divos slāņos, līdzīgi kā Wi-Fi piekļuves
punkti birojā:

- **Mugurkauls.** Daži retranslatori augstās vietās pārsūta datplūsmu starp
  apgabaliem, savā frekvencē vai 2.4 GHz joslā.
- **Šūnas.** Ap katru mugurkaula vietu ir aptuveni 10 km šūna ar 1 līdz 3
  retranslatoriem. Kaimiņu šūnas izmanto dažādas frekvences, tāpēc tās
  neaizņem cita citai ētera laiku.

Retranslators pārsūta ziņas visiem. Companion ir mezgls, no kura tu sūti
ziņas, un tas ir savienots pārī ar tavu tālruni. Šūnā companion mezgli
sazinās caur saviem retranslatoriem, un pa mugurkaulu iet tikai datplūsma uz
tālākām vietām.

## Kāpēc tas vilina {#why}

Visi mezgli, kas dzird cits citu, dala vienu kanālu. Vienlaikus sūtīt var
tikai viens no tiem. Katrs retranslators sūta ne vairāk kā 360 sekundes
stundā: tas ir 10% [darba cikls](/repeater-guide/#duty-cycle). Ar SF7
priekšiestatījumu, piemēram, Netherlands, īsa kanāla ziņa aizņem aptuveni
0,23 sekundes, tāpēc viens retranslators stundā pārsūta aptuveni 1500
šādu ziņu.

Katrs flood prasa vienu pārraidi no katra retranslatora, kas to dzird. Ja 5
retranslatori ir cits cita dzirdamības zonā, viena ziņa izskan ēterā 6 reizes.
Iedomājies pilsētu, kur 10 000 cilvēku katrs nosūta vienu ziņu. Ar 1500
ziņām stundā tas katram retranslatoram nozīmē vairāk nekā 6 stundas
raidīšanas.

Hub and spoke samazina abus skaitļus. Katra šūna saņem savu kanālu, un ziņa
paliek savā šūnā, ja vien tā nav domāta tālākai vietai.

## Kāpēc MeshCore to šodien nevar {#why-not}

**Mezglam ir viens radio vienā frekvencē.** Retranslators klausās un sūta
tajā frekvencē, ko tu iestati. Lai pārsūtītu datplūsmu starp šūnu un
mugurkaulu citā frekvencē, tev vajag 2 plates, kas savienotas ar tiltu.
MeshCore to atbalsta: pa seriālo kabeli vai pa ESP-NOW, Espressif Wi-Fi
savienojumu starp ESP32 platēm (`get bridge.type`).

**Tilts pārsūta visu.** Tilts nodod uz otru pusi visu, ko sūta tā
retranslators. Otrā puse to atkal izplata ar flood. Bez
[reģioniem](/guides/settings/#traffic) katrs flood no katras šūnas sasniedz
katru citu šūnu, un mugurkauls neko neietaupa. Šeit darbu dara reģioni, nevis
atsevišķā frekvence.

**Companion mezgli nemaina šūnas.** Companion izmanto vienu frekvenci, ko tu
iestati lietotnē. MeshCore nevar ievietot companion šūnā vai pārcelt to uz
nākamo šūnu, kad tu ceļo. Abam vajadzētu jaunu programmaparatūru katrā
companion un lietotni, kas šajā procesā piedalās.

**Joslā ir vieta 4 kanāliem.** MeshCore Eiropas priekšiestatījumi atrodas
diapazonā no 869.40 līdz 869.65 MHz, 250 kHz platumā. Tur ietilpst 4 kanāli
pa 62.5 kHz. Katrs mezgls katrā kanālā ievēro 10% darba ciklu. Turklāt divi
radio vienā kārbā kaimiņu kanālos apdullina viens otru: kamēr viens sūta,
otrs maz ko dzird.

**2.4 GHz signāls sniedzas mazāk tālu.** 2.4 GHz joslā mezgls drīkst izstarot ne
vairāk kā 100 mW e.i.r.p., ieskaitot antenas pastiprinājumu. 869 MHz joslā
retranslators drīkst izstarot 500 mW e.r.p., turklāt frekvencē, kas sniedzas
tālāk. Lai 2.4 GHz savienojums strādātu 10 km attālumā, vajag tiešu
redzamību un paraboliskās antenas abos galos: fiksētu savienojumu
starp 2 mastiem, nevis tīklu, kas mainās pats.

**Neviens nepārvalda mesh tīklu.** Ikviens var uzstādīt retranslatoru uz
jebkura jumta, ar jebkuriem iestatījumiem. Mugurkauls darbojas tikai tad, ja
augsto vietu īpašnieki vienojas par frekvencēm, reģioniem un to, kurš ar
kuru savienojas. Tam vajag vietējo grupu, nevis programmaparatūras funkciju.

## Kas darbojas šodien {#today}

Ar programmaparatūru 1.19.0 šie soļi dod lielāko daļu no tā, ko sola hub and
spoke:

- **Mazāk retranslatoru, vairāk companion mezglu.** Ja mesh tīkls tevi jau
  sasniedz, companion pie bēniņu loga nepievieno datplūsmu. Retranslators
  tajā pašā vietā pievieno pārraidi katram flood. Skaties
  [vai tev tāds vajag?](/repeater-guide/#need)
- **Reģioni kā šūnas.** Ieliec katru retranslatoru tikai tajos reģionos, ko
  tas apkalpo. Tad ziņa uz `nl-ov-zwo` paliek pie šīs grupas
  retranslatoriem. Tā ir šūna, tikai bez savas frekvences.
- **Lēcienu ierobežojumi.** Ar `set flood.max.unscoped 1` un
  `set flood.max.advert 3` datplūsma bez reģiona paliek tuvu mājām.
  [Ieteicamajos iestatījumos](/guides/settings/#traffic) tie ir norādīti
  katram apgabalam.
- **Saskaņotas augstās vietas.** Plāno tos dažus retranslatorus, kas savieno
  apgabalus, kopā ar savu [vietējo grupu](/community/): kur tie stāv, kurus
  reģionus tie apkalpo un ar kādu jaudu tie raida.
- **Neielaid flood vētras.** Lapā [Padari mesh tīklu noturīgu](/guides/resilient/)
  uzzināsi, kā pamanīt flood vētru un kurš iestatījums to aptur.

## Avoti {#sources}

- MeshCore 1.19.0 komandu apraksts:
  [tilts, reģioni un lēcienu ierobežojumi](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- No 869.40 līdz 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  1. pielikums, josla h1.7. Skaties [tiesiskos ierobežojumus](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  4.3.2.2. punkts: ne vairāk kā 20 dBm (100 mW) e.i.r.p. Pārbaudīts 2026. gada
  15. decembrī.
