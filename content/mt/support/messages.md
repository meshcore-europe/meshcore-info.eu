---
title: Il-messaġġi ma jaslux
lead: Tibgħat messaġġ u l-persuna l-oħra qatt ma tirċevih. Ara jekk huwiex messaġġ dirett jew kanal, imbagħad iċċekkja l-kawżi għal dak it-tip.
description: Il-messaġġi ta' MeshCore ma jaslux? Iċċekkja l-kuntatti fuq iż-żewġ naħat, ir-reġjuni fuq ir-repeaters, l-isem u ċ-ċavetta tal-kanal, u l-medda tan-node tiegħek. Ivverifikat mal-firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '8c894a90'
  seeded: '2026-12-25'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '31284f58', '48dd029a']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', 'a94f9826', 'da9cd91a', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', '3bafa587', '13ac74c7', '203ae516', '9f6efd17']
---

Din il-paġna hija bbażata fuq il-firmware 1.19.0 ta' MeshCore. L-ewwel iċċekkja
li n-node tiegħek jara xi nodes oħra. Jekk ma jarahomx, ibda minn
[l-ebda node jew kuntatt](/support/no-nodes/).

## Messaġġ dirett ma jasalx {#direct}

**Trid lill-persuna l-oħra bħala kuntatt, u hi trid lilek.** Node jarmi messaġġ
minn xi ħadd li ma jafx, u ma jgħidx lil min bagħtu. Ibgħat flood advert, u
itlob lill-persuna l-oħra tibgħat wieħed ukoll. Imbagħad kull wieħed jidher
fil-lista tal-ieħor.

**Il-kuntatti l-qodma jaħdmu, il-ġodda qatt.** L-ewwel messaġġ imur bi flood.
Meta jkollu reġjun, repeater jgħaddih biss jekk ikollu dak ir-reġjun. Messaġġ
mingħajr reġjun jgħaddi, sakemm ir-repeater ma jimblokkax dawk. Il-messaġġi
ta' wara jimxu fuq rotta mitgħallma, u l-ebda kontroll tar-reġjun ma jwaqqafhom.
Staqsi lill-[grupp lokali tiegħek](/community/) liema reġjuni għandhom
ir-repeaters ta' madwarek, u ċċekkja [s-settings għaż-żona tiegħek](/guides/settings/#traffic).

**Il-messaġġ jasal, iżda l-konferma le.** Il-persuna l-oħra qrat il-messaġġ
tiegħek, iżda l-app tiegħek għadha tistenna. It-triq lura tista' tkun aktar
dgħajfa mit-triq 'il quddiem. Fuq l-ewwel messaġġ, l-app ta' min jirċievi
tibgħat il-konferma bi flood fir-reġjun tagħha stess. Meta r-reġjun tiegħek
ikun differenti minn tiegħu u l-ebda repeater ma jkollu t-tnejn, il-konferma
qatt ma tasal għandek. Aqbel fuq reġjun wieħed mal-kuntatt tiegħek, jew staqsi
lill-[grupp lokali tiegħek](/community/) liema wieħed tuża.

**Qabel kien jaħdem u waqaf.** Messaġġ lil kuntatt magħruf jimxi fuq ir-rotta
li tgħallem. Meta repeater fuq dik ir-rotta jitlaq, il-messaġġ jintilef
fit-triq. Irrisettja l-path għal dak il-kuntatt fl-app, biex il-messaġġ li
jmiss imur bi flood u jsib rotta ġdida.

## Messaġġ tal-kanal ma jasalx {#channel}

**Iċċekkja li l-kanal huwa l-istess fuq iż-żewġ nodes.** Kanal huwa isem u ċavetta. Għal kanal bil-hashtag bħal `#nl`, iċ-ċavetta tiġi mill-isem, għalhekk l-istess isem jagħti l-istess kanal. Iċċekkja kif inhu miktub, flimkien mal-`#`. Għal kanal privat, kull wieħed mit-tnejn għandu bżonn l-istess ċavetta. [Sib il-kanali](/guides/channels/) turi l-kanali li jinstemgħu f'pajjiżek, biċ-ċwievet tagħhom.

**Iċċekkja r-reġjun tal-kanal.** Messaġġ ta' kanal dejjem joħroġ bħala flood. Meta jġorr reġjun, repeater li m'għandux dak ir-reġjun ma jgħaddihx, l-istess bħal fl-ewwel messaġġ dirett hawn fuq. Mingħajr reġjun jgħaddi, sakemm ir-repeater ma jimblukkax messaġġi bħal dawn.

## Il-messaġġ tiegħek ma joħroġx {#reach}

Taqra dak li jiktbu l-oħrajn, iżda ħadd ma jweġbek. Allura l-preset tiegħek
huwa tajjeb: bil-preset il-ħażin ma tisma' xejn.

**Ara jekk repeater semgħekx.** L-app tista' tgħodd kemm-il darba n-node tiegħek
sema' repeater jgħaddi l-messaġġ tiegħek. Jekk sema', repeater qrib tiegħek
għandu l-messaġġ, iżda dan ma jgħid xejn dwar min jirċievi. Messaġġ dirett
jieħu konferma mingħand min jirċievi. Messaġġ tal-kanal qatt ma jieħu.

**Repeater jilħqek, iżda int ma tilħqux.** Repeater fl-għoli b'antenna tajba
jilħaq node żgħir, filwaqt li s-sinjal ta' dak in-node huwa dgħajjef wisq biex
jinstema' fuq l-istorbju hemmhekk. Repeater fil-lista tal-kuntatti tiegħek mhux
dejjem fil-medda: ir-repeaters jgħaddu l-adverts, sa 8 hops b'mod awtomatiku.
Il-[mapep](/map/) juru fejn hemm ir-repeaters. Oħroġ in-node barra jew
quddiem tieqa għolja, u ċċekkja li l-antenna hija mibrumata sew. Xi bennejja
jirrappurtaw antenni mibjugħa għal 868 MHz li huma magħmula għal 915 MHz. Ara
l-[gwida tal-antenni](/guides/antenna/).
[Segwi r-rotta](/support/reach-repeater/#ping) biex tara liema hop huwa dgħajjef.

**Iċċekkja jekk il-messaġġi tiegħek iġorrux reġjun.** Companion ġdid m'għandu l-ebda reġjun issettjat. F'ħafna żoni r-repeaters jarmu messaġġ mingħajr reġjun, minnufih jew wara ftit hops. In-node tiegħek ma jiffiltrax dak li jirċievi skont ir-reġjun, għalhekk tibqa' taqra lill-oħrajn. Staqsi lill-[grupp lokali tiegħek](/community/) liema reġjun għandek tissettja.

**Iċċekkja d-daqs tal-hash tal-path.** Repeaters b'firmware 1.13 jew eqdem jarmu messaġġi b'hash tal-path ta' 2 jew 3 bytes. Reġġgħu lura għal 1 byte fis-settings sperimentali tal-app u erġa' ibgħat.

**L-app turi 10 dBm fuq Heltec V4.** Dan huwa korrett, għalhekk tgħollihx:
l-amplifikatur fuq il-bord ibiddlu f'madwar 22 dBm.

**Għadek imwaħħal?** Staqsi lill-[grupp lokali tiegħek](/community/), jew ara
l-[problemi](/support/) l-oħra.
