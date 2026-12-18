---
title: Kui voolu pole mitu päeva
lead: MeshCore ei vaja internetti ega võrguvoolu, aga ainult siis, kui sa seadistad selle enne voolukatkestust. Mida korraldada kohe ja kuidas võrku kasutada, kui voolu pole.
description: 'Valmista MeshCore pikaks voolukatkestuseks ette: lae ja testi oma companion, tea oma kohaliku grupi kanalit, hoia repiiter akuga või päikesega töös ja saada voolukatkestuse ajal vähem.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Kui companion ja repiiter töötavad akuga, edastavad need sõnumeid ka siis,
kui voolu ja internetti pole. See toimib ainult siis, kui sa kõik eelnevalt
valmis seadistad. Voolukatkestuse ajal ei saa sa rakendust alla laadida,
kanalit üles otsida ega plaati osta. See leht põhineb MeshCore püsivara
versioonil 1.19.0.

{{< callout type="warning" >}}
MeshCore ei ole hädaabiteenus. Ohu korral helista 112. Keegi ei tea, kas
sinu lähedal olev võrk kriisis sõnumi edasi viib: see sõltub sinu ümber
olevatest repiiteritest, nende akudest ja liiklusest.
{{< /callout >}}

## Enne voolukatkestust {#before}

- **Seadista oma companion kohe.** Companion on sõlm, millelt sa sõnumeid
  saadad. See on seotud sinu telefoniga. MeshCore rakendus suhtleb sellega
  Bluetoothi kaudu, ilma internetita. Laadi sellele püsivara, seo see
  telefoniga ja vali oma piirkonna [eelseadistus](/guides/settings/) juba täna.
- **Salvesta oma kontaktid ja kanalid.** Lisa inimesed, kellega tahad
  ühendust pidada, kontaktideks ja liitu kohalike kanalitega. Voolukatkestuse
  ajal pole veebilehte, kust neid otsida.
- **Lepi leibkonnaga kanal kokku.** Vali üks kanal ja aeg, millal seda
  vaadata, näiteks igal täistunnil. Kirjuta see paberile.
- **Tutvu oma kohaliku grupiga.** Sinu [kohalik grupp](/community/) teab,
  millistel repiiteritel on aku. Võib-olla on grupil selleks ka oma kanal.
  Küsi kohe.
- **Hoia seadmed laetud.** Hoia akupanka oma telefoni ja companion'i jaoks
  ning lae mõlemat iga kuu. Kontrolli, kui kaua sinu companion ühe laadimisega
  töötab.
- **Proovi järele.** Saada kord kuus sõnum kellelegi, kes elab mõne tänava
  kaugusel. Siis tead, et see töötab, enne kui seda vajad.

## Sinu repiiter {#repeater}

Repiiter edastab sõnumeid kõigi jaoks. Kui see on vooluvõrgus, jääb see
voolukatkestusega seisma. Et see edasi töötaks:

- **Anna sellele aku.** Arvesta vähemalt 5 kuni 7 päevaga ilma päikeseta.
  [Repiiteri juhendist](/repeater-guide/#power) leiad, kuidas koormust mõõta
  ning aku ja paneeli suurust valida.
- **Lülita energiasääst sisse.** Käsk `powersaving on` laseb repiiteril
  pakettide vahel magada.
- **Hoolitse, et kell taastuks.** Kellamoodulita repiiter kaotab iga
  voolukatkestusega aja. Käsuga `clock sync` seadistad sa kella telefonist
  uuesti.

## Voolukatkestuse ajal {#during}

- **Saada vähem.** Iga repiiter, mis su sõnumit kuuleb, saadab selle uuesti
  välja ning kõik nad jagavad sama eetriaega. Hoia sõnumid lühikesed. Ära
  korda sõnumit, millele pole veel vastatud.
- **Püsi oma piirkonnas.** Saada väikseimasse
  [piirkonda](/guides/settings/#traffic), mis jõuab inimesteni, kellele sa
  kirjutad.
- **Säästa akusid.** Keera telefoni ekraani heledus madalamaks. Vaata võrku
  kokkulepitud aegadel, mitte terve päeva.
- **Arvesta katkestustega.** [Levikaardid](/map/) ja analüsaatorid vajavad
  internetti, seega need ei tööta. Kui repiiteri aku tühjeneb, langeb see
  võrgust välja. Siis võivad sõnumid liikuda teist teekonda mööda või üldse
  mitte kohale jõuda.

## Mida sul veel vaja on {#else}

MeshCore edastab lühikesi tekstisõnumeid. See ei asenda raadiot uudiste
jaoks ega telefoniühendust hädaabiga. Mida veel kodus hoida, ütleb
sinu riigi valitsus, näiteks Hollandis
[Denk vooruit](https://www.denkvooruit.nl) ja Saksamaal
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html).

Euroopa Komisjoni 2026. aasta novembris avaldatud
[elanikkonna valmisoleku suunised](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
soovitavad, et leibkonna plaanis oleks kirjas, kuidas sa jõuad pere ja
sõpradeni, kui mobiilsidevõrgud ei tööta. Võrk võib olla üks võimalus, kui
oled seda kodust testinud. Suunised ei nimeta ühtegi võrguraadiot.
