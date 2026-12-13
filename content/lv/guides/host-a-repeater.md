---
title: Retranslators uz tavas ēkas
lead: Kāds lūdza uzstādīt MeshCore retranslatoru uz tava jumta vai masta. Lēmums ir tavs. Izlasi, kas tur tiks uzstādīts, ko tas prasa no tevis un kā to atkal noņem.
description: 'MeshCore retranslators uz tava jumta vai masta: ko tas prasa no tavas ēkas, kas var noiet greizi, un līguma paraugs parakstīšanai.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '2a5cc073'
  seeded: '2026-12-13'
  fields: {title: 'c48c0c90', lead: '5c09c7aa', description: 'c5fccc6f'}
  sections: ['f29b106e', 'ab54b994', '5c95379c', 'fd10a18e', '71f20e96', '4302b7b8', '875239dd']
  blocks: ['94e92b22', 'ab70f4aa', '773e2256', 'b81b10f7', 'a0d3d0cf', '306c4aaa', '84690fad', '807f329f', 'c8aa3e48', '06cdcd6e', '000205e5', '06bdf598', '9b44838e', '87d25959', 'a2fbe844', '4a15c7c8', 'b6de4f0b', 'd28a50ca', '7328e552', 'bce9b588', '6a884e42', '64c312eb', '3502393c', '17338e4b', '3882dce9', '2aa5dba6', '65b34a95', '95d40c13', 'e26d6478', '8b9879b6']
---

Retranslators ir neliels radioaparāts, kas ar [MeshCore](/about/) palīdzību pārsūta
īsas teksta ziņas tuvumā esošiem cilvēkiem. Tas darbojas bez interneta, un no
augstas vietas tas sniedzas tālāk. Tāpēc kāds tev jautāja par tavu jumtu vai mastu.

Retranslatorus uzstāda un uztur brīvprātīgie. Šajā lapā to, kurš tev jautāja,
mēs saucam par **būvētāju**. Tālāk lasi, ko iztēloties, ko apsvērt un ko
pajautāt būvētājam, pirms tu atbildi. Vēl vari jautāt savas apkārtnes
[vietējai grupai](/community/).

## Kas tiek uzstādīts {#what}

Retranslators ir laikapstākļu izturīga kaste, kurā ir radio un akumulators.
Antena ir uzstādīta vertikāli uz kastes vai blakus tai. Ja retranslators
darbojas ar saules enerģiju, tam ir arī neliels panelis. Lai gūtu priekšstatu
par izmēru: viens gatavs modelis, SenseCAP Solar Node, ir apmēram 19 x 20 cm
liels un 4 cm dziļš. Citus būvē pašrocīgi, tāpēc palūdz būvētājam parādīt
viņa retranslatoru.

Pajautā arī, kā kasti nostiprinās. Ja to piestiprina ar skavām vai siksnām pie
esoša masta vai margām, urbt nevajag. Ja būvētājam jāurbj vai kā citādi jāmaina
ēka, viņam vispirms vajag tavu rakstisku piekrišanu.

## Ko tas prasa no tevis {#building}

Būvētājs lūdz tevi bez maksas atvēlēt vietu. Retranslators paliek viņa
īpašumā: viņš to apmaksā, uzstāda un uztur. Tev par to nav jārūpējas.

Vai tas patērē tavu elektrību, ir atkarīgs no tā uzbūves. Ārā retranslators
var darboties ar savu akumulatoru un nelielu saules paneli, un tad ēkā netiek
ievilkts neviens kabelis. Tas var darboties arī ar kabeli, tāpēc pajautā, vai
šim vajag kontaktligzdu. Ziņu pārsūtīšanai nevajag ne WiFi, ne internetu, un
kaste neko nefilmē un neieraksta.

Taču laiku pa laikam ieradīsies apmeklētājs. Būvētājs atgriežas veikt apkopi,
piemēram, nomainīt akumulatoru. Vienojieties, cik dienas iepriekš viņš lūdz
piekļuvi un pie kā viņš vēršas.

## Radio signāls {#radio}

Retranslators raida pa radio, tāpēc likums nosaka, kur, ar kādu jaudu un cik ilgi.

{{< callout type="legal" verified="2026-10-02" >}}
Retranslators raida no 869.40 līdz 869.65 MHz. ES, Apvienotajā Karalistē,
Šveicē un Norvēģijā licence nav vajadzīga, ja ievēro šos ierobežojumus:

- ne vairāk kā 500 mW e.r.p., jauda, ko izstaro antena;
- ne vairāk kā 10% laika: 6 minūtes stundā.
{{< /callout >}}

