---
title: Filtru tal-pakketti
lead: 'Żomm ir-repeater tiegħek milli jgħaddi l-iskart: floods minn żoni mbiegħda, bot li ma jieqaf qatt, kanal storbjuż. L-ewwel ipprova setting, imbagħad ixgħelu.'
description: 'Il-filtru tal-pakketti tal-firmware tar-repeater DMC: x’iwaqqa’, settings lesti għal repeater normali u għal wieħed mgħobbi, kull kmand tal-filtru bil-valur default tiegħu, u kif tara x’waqqa’.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Repeater (node li jgħaddi l-messaġġi 'l quddiem) jirrepeti kull ma jisma'.
F'mesh impenjat, dan jinkludi wkoll żibel. Bot jibgħat messaġġ kull minuta. Node wieħed jerġa' jibgħat
l-advert tiegħu, it-tislima li tħalli lil oħrajn isibuh, kull ftit minuti.
Jaslu messaġġi li qasmu nofs il-pajjiż. Kull ripetizzjoni tieħu
ħin fl-arja minn kulħadd madwarek. Il-filtru tal-pakketti jħalli lir-repeater tiegħek jarmi
dak it-traffiku minflok ma jgħaddih 'il quddiem. Biex l-ewwel issir taf x'qed jagħmel flood fil-mesh tiegħek,
u x'jgħin minbarra l-filtru, ara
[Agħmel il-mesh reżiljenti](/guides/resilient/).

{{< callout type="warning" >}}
Il-filtru tal-pakketti jinsab fil-**firmware DMC repeater**, il-verżjoni repeater
ta' [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Il-MeshCore
standard m'għandux filtru tal-pakketti. Għandu `region denyf *` u
`set flood.max.unscoped`, fil-paġna [Kmandi CLI](/guides/cli/). Din
il-gwida hija bbażata fuq il-verżjoni dev 1.19.0.1 tal-5 ta' Diċembru 2026 (`99e4f96`).
Il-verżjoni stabbli 1.19.0 m'għandhiex `filter snr`, m'għandhiex `filter allow`
u ma tħallix kanali privati fil-lista ta' sorveljanza.
{{< /callout >}}

## X’jagħmel il-filtru {#what}

Il-filtru jħares biss lejn il-pakketti li r-repeater tiegħek jgħaddi ’l quddiem b’flooding (billi jibgħathom lil kull node fil-medda). Qatt ma jmiss dak li jibgħat ir-repeater tiegħek stess, jew pakketti li jsegwu rotta magħrufa lejn node wieħed. Jgħaddu wkoll il-messaġġi diretti u t-talbiet lejn il-kuntatti tiegħek u mingħandhom. Il-filtru jista’ jwaqqa’:

- pakketti li diġà għaddew minn daqstant repeaters (hops) kemm tippermetti,
  għal kull tip ta' pakkett;
- aktar pakketti ta' tip wieħed fil-minuta milli tippermetti;
- advert minn node li diġà bagħat wieħed fl-aħħar sigħat;
- floods li sema' b'sinjal tant dgħajjef li ma jgħoddux;
- messaġġi fuq kanal li timblokka;
- kull ma għadda minn repeater wieħed li timblokka;
- messaġġi tal-grupp minn mittent wieħed jew b'kelma jew mudell wieħed, jew uħud
  minnhom biss;
- messaġġi tal-grupp li huma mkissra, jew b'data iktar lura jew 'il quddiem milli
  tippermetti.

