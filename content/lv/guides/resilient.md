---
title: Padari tīklu noturīgu
lead: Vai tīkls tavā apkārtnē ir lēns vai pilns ar atkritumiem? Noskaidro cēloni, ieslēdz retranslatorā iestatījumu, kas to aptur, un pastāsti vietējai grupai.
description: 'Pārpludinājumi un spams MeshCore tīklā: kā atpazīt katru veidu, kurš retranslatora iestatījums palīdz, kā pamanīt pārpludinājumu un atrast tā avotu.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '24d9791e'
  seeded: '2026-12-18'
  fields: {title: '33ec7ac8', lead: '780da19b', description: '1826e5e8'}
  sections: ['68ca5d36', 'c4df52b3', 'e6451420', 'f4cc9cad', '85eed9f2', 'e9193e3e', 'a3cc1a5d', '3e3554f1', '036abbc7', 'f348e208']
  blocks: ['68ca5d36', 'c9cfbe6c', 'bcb31992', 'de7f60e4', '1fa88772', '3f7df4cf', '25f34d1d', 'c3c3ea52', 'ade4303a', 'ca345747', '2bcea703', '871a7661', '2690aacf', 'a4aec3a1', 'd6da27c6', 'e8405458', 'f9150ee6', '0a314e18', '4b03ccd5', 'ff5fffa6', '695adde7', 'eba5a5b5', '836e0bac', '3497c5e8', '71c78fa1', 'a56b38b3', '6a315252', '7c84dc56', '682e08e6', '258d7a27', '67ef8637', '53af1400', '0dbebf97', 'ac0dca3c', '2d049f37', '9f055f50', 'ae90facc']
---

Vai ziņas pienāk vēlu vai nepienāk vispār? Vai Public pildās ar atkritumiem? Tas ir
pārpludinājums: vairāk datplūsmas, nekā tīkls spēj pārnest, un to kāds sūta kļūdas
pēc vai ar nodomu. Atrodi to, ko redzi, tālāk dotajās tabulās. Katrā rindā ir nosaukts iestatījums,
kas to aptur. Ieslēdz to savā retranslatorā, mezglā, kas pārsūta ziņas tālāk. Pēc tam
pastāsti par to savai [vietējai grupai](/community/), lai apkārtējie retranslatori
darītu to pašu. Katrs retranslators, kas atmet pārpludinājumu, atstāj ēterlaiku
visiem pārējiem.

## Pārpludinājumi kļūdas pēc {#mistake}

Pārpludinājumu kļūdas pēc rada mezgls, kura īpašnieks par to nezina. Tas beidzas,
tiklīdz īpašnieks to uzzina. Tālāk tabulās pieteikums (advert) ir sveiciens, ko
mezgls sūta, lai citi to varētu atrast.

Tabulās minētie iestatījumi balstās uz to, ko dara programmaparatūra. Ne visi no
tiem jau ir apturējuši pārpludinājumu īstā tīklā.

