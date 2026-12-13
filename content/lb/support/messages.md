---
title: Messagen kommen net un
lead: Du schécks e Message, an déi aner Säit kritt en ni. Fann eraus, ob et eng Direktmessage oder e Kanal ass, a kuck dann d'Ursaache fir déi Aart.
description: MeshCore-Messagen kommen net un? Kuck d'Kontakter op béide Säiten, d'Regiounen op de Repeateren, den Numm an de Schlëssel vum Kanal an d'Reechwäit vun dengem Node. Gepréift mat der Firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-13'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Dës Säit baséiert op der MeshCore-Firmware 1.19.0. Kuck fir d'éischt, ob däin Node
iwwerhaapt aner Nodes gesäit. Wann net, fänk mat
[keng Nodes oder Kontakter](/support/no-nodes/) un.

## En Direktmessage kënnt net un {#direct}

**Allen zwee braucht dir deen aneren als Kontakt.** En Node verwerft e Message
vun engem, deen en net kennt, an de Sender kritt dat net gesot. Schéck en
Flood-Advert, a fro déi aner Persoun, och een ze schécken. Da steet jidderee
an der Lëscht vum aneren.

**Al Kontakter funktionéieren, nei ni.** En éischte Message gëtt als Flood
verschéckt. Wann en eng Regioun dréit, gëtt e Repeater en nëmme weider, wann
hien déi Regioun huet. Een ouni Regioun geet duerch, ausser de Repeater
blockéiert där. Méi spéit Messagen huelen e geléierte Wee, an dee stoppt keng
Regiounskontroll. Fro deng [lokal Grupp](/community/), wéi eng Regiounen
d'Repeater ronderëm dech hunn, a kuck
[d'Astellunge fir deng Géigend](/guides/settings/#traffic).

**De Message kënnt un, d'Bestätegung net.** Déi aner Persoun huet däi Message
gelies, an deng App waart nach ëmmer. De Wee zeréck ka méi schwaach sinn wéi de
Wee hin. Bei engem éischte Message verschéckt d'App vum Empfänger
d'Bestätegung als Flood an hirer eegener Regioun. Wann är Regiounen
ënnerschiddlech sinn a kee Repeater allen zwou huet, kënnt d'Bestätegung ni
bei dir un. Maach mat dengem Kontakt eng Regioun aus, oder fro deng
[lokal Grupp](/community/), wéi eng s du huele solls.

**Et huet funktionéiert an huet opgehalen.** E Message un e bekannte Kontakt
hëlt de Wee, deen en geléiert huet. Wann e Repeater op deem Wee verschwënnt,
geet de Message ënnerwee verluer. Setz an der App de Wee bei deem Kontakt
zeréck. Da gëtt deen nächste Message als Flood verschéckt a fënnt en neie Wee.

## E Kanalmessage kënnt net un {#channel}

**Allen zwee benotzt dir dee selwechte Kanal.** E Kanal ass en Numm an e Schlëssel. Bei
engem Hashtag-Kanal wéi `#nl` gëtt de Schlëssel aus dem Numm ofgeleet. Dee selwechten
Numm gëtt also dee selwechte Kanal. Kuck d'Schreifweis, mam `#`. Bei engem
private Kanal braucht dir allen zwee dee selwechte Schlëssel.
[Kanäl fannen](/guides/channels/) weist d'Kanäl, déi an dengem Land ze héiere
sinn, mat hire Schlësselen.

**D'Repeater ronderëm dech hunn d'Regioun vum Kanal.** E Kanalmessage gëtt
ëmmer als Flood verschéckt. Wann en eng Regioun dréit, gëtt e Repeater ouni déi
Regioun en net weider, wéi beim éischten Direktmessage uewendriwwer. Ouni
Regioun geet en duerch, ausser de Repeater blockéiert där.

## Däi Message kënnt net eraus {#reach}

Du liess, wat anerer schreiwen, mee keen äntwert dir. Däi Preset ass also
richteg: mam falschen héiers du guer näischt.

**Kuck, ob e Repeater dech héieren huet.** D'App kann zielen, wéi dacks däin
Node héieren huet, datt e Repeater däi Message weiderginn huet. Wann dat de Fall
ass, huet e Repeater bei dir däi Message. Iwwer den Empfänger seet dat näischt.
En Direktmessage kritt eng Bestätegung vum Empfänger, e Kanalmessage ni.

**E Repeater erreecht dech, du erreechs en awer net.** E Repeater, deen héich
steet an eng gutt Antenn huet, erreecht e klengen Node. D'Signal vun deem Node
ass awer ze schwaach, fir do iwwer d'Rauschen eraus héieren ze ginn. E Repeater
an denger Kontaktlëscht ass net ëmmer a Reechwäit: Repeater gi Adverts weider,
standardméisseg bis zu 8 Hops. Op de [Kaarten](/map/) gesäis du, wou Repeater
stinn. Huel den Node eraus oder un eng héich Fënster, a kuck, ob d'Antenn
ugeschrauft ass. Leit, déi selwer bauen, mellen Antennen, déi fir 868 MHz
verkaf ginn, mee fir 915 MHz gemaach sinn. Kuck dofir den
[Antennen-Guide](/guides/antenna/).
[Verfolleg de Wee](/support/reach-repeater/#ping), fir ze gesinn, wéi een Hop
schwaach ass.

**Deng Messagen droen keng Regioun.** En neie Companion huet keng Regioun
agestallt. Vill Géigende stellen hir Repeater esou an, datt se e Message ouni
Regioun verwerfen, direkt oder no enger Zuel vun Hops. Däin Node filtert dat,
wat en empfänkt, net no Regioun. Dofir liess du d'Messagen vun deenen aneren
weider. Fro deng [lokal Grupp](/community/), wéi eng Regioun s du astelle solls.

**Du hues méi laang Path-Hashen agestallt.** Repeater mat der Firmware 1.13
oder méi al verwerfen Messagen mat engem Path-Hash vun 2 oder 3 Bytes. Setz en
an den experimentellen Astellunge vun der App zeréck op 1 Byte a schéck nach
eng Kéier.

**D'App weist 10 dBm op engem Heltec V4.** Dat ass richteg, also setz et net
erop: de Verstärker um Board mécht ongeféier 22 dBm draus.

**Kënns du ëmmer nach net weider?** Fro deng [lokal Grupp](/community/), oder
kuck déi aner [Problemer](/support/).
