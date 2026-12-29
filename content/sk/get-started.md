---
title: Začíname
lead: Od nového rádia po prvú správu v sieti mesh. Potrebuješ malé rádio LoRa, počítač, ktorým naň nainštaluješ MeshCore, a telefón alebo notebook na aplikáciu.
description: Nainštaluj MeshCore na svoje rádio z prehliadača, spáruj aplikáciu, nastav rádiovú predvoľbu a región, ktoré používa tvoje okolie, a pošli prvú správu.
eyebrow: 6 krokov · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Tieto kroky vychádzajú z firmvéru MeshCore 1.19.0. Názvy ponúk v aplikácii sa môžu medzi verziami trochu líšiť.

Tieto slová sa vracajú v každom kroku:

- **Doska** je malé rádio LoRa, ktoré si kúpiš. LoRa prenáša krátke správy ďaleko s malou spotrebou energie.
- **Firmvér** je softvér na doske. **Flashovať** znamená nainštalovať ho tam.
- **Uzol** je doska, na ktorej beží MeshCore. Tvoj sa stane **companionom**: uzlom, z ktorého píšeš.
- **Repeater** je uzol, ktorý preposiela správy ostatných.

## 1. Vyber si dosku {#device}

Na [stránke zariadení](/devices/) si vyber dosku, pri ktorej je uvedený companion. Spáruješ ju s telefónom alebo notebookom cez Bluetooth alebo USB. Niektoré dosky majú vlastnú obrazovku a klávesnicu a fungujú bez telefónu.

Vezmi verziu na 868 MHz. Anténa z balenia postačí.

Beží teraz na tvojej doske Meshtastic? MeshCore ho nahradí a tieto 2 spolu nedokážu komunikovať.

{{< callout type="warning" >}}
Anténu pripoj skôr, ako rádio zapneš. Rádio LoRa, ktoré vysiela bez antény, si môže poškodiť vlastný čip.
{{< /callout >}}

## 2. Nainštaluj na ňu MeshCore {#flash}

1. Pripoj dosku k počítaču dátovým USB káblom. Niektoré káble iba nabíjajú a počítač potom dosku nevidí.
2. Otvor [flasher](/firmware/flasher/) v prehliadači Chrome, Edge alebo Opera.
3. Vyber svoju dosku a ako rolu **Companion, Bluetooth**. Vyber **Companion, USB**, ak ju budeš používať iba s káblom.
4. Pre novú dosku vyber **Čistá inštalácia** a stlač **Pripojiť a nahrať**. Pri niektorých doskách namiesto toho skopíruješ súbor na dosku; flasher ukáže ako.

Vyber **Aktualizácia**, keď neskôr inštaluješ novšiu verziu. Zachová tvoje kontakty a tvoj kľúč, podľa ktorého ostatní spoznajú tvoj uzol. Nová inštalácia zmaže oboje.

Zastaví sa v polovici? Pozri [webový flasher nefunguje](/support/flasher/).

## 3. Nainštaluj aplikáciu {#app}

Oficiálna aplikácia MeshCore beží na systémoch Android, iOS, Windows, macOS a Linux. [Aplikácie MeshCore](/apps/) odkazuje na každú verziu a uvádza, koľko stojí. Na počítači môžeš použiť aj [app.meshcore.nz](https://app.meshcore.nz) v prehliadači Chrome alebo Edge, s USB káblom.

Páči sa nám aj [KiekR](https://kiekr.app/), aplikácia na správy pre telefón, ktorá navyše mapuje pokrytie. Je v beta verzii. Ďalšie kroky sa držia oficiálnej aplikácie.

## 4. Spáruj svoj uzol {#pair}

Zapni uzol, otvor aplikáciu a pripoj sa k nemu cez Bluetooth. Keď si aplikácia vypýta PIN:

- uzol **s** obrazovkou zobrazí PIN, zadaj ho;
- uzol **bez** obrazovky používa `123456`.

Potom daj svojmu uzlu meno. Vidí ho každý v sieti, takže vynechaj celé meno a adresu, ak ich nechceš zdieľať.

## 5. Nastav predvoľbu a región svojho okolia {#preset}

**Predvoľba je povinná.** Nastavuje frekvenciu a ďalšie 3 rádiové hodnoty. S inými hodnotami, ako majú uzly okolo teba, nepočuješ nič. V rádiových nastaveniach aplikácie vyber predvoľbu, ktorú používa tvoje okolie:

{{< presets >}}

Tvoja krajina nie je v zozname? Potom použi **EU/UK (Narrow)**. Tvoja predvoľba nie je v aplikácii? Zadaj jej hodnoty ručne.

**Nastav región, ak ho tvoje okolie používa.** Región je krátky kód oblasti, pre ktorú je správa určená, napríklad `nl` pre Holandsko. Nový companion nemá žiadny a v niektorých oblastiach repeatery zahodia správu bez regiónu. Potom čítaš ostatných, ale tvoje správy neprejdú.

1. Vyhľadaj svoje okolie v [odporúčaných nastaveniach](/guides/settings/) alebo sa opýtaj svojej [miestnej skupiny](/community/), ktorý kód použiť.
2. Zadaj ho ako predvolený región v experimentálnych nastaveniach aplikácie.

Tvoje okolie regióny nepoužíva? Nechaj pole prázdne.

## 6. Pozdrav ostatných {#hello}

1. **Ohlás sa.** Stlač v aplikácii tlačidlo advertu a vyber *flood*. *Advert* je krátka správa s menom tvojho uzla. Repeatery pošlú flood advert ďalej, aby si ťa mohli pridať aj ľudia, ktorí sú ďalej.
2. **Píš do kanála Public.** Tento kanál už v aplikácii je a nepotrebuješ naň žiadne kontakty. Každý, kto tvoju správu prijme, si ju môže prečítať.
3. **Daj zoznamu kontaktov čas.** Niekto sa v ňom objaví, keď k tebe dorazí jeho advert. Repeatery posielajú flood advert predvolene každých 47 hodín, takže prázdny zoznam v prvý deň je normálny.
4. **Pridaj niekoho ručne.** Na advert nemusíš čakať: naskenuj aplikáciou QR kód jeho uzla. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) ho ukazuje na stránke každého uzla, ktorý počul.
5. **Pošli súkromnú správu.** Otvor kontakt a píš. Aj druhý človek ťa musí mať medzi kontaktmi.
6. **Pridaj kanál.** Ťukni na 3 bodky vpravo hore v aplikácii, vyber *Add Channel* a potom *Join a Hashtag Channel* a napíš názov. Na skúšanie použi `#test`. Tvoja [miestna skupina](/community/) vie, ktoré kanály sú v tvojom okolí aktívne, napríklad `#nl`.

Chceš sa s ostatnými stretnúť naživo? Pozri [stretnutia](/meetings/) vo svojom okolí.

## Keď niečo nefunguje {#troubleshooting}

- **Aplikácia nenájde tvoj uzol alebo párovanie zlyhá.** Na doske môže byť verzia pre USB. Pozri [Bluetooth a párovanie](/support/bluetooth/).
- **Zoznam kontaktov je prázdny aj po 2 dňoch.** Pozri [žiadne uzly ani kontakty](/support/no-nodes/).
- **Čítaš ostatných, ale nikto neodpovedá.** Najprv skontroluj svoj región. Pozri [správy nedorazia](/support/messages/#reach).
- **Niečo iné.** [Pomoc](/support/) má stránku pre každý problém a tvoja [miestna skupina](/community/) pozná sieť okolo teba.