{{< callout type="warning" >}}
Dažiem šīs lapas iestatījumiem vajag DMC programmaparatūru. Standarta **MeshCore** 1.19.0
versijā ir reģioni, lēcienu ierobežojumi `flood.max.*`, cilpu noteikšana un darba
cikls. Pakešu filtru (noteikumus, ar kuriem tavs retranslators atmet nevajadzīgās paketes) nodrošina
**DMC programmaparatūra** no
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Tā nodrošina arī darba
cikla ierobežošanu un companion filtru. Šī lapa atbilst DMC
1.19.0.1 izstrādes versijai no 2026. gada 5. decembra (`99e4f96`). Lapā
[pakešu filtrs](/guides/filter/#firmware) ir norādīts, kur to iegūt.
{{< /callout >}}

| Ko tu redzi | Kas tas ir | Kas palīdz |
| --- | --- | --- |
| Viens mezgls dienu un nakti sūta pieprasījumus retranslatoriem, un mesh tīkls vairākas dienas paliek lēns | Mājas automatizācijas sistēma vai bots, kas pārāk bieži vaicā retranslatoriem to statusu | `filter on`. Tad pakešu filtrs palaiž cauri 5 pieprasījumus minūtē. Paziņo īpašniekam. |
| Kanālā katru minūti parādās viena veida ziņa | Bots, kas publicē pārāk bieži | [Bloķē kanālu](/guides/filter/#channel) vai [palēnini sūtītāju](/guides/filter/#sender). Paziņo īpašniekam. |
| Nesalasāmas ziņas kanālā Public un citos kanālos | Mezgls ar bojātu programmaparatūru vai nepareiziem radio iestatījumiem | `filter malformed on` tās atmet kanālā Public. Paziņo īpašniekam. |
| Viena mezgla advert ik pēc dažām minūtēm | Mezgls, kuram iestatīts sūtīt advert pārāk bieži | `filter advert 24` palaiž cauri katra mezgla advert reizi dienā. `set flood.max.advert 3` notur advert 3 lēcienu robežās. |
| Ziņas no tālienes ar reģioniem, kas nav no šejienes | Tilts, kas savieno mesh tīklus caur internetu | `set flood.max.unscoped 1`, un iekļauj savu retranslatoru tikai tajos [reģionos, kurus tas apkalpo](/guides/settings/#traffic). |
| Viena un tā pati ziņa iet cauri atkal un atkal, un tās ceļā tava retranslatora ID ir vairāk nekā vienreiz | Retranslators, kas maina paketes un pārsūta tās tālāk, tāpēc tās riņķo pa cilpu | Cilpu noteikšana pēc noklusējuma darbojas režīmā `minimal`. `set loop.detect moderate` cilpu atmet ātrāk. |

## Pārpludinājumi ar nodomu {#purpose}

Daži pārpludinājumi ir spams: atkritumi, ko kāds sūta ar nodomu aizsprostot tīklu.
Sūtītājs maina vārdus, atslēgas un ceļus, tāpēc neviens atsevišķs noteikums
pārpludinājumu neaptur.

| Ko tu redzi | Kas tas ir | Kas palīdz |
| --- | --- | --- |
| Daudz jaunu mezglu ar nejaušiem vārdiem, katram sava jauna atslēga | Viltoti advert | `filter rate 04 5 60` palaiž cauri 5 advert minūtē. `filter advert` nepalīdz: katrs advert nāk no [jaunas atslēgas](#forged). |
| Ziņas ar nesalasāmu tekstu no izdomātiem sūtītājiem, bieži datētas vairāk nekā pirms gada | Kanālu spams | `filter malformed on` tās atmet kanālā Public. `filter age 60` atmet ziņas ar vecu datumu kanālā Public un [uzraudzītajos kanālos](/guides/filter/#settings), kā arī ziņas ar datumu nākotnē. |
| Līdz 200 tiešo ziņu minūtē uz mezgliem, kas neeksistē, un atpakaļ nenāk neviens apstiprinājums | Tiešo ziņu pārpludinājums | `filter rate 02 5 60`. Tava lietotne šīs ziņas nerāda, novērotājs gan tās rāda. |
| Pieprasījumu sērijas no viena mezgla uz desmitiem citu mezglu | Pieprasījumu spams | Ar `filter on` pakešu filtrs palaiž cauri 5 pieprasījumus minūtē. |
| Ziņa atgriežas pēc 10 līdz 20 minūtēm, ar gandrīz tādu pašu ceļu | Atkārtojums: vēlreiz nosūtīta kopija | Retranslators atceras pēdējās 160 paketes, ko redzējis, tāpēc noslogotā mesh tīklā vēlāka kopija atkal iet cauri. `filter age` atmet grupas ziņu, kas ir vecāka, nekā tu atļauj. |
| Ziņas no Public, ko kāds nosūta vēlreiz izdomāta sūtītāja vārdā, dažreiz ar vecu datumu | Atbalss spams | `filter age 60`. `filter malformed on` atmet arī ziņas, kuru datums atšķiras vairāk nekā par nedēļu. |
| Ziņa ik pēc dažām sekundēm vairākos kanālos, katru reizi no cita jauna vārda, ar parastiem jautājumiem | Botu vilnis | `filter rate 05 10 60` un [bloķē kanālus](/guides/filter/#channel), ko tavā apkārtnē neizmanto. Katrs vārds ir jauns, tāpēc [sūtītāja noteikumi](#forged) to nenoķer. |

Companion ierīcē, mezglā, no kura tu raksti, pret spamu nekas nav jāiestata: šīs pamācības iestatījumi ir retranslatoriem. Neatbildi uz spamu, jo katra atbilde tērē ētera laiku visiem tev apkārt. [MeshCore Analyzer](https://meshcore-analyzer.eu/) lapa “Kanāli” atzīmē spamu, un tajā ir poga, ar ko to paslēpt.

## Kas ir palīdzējis {#worked}

Vietējās grupas ir apturējušas pārpludinājumus ar šādiem soļiem:

1. **Pastāsti īpašniekam.** Pārpludinājums kļūdas pēc beidzas, tiklīdz īpašnieks par to
   uzzina. Uzraksti viņam draudzīgu ziņu.
2. **Nereaģē tīklā.** Atbilde parāda spameram, ka spams darbojas.
3. **Palūdz ierīkot novērotājus.** Novērotājs ir mezgls, kas pa MQTT ziņo par katru dzirdēto
   paketi. Jo vairāk novērotāju ir tev apkārt, jo ātrāk tu redzi, kur pārpludinājums
   ienāk tīklā. Pārvērt savu retranslatoru par novērotāju ar
   [MQTT novērotājā](/guides/mqtt/).
4. **Atrodi avotu.** Novērotāji parāda apgabalu, kurā atrodas sūtītājs. Pēdējo kilometru
   cilvēki iet kājām ar radio rokās. Skati sadaļu
   [Atrodi avotu](#source).
5. **Iekustini vietējo grupu.** Viens retranslators ar pareiziem iestatījumiem palīdz.
   Visi apgabala retranslatori kopā aptur pārpludinājumu. Tava
   [vietējā grupa](/community/) panāk, ka katrs īpašnieks šo iestatījumu ieslēdz.

## Izdomāti sūtītāji un ceļi {#forged}

Šīs paketes daļas raksta sūtītājs, un nekas tās nepārbauda:

- **Sūtītāja vārds.** Kanāla ziņā vārds ir daļa no teksta. Ikviens, kam ir kanāla
  atslēga, var ierakstīt jebkuru vārdu.
- **Ceļa sākums.** Katrs retranslators pievieno savu ID ceļa beigās. Nekas nepārbauda
  ID, kas tur jau bija, tāpēc sūtītājs var sākt ceļu ar izdomātiem ID. Ceļa beigas ir
  īstas.

{{< forged-path >}}

Tāpēc `filter sender` un `filter path` aptur sūtītāju tikai līdz brīdim, kad tas
nomaina vārdu vai ceļu. Ja daļa vārda vai teksta paliek nemainīga, noteikums
šai daļai joprojām darbojas: skati
[Sūtītājs, kas maina vārdu](/guides/filter/#changing-name). [Ceļa bloķēšana](/guides/filter/#path) atmet arī
tā retranslatora īsto datplūsmu, kura ID tajā norādīts. Biežuma ierobežojumi, lēcienu
ierobežojumi, vecuma un bojāto ziņu pārbaudes, kanālu bloķēšana, reģioni un darba
cikls turpina darboties.

## Iestatījumi pret jebkuru pārpludinājumu {#always}

Tie palīdz jebkam, kas mesh tīklā sūta flood:

- **Darba cikls 10%.** Tad tavs retranslators nekad neraida vairāk, nekā atļauj likums,
  lai arī kas ienāktu. Par to raksta
  [retranslatoru ceļvedī](/repeater-guide/#duty-cycle).
- **Reģioni un lēcienu ierobežojumi.** Reģions ir apgabals, kurā ziņa paliek.
  Retranslators pārsūta tikai to reģionu ziņas, kuri tam ir iestatīti, un `flood.max.*`
  notur datplūsmu tuvumā. Abi ir aprakstīti sadaļā
  [Samazini datplūsmu](/guides/settings/#traffic).
- **Pakešu filtrs noslogotam retranslatoram.** [Gatavie iestatījumi](/guides/filter/#busy)
  uz pusi samazina grupas ziņas un pieteikumus. Vispirms izmēģini tos
  [dry-run režīmā](/guides/filter/#dryrun): tas tikai saskaita, ko atmestu.
- **Kompanjona filtrs DMC programmaparatūrā.** Tavs kompanjons, mezgls, no kura tu sūti
  ziņas, notur atkritumus ārpus tavas lietotnes. Tas paslēpj bojātas un vecas ziņas,
  kā arī ziņas no retranslatora, sūtītāja vai ar vārdu, ko tu bloķē. Sūtītāja vai vārda
  noteikums paslēpj ziņu tikai no tevis: citi to joprojām saņem.

### Darba cikla ierobežošana {#gate}

DMC programmaparatūrā tavs retranslators noslodzes laikā var dot prioritāti savam
reģionam. Kad tas pēdējā minūtē ir raidījis vairāk nekā 35% laika, tas pārtrauc
pārsūtīt ziņas bez reģiona. Ja noslodze saglabājas, tas pēc tam atmet plašāko reģionu,
pa vienam līmenim. Retranslatora paša reģiona ziņas vienmēr iet cauri. Tas darbojas tikai tad, ja
tavā retranslatorā ir iestatīti reģioni. Ieslēdz to un pārbaudi:

```text
set dc.gate on
get dc.gate.status
```

{{< dc-gate >}}

Tas, ko tas atmet, neparādās `filter stats` izvadē. Kad retranslators atkal ir kluss,
reģioni atgriežas, vispirms iekšējie. Tas sākas zem 25%: 35% slieksnis mīnus
rezerve 10. Šīs vērtības maini ar `set dc.gate.thresh` un `set dc.gate.hyst`. Iestati
rezervi mazāku par slieksni, citādi reģioni nekad neatgriezīsies. 1% apakšjoslā labāk
der slieksnis no 10 līdz 15.

## Pamani pārpludinājumu {#see}

Tava lietotne rāda tikai to, kas sasniedz tevi. Tiešo ziņu pārpludinājumu neesošiem
mezgliem dzird tikai novērotājs. Katrs novērotājs ziņo vietnei
[MeshCore Analyzer](https://meshcore-analyzer.eu/), kur to var redzēt ikviens. Pārvērt
savu retranslatoru par novērotāju ar [MQTT novērotājā](/guides/mqtt/).

Analyzer vietnē apskati katru vienas paketes kopiju. Tās ceļš parasti parāda, no kurienes
tā nākusi. Pārpludinātājs var sākt ceļu ar [izdomātiem ID](#forged), tāpēc pirmie ID
neko nepasaka. Taču katrai kopijai ir tas pats izdomātais sākums. Kopija ar īsāko ceļu ir
gājusi caur vismazāk īstiem retranslatoriem, tāpēc tā dzirdēta vistuvāk sūtītājam.

{{< copies >}}

Nīderlandē [MC Spam Detector](https://mc-spamdetector.nl/) rāda, vai šobrīd notiek flood, un uzskaita iepriekšējos.

Savā retranslatorā ar `filter stats` vari redzēt, ko pakešu filtrs ir atmetis.
`filter stats top` parāda to mezglu ID pirmo baitu, kuru dēļ atmests visvairāk.
Daudziem mezgliem šis baits ir vienāds, tāpēc tas sašaurina meklēšanu, taču sūtītāju
nenosauc.

## Atrodi avotu {#source}

Kad pārpludinājums atgriežas atkal un atkal:

1. **Seko ceļiem.** Lasi ceļu no beigām: pēdējie ID ir retranslatori, caur kuriem
   pārpludinājums gājis. Agrākais īstais ID ir avota tuvumā. ID pirms tā var būt
   [izdomāti](#forged).
2. **Sašaurini apgabalu.** Vairāki novērotāji, kas dzird vienu paketi, parāda apgabalu,
   kurā atrodas sūtītājs. [Localizer](https://meshcore-analyzer.eu/#localizer) to
   aprēķina pēc retranslatoriem, kas paketi dzirdējuši.
3. **Noej pēdējo kilometru.** Retranslatori dzird avotu tikai sava darbības rādiusa malā,
   tāpēc pēdējo posmu cilvēki iet kājām.
   [Mesh-Hunter](https://mesh-hunter.eu/) savienojas pārī ar tavu kompanjonu un reģistrē
   katru dzirdēto paketi kopā ar tavu GPS atrašanās vietu. Vairāki cilvēki, kas iet
   vienlaikus, atrod avotu ātrāk.
4. **Pastāsti savai [vietējai grupai](/community/).** Tā redz lielāku tīkla daļu, izlemj,
   kas notiek tālāk, un sazinās ar to, kurš pārpludina ar nodomu.

## Pievieno to, ko redzēji {#add}

Vai tevi skāra pārpludinājums, kura nav šajās tabulās? Vai kāds iestatījums to apturēja?
Pastāsti mums [Discord](https://discord.meshcore-info.eu/): ko tu redzēji un ko ieslēdzi.
Mēs to pievienosim šai lapai.