Il-filtru jibqa’ **mitfi** sakemm tixgħelu. Tissettjah bil-kmandi. Ittajpjahom permezz ta’ USB fil-[console serjali](/firmware/console/) fuq dan is-sit. Jew ibgħathom mill-app ta’ MeshCore, kif tispjega l-[gwida tar-repeater](/repeater-guide/#config).

## Ikseb il-firmware {#firmware}

Ifflaxxja **DutchMeshCore Repeater** mill-flasher fid-[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Il-firmware tal-observer minn [MQTT fuq l-observer tiegħek](/guides/mqtt/) għandu l-istess filtru.

## L-ewwel ipprovah {#dryrun}

Fil-modalità dry-run, il-filtru jgħodd kull pakkett li kien iwaqqa', iżda xorta jgħaddih 'il quddiem.
Ipprova issettjar b'dan il-mod qabel ma l-filtru jwaqqa' xi ħaġa:

```text
filter on
filter dryrun on
```

Waqt li d-dry-run ikun mixgħul, il-linja tal-istatus ta’ `filter` tispiċċa b’`(dry-run)`. L-għadd juri x’kien iwaqqa’ l-filtru. Ħallih jaħdem għal ġurnata, imbagħad iċċekkja n-numri (ara [X’waqqa’](#stats)). Meta n-numri jidhrulek tajbin, applika l-filtru:

```text
filter dryrun off
```

## Konfigurazzjonijiet rakkomandati {#configs}

### Repeater normali {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Jgħaddu sa 20 messaġġ tal-grupp kull minuta u sa 5 messaġġi diretti kull minuta, u r-repeater iwaqqa’ l-messaġġi tal-grupp bil-ħsara. Il-konfigurazzjoni normali tal-firmware stess tippermetti 20 messaġġ dirett kull minuta. Din il-paġna tuża l-5 li jirrakkomanda l-firmware minn wara flood ta’ messaġġi diretti f’Lulju 2026.

### Repeater mgħobbi {#busy}

Għal repeater f’post għoli li jisma’ reġjun sħiħ, jew għal wieħed li qed jiġi mgħarraq:

```text
filter on
filter malformed on
filter rate 05 10 60
filter rate 02 5 60
filter rate 04 5 60
filter advert 24
filter hops 05 16
filter hops 02 16
filter hops 04 8
```

Din il-konfigurazzjoni tnaqqas bin-nofs il-messaġġi tal-grupp u l-adverts, u tgħaddi l-advert ta’ kull node darba kuljum. Twaqqa’ l-messaġġi li diġà għaddew minn 16-il repeater. Wara reboot, kull node jgħaddilu advert wieħed. Id-dokumentazzjoni tal-firmware stess tissettja wkoll `filter hash 2` hawn; din il-paġna tħallih barra (ara [Is-settings kollha](#settings) għar-raġuni).

### Imblokka kanal storbjuż {#channel}

```text
filter channel add #bot
```

Ir-repeater tiegħek xorta jisma' l-kanal. Ma jibqax jgħaddih lil repeaters u companions oħra (in-nodes li minnhom in-nies jibagħtu l-messaġġi). Sa 16-il kanal. Isem ta' kanal jibda b'`#`, jew ikun `Public`.

Il-kanali jużaw hash ta' 1 byte, għalhekk madwar kanal 1 minn kull 256 għandu l-istess hash ta'
`#bot`. Il-filtru jiċċekkja wkoll iċ-ċavetta tal-kanal, għalhekk dawk il-kanali l-oħra
xorta jgħaddu. `filter channel add hash #bot` jimblokka skont il-hash biss, u għalhekk
jwarrab ukoll il-kanali l-oħra.

### Naqqas il-pass ta’ mittent wieħed {#sender}

Bot li jibgħat messaġġi spiss wisq fuq kanal li trid iżżomm:

```text
filter watch add #test
filter sender add Bob 60
```

Il-messaġġi ta' Bob fuq il-kanal Public u `#test` issa jgħaddu darba kull minuta. Il-bqija jintremew. Il-filtru jqabbel l-isem fil-messaġġ, għalhekk mittent li jibdel ismu jgħaddi minnu.

Regola li taqbad wisq, bħal `filter sender add *` għal kulħadd,
tista' teħles mittent wieħed minnha:

```text
filter allow add PA1XYZ Public
```

PA1XYZ issa jgħaddi minn kull regola tal-mittent u tat-test fuq Public. Sa 8 eċċezzjonijiet.
Tagħżilx kanal biex tkopri kull kanal li jaqraw ir-regoli.

### Mittent li jibdel ismu {#changing-name}

Xi spam jasal b'isem ġdid ma' kull messaġġ. Ħares lejn dak li jibqa' l-istess,
u ikteb ir-regola għalih.

L-isem jibqa' jibda bl-istess mod u n-numru biss jinbidel, bħal `Spammer278`
u mbagħad `Spammer540`. Qabbel il-bidu:

```text
filter sender add Spammer*
```

L-isem jidher l-istess kull darba, imma huwa miktub b'ittri minn alfabeti oħra
li jidhru identiċi. L-app tiegħek turi isem wieħed. Il-filtru jara għexieren. Meta
t-test jibqa' l-istess, qabbel kelma mit-test:

```text
filter text add #SpamSlogan
```

Agħżel kelma li l-messaġġi normali ma jużawhiex, u l-ewwel ipprova r-regola
b'`filter dryrun on`. Regola fuq kelma komuni tneħħi wkoll messaġġi ġenwini.

### Imblokka repeater wieħed upstream {#path}

Meta ż-żibel jidħol minn repeater wieħed, imblokka l-prefiss tiegħu: l-ewwel
parti tal-ID tiegħu, f'eżadeċimali (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` juri l-prefissi li timblokka, u `filter stats path` juri kemm waqqa’ kull wieħed. `filter path remove a1b2` jerġa’ jħallih jgħaddi.
Prefiss qasir bħal `a1` jimblokka wkoll kull repeater ieħor li l-ID tiegħu jibda b’`a1`. Uża l-itwal prefiss li tista’. Sa 8 prefissi.

## Is-settings kollha {#settings}

Kull tip ta’ pakkett għandu numru. Fuq ir-repeater, `filter types` juri l-istess numri bl-ismijiet tal-firmware, bħal `TXT_MSG` u `GRP_TXT`:

| Numru | Tip | Numru | Tip |
| --- | --- | --- | --- |
| `00` | talba | `06` | data tal-grupp |
| `01` | tweġiba | `07` | talba anonima |
| `02` | messaġġ dirett | `08` | path |
| `03` | konferma ta’ riċevuta | `09` | trace |
| `04` | advert | `10` | multipart |
| `05` | messaġġ tal-grupp | `11` | kontroll |

| Kmand | X'jagħmel | Valur inizjali |
| --- | --- | --- |
| `filter on` / `filter off` | Ixgħel jew itfi l-filtru. | mitfi |
| `filter dryrun on` / `off` | Jgħodd x'kien iwaqqa', imma xorta jgħaddi kollox 'il quddiem. | mitfi |
| `filter hops <type> <max>` | Iwaqqa' tip li diġà għadda minn daqstant repeaters, minn 0 sa 64. | 32 għall-messaġġi tal-grupp, 8 għall-bqija |
| `filter rate <type> <limit> <secs> [soft]` | Ma jgħaddix aktar minn `limit` ta' tip f'kull `secs`. B'`soft`, l-għadd li jgħaddi jonqos bil-mod minn `soft` sa `limit`. `0` jitfi l-limitu. | 20 kull 60 s għall-messaġġi diretti u tal-grupp, 10 għall-adverts, 5 għall-bqija |
| `filter advert <hours>` | Jgħaddi l-advert ta' kull node darba kull daqstant sigħat, sa 720. `filter advert clear` jinsa liema nodes diġà għaddew. | 0 (mitfi) |
| `filter snr <dB>` / `off` | Ma jgħaddix flood li jinstema' taħt dan il-proporzjon bejn is-sinjal u l-ħoss, minn -30 sa 20. | mitfi |
| `filter channel add <#name>` | Ma jibqax jgħaddi kanal 'il quddiem. `filter channel add hash <#name>` jimblokka kull kanal bl-istess hash. | xejn |
| `filter path add <hex>` | Iwaqqa' kull ma għadda minn repeater b'dan il-prefiss, minn 2 sa 8 ċifri hex. | xejn |
| `filter sender add <name> [secs] [prob]` | Iwaqqa' messaġġi tal-grupp minn mittent, fuq Public u fuq il-kanali sorveljati. `Bot*` jaqbel ma' kull isem li jibda b'Bot. | xejn |
| `filter text add <word> [secs] [prob]` | Iwaqqa' messaġġi tal-grupp li fihom kelma, fuq Public u fuq il-kanali sorveljati. `^word` jaqbel biss fil-bidu, `word$` biss fit-tmiem. | xejn |
| `filter allow add <sender> [channel]` | Iħalli mittent jgħaddi minn kull regola tal-mittent u tat-test, sa 8. | xejn |
| `filter watch add <#name>` | Iħalli r-regoli tal-mittent u tat-test jaqraw ukoll dan il-kanal, sa 4. Public dejjem jinqara. `filter watch add <name> <key>` iżid kanal privat biċ-ċavetta tiegħu, f'hex. | Public |
| `filter malformed on` / `off` | Iwaqqa' messaġġi fuq Public li huma vojta, imkissra jew b'data żbaljata b'aktar minn ġimgħa (iċ-ċekk tad-data jistenna sakemm l-arloġġ ikun issettjat). | mitfi |
| `filter age <minutes>` / `off` | Iwaqqa' messaġġi tal-grupp b'data li tmur lura jew 'il quddiem aktar minn dan, fuq Public u fuq il-kanali sorveljati, minn 1 sa 10080. | mitfi |
| `filter hash <bytes>` | Iwaqqa' pakketti b'ID tal-path iqsar minn dan, minn 1 sa 3. | 1 |
| `filter reset` | Jerġa' jpoġġi kull setting fil-valur default tiegħu. | |

Kull `add` għandu `remove` u `list`, bħal `filter channel remove #bot`.
Fir-regoli tal-mittent u tat-test, `secs` iħalli jgħaddi messaġġ wieħed f’dak l-għadd ta’ sekondi. `prob` japplika r-regola għal dak is-sehem biss mill-messaġġi li jaqblu, minn 1 sa 100. Sa 8 regoli tal-mittent u 8 regoli tat-test. L-ismijiet u l-kliem jagħmlu differenza bejn ittri kbar u żgħar; isem jista’ jkun sa 15-il karattru, kelma sa 23 karattru.

Isem jew kelma jistgħu jkunu mudell. `[0-9]` jaqbel ma' ċifra waħda, `{2,4}` jirrepeti
dak li jiġi qablu minn 2 sa 4 darbiet, u `a|b` jaqbel ma' wieħed mit-tnejn. `.{0,6}` jaqbel
ma' sa 6 karattri, ikunu x'ikunu. Għalhekk `Bot[0-9]{2,4}` jaqbad Bot12, Bot123 u Bot1234.
Mudell ma jistax ikun fih spazju: ir-repeater jaqsam il-kmand f'kull spazju.
Uża `.{1}` għal spazju wieħed, bħal f'`buy.{1}now`.

Dawn is-settings jitilfu aktar milli taħseb:

- `filter hash 2` iwaqqa' kważi t-traffiku kollu. In-nodes jibagħtu IDs tal-path ta' 1 byte
  b'mod awtomatiku.
- `filter age` jafda l-arloġġ tar-repeater tiegħek. Issettjah b'`clock sync` mill-app,
  iċċekkjah b'`clock`, u ibda b'valur wiesa': `filter age 60`. Repeater li ma tistax
  tilħqu jista' jieħu l-ħin mill-adverts li jisma', b'`clock mesh on`.

Kull setting jibqa' miżmum wara reboot.

## X’waqqa’ {#stats}

`filter` juri t-totali għal kull raġuni:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` juri d-dettalji ta' setting wieħed. Is-suġġetti huma
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` u `age`. `filter stats top` juri l-ewwel byte tal-IDs tan-nodes
li minnhom ġejjin l-aktar pakketti mwaqqgħa. Ħafna nodes għandhom l-istess byte.
`filter stats air` juri kemm ħin fl-arja ffranka r-repeater tiegħek billi ma bagħatx
dawn il-pakketti 'l quddiem.

Il-counters jerġgħu jibdew minn 0 wara reboot u wara `clear stats`.