Būvētājam jānodrošina, ka retranslators nepārsniedz šos ierobežojumus.
Retranslatoru ceļvedī atradīsi [noteikumus un to avotus](/repeater-guide/#legal).

WiFi, televīzija un mobilie telefoni izmanto citas frekvences nekā
retranslators. Taču dažas bezvadu signalizācijas, skaitītāji un meteostacijas
raida tuvu 868 MHz. Ja kāda no tavām ierīcēm pārstāj darboties pēc tam, kad
uzstādīts retranslators, pasaki to būvētājam, lai viņš var retranslatoru
izslēgt un pārbaudīt.

Cilvēkiem antenas tuvumā ir starptautiski noteikts ierobežojums. Iedzīvotājiem
to nosaka ICNIRP, Starptautiskā nejonizējošā starojuma aizsardzības komisija.
Šajā frekvencē tas ir
[4.3 vati uz kvadrātmetru](https://www.icnirp.org/cms/upload/publications/ICNIRPrfgdl2020.pdf).
Mēs aprēķinājām retranslatora starojumu 1 m attālumā no antenas, ja tas raida
ar pilnu atļauto jaudu bez pārtraukuma. Tas ir mazāks par 0.07 vatiem uz
kvadrātmetru, tātad mazāk nekā 2% no ierobežojuma. Šis ir mūsu pašu aprēķins,
balstīts uz iepriekš minētajiem likumā noteiktajiem ierobežojumiem.

## Kas var noiet greizi {#risks}

Kastē var būt litija akumulators, un bojāts litija akumulators var aizdegties.
Pajautā, kāds akumulators tajā ir, kā tas ir aizsargāts un kas atrodas zem
kastes.

Antenā uz jumta var iespert zibens. Katrai valstij ir savi zemēšanas noteikumi,
tāpēc pajautā būvētājam, kā viņš ievēro tavas valsts noteikumus.

Retranslators vai darbs pie tā var sabojāt tavu ēku. Zemāk esošajā līgumā par
šādiem bojājumiem maksā būvētājs. Pajautā, vai viņa civiltiesiskās atbildības
apdrošināšana to sedz. Par paša retranslatora bojājumiem tev nav jāmaksā,
neatkarīgi no tā, vai tos radījuši laikapstākļi, zādzība vai kāds cits.

Ja retranslators kļūst bīstams, tev nav jāgaida būvētājs. Tu drīksti likt to
nekavējoties izslēgt vai noņemt un par to paziņo viņam.

## Piekrišana un līguma izbeigšana {#yes}

Vispirms pārbaudi, vai lēmums ir tikai tavs. Dažās vietās antenai vajag
atļauju, piemēram, uz kultūras pieminekļa: pajautā savai pašvaldībai. Ja tu ēku
īrē vai tā tev pieder kopā ar citiem, jāpiekrīt arī tās īpašniekam vai pārējiem
īpašniekiem.

Piekrišana tevi nesaista uz visiem laikiem. Tu vari jebkurā laikā rakstiski
izbeigt līgumu, un to var darīt arī būvētājs. Tad būvētājs noņem retranslatoru
norunāto nedēļu laikā un novērš tā atstātos bojājumus. Ja ēkai mainās
īpašnieks vai retranslatoru pārņem kāds cits, tu un būvētājs par to viens otram
paziņojat.

## Līgums {#agreement}

Tālāk dotais paraugs to visu noformē rakstiski. Nokopē tekstu dokumentā,
aizpildi tukšās rindas un maini, ko vēlies. Izdrukā 2 eksemplārus, paraksti
abus un katrs paturiet pa 1.

Tas ir paraugs, nevis juridiska konsultācija, un neviens jurists to nav
lasījis. Tavas valsts likumi var prasīt vairāk. Ja ēka ir liela vai runa ir par
mastu, pirms parakstīšanas iedod to izlasīt juristam vai savam apdrošinātājam.

**Līgums par MeshCore retranslatoru**

- Ēkas īpašnieks: vārds, adrese, tālrunis, e-pasts
- Retranslatora būvētājs: vārds, adrese, tālrunis, e-pasts
- Retranslatora atrašanās vieta: adrese un vieta uz ēkas
- Kas tiek uzstādīts: kaste, antena, panelis, akumulatora veids, nostiprināšanas veids

1. Īpašnieks ļauj būvētājam bez maksas uzstādīt retranslatoru šajā vietā.
2. Retranslators paliek būvētāja īpašumā. Būvētājs to apmaksā, uzstāda un
   uztur.
3. Būvētājs nodrošina, ka retranslators atbilst radioiekārtām noteiktajiem
   likumīgajiem ierobežojumiem.
4. Būvētājs lūdz piekļuvi vismaz ___ dienas iepriekš. Kontaktpersona piekļuves
   jautājumos ir ___.
5. Būvētājs neurbj un nemaina ēku bez īpašnieka rakstiskas piekrišanas.
6. Būvētājs maksā par bojājumiem, ko retranslators vai darbs pie tā nodara ēkai,
   cilvēkiem vai viņu īpašumam.
7. Īpašniekam nav jārūpējas par retranslatoru, un viņš nemaksā par tā
   bojājumiem, ko radījuši laikapstākļi, zādzība vai citi.
8. Īpašnieks vai būvētājs var jebkurā laikā rakstiski izbeigt šo līgumu. Tad
   būvētājs noņem retranslatoru ___ nedēļu laikā un novērš tā atstātos bojājumus.
9. Ja retranslators ir bīstams, īpašnieks drīkst likt to nekavējoties izslēgt
   vai noņemt un par to paziņo būvētājam.
10. Ja ēkai mainās īpašnieks vai retranslatoru pārņem kāds cits, 2 puses
    viena otrai par to paziņo ___ nedēļu laikā.

Datums, vieta un abu pušu paraksti.
