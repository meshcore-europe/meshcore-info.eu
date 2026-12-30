---
title: Začíname
lead: Od nového rádia po prvú správu v sieti mesh. Potrebuješ malé rádio LoRa, počítač, ktorým naň nainštaluješ MeshCore, a telefón alebo notebook na aplikáciu.
description: Nainštaluj MeshCore na svoje rádio z prehliadača, spáruj aplikáciu, nastav rádiovú predvoľbu a región, ktoré používa tvoje okolie, a pošli prvú správu.
eyebrow: 6 krokov · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Tieto kroky sú napísané pre firmvér MeshCore 1.19.0. V tvojej verzii aplikácie sa ponuky môžu volať trochu inak.

Tieto slová sa vracajú v každom kroku:

- **Doska** je malé zariadenie LoRa, ktoré si kúpiš. LoRa je rádiová technika, ktorá posiela krátke správy na veľkú vzdialenosť a spotrebuje málo energie.
- **Firmvér** je softvér, ktorý beží na doske. Nahrať ho tam sa volá **flashovať**.
- **Uzol** je doska s MeshCore. Uzol, z ktorého posielaš vlastné správy, sa volá **companion**.
- **Repeater** je uzol, ktorý preposiela správy ostatných.

## 1. Vyber si dosku {#device}

Na [stránke zariadení](/devices/) je pri každej doske napísané, na čo sa hodí. Vyber si takú, pri ktorej je uvedený companion. Spáruješ ju s telefónom alebo notebookom cez Bluetooth alebo USB. Sú aj dosky s vlastnou obrazovkou a klávesnicou a k tým telefón nepotrebuješ.

Vezmi verziu pre 868 MHz. S anténou z balenia môžeš pokojne začať.

Máš teraz na doske Meshtastic? Potom ho nahradíš MeshCore. S uzlami Meshtastic si už potom písať nemôžeš.

{{< callout type="warning" >}}
Vždy najprv pripoj anténu a až potom dosku zapni. Keď rádio LoRa vysiela bez antény, čip sa môže zničiť.
{{< /callout >}}

## 2. Nainštaluj na ňu MeshCore {#flash}

1. Pripoj dosku k počítaču USB káblom. Ak počítač dosku nevidí, skús iný kábel. Niektoré káble vedia iba nabíjať.
2. Otvor [flasher](/firmware/flasher/) v prehliadači Chrome, Edge alebo Opera.
3. Vyber svoju dosku a potom rolu **Companion, Bluetooth**. Ak ju budeš používať iba s káblom, vyber **Companion, USB**.
4. Pri novej doske vyber **Čistá inštalácia** a stlač **Pripojiť a nahrať**. Pri niektorých doskách skopíruješ súbor na dosku ručne. Flasher ti potom ukáže, ako na to.

Ak budeš neskôr chcieť novšiu verziu, vyber **Aktualizácia**. Zostanú ti kontakty a aj kľúč, podľa ktorého ostatní spoznajú tvoj uzol. Pri čistej inštalácii prídeš o oboje.

Ak to nejde, pozri [webový flasher nefunguje](/support/flasher/).

## 3. Nainštaluj aplikáciu {#app}

Oficiálna aplikácia MeshCore je pre Android, iOS, Windows, macOS a Linux. Na stránke [Aplikácie MeshCore](/apps/) sú všetky verzie a ich ceny. Na počítači nemusíš nič inštalovať: otvor [app.meshcore.nz](https://app.meshcore.nz) v prehliadači Chrome alebo Edge a pripoj uzol USB káblom.

Páči sa nám aj [KiekR](https://kiekr.app/). V tejto aplikácii posielaš správy a na mape vidíš, kde máš pokrytie. KiekR je zatiaľ v beta verzii a iba pre telefón. Ďalšie kroky sa týkajú oficiálnej aplikácie.

## 4. Spáruj svoj uzol {#pair}

Zapni uzol, otvor aplikáciu a pripoj sa cez Bluetooth. Ak si aplikácia vypýta PIN, nájdeš ho na obrazovke uzla. Ak uzol obrazovku nemá, je to `123456`.

Potom daj uzlu meno. V sieti ho vidia všetci, preto radšej nepoužívaj celé meno ani adresu.

## 5. Nastav si predvoľbu a región {#preset}

Tvoje rádio musí mať rovnaké hodnoty ako uzly okolo teba, inak nič nepočuješ. Na to sú **predvoľby**: 1 voľba nastaví všetky hodnoty správne. V rádiových nastaveniach aplikácie vyber predvoľbu, ktorá sa používa v tvojom okolí.

{{< presets >}}

Ak tvoja krajina nie je v zozname, vyber **EU/UK (Narrow)**. Ak tvoja predvoľba v aplikácii chýba, hodnoty môžeš zadať aj ručne.

V niektorých oblastiach potrebuješ aj **región**. Je to krátky kód oblasti, kam má tvoja správa prísť, napríklad `nl` pre Holandsko. Nový companion zatiaľ žiadny nemá. Potom síce môžeš čítať, čo píšu ostatní, ale repeatery, ktoré región sledujú, tvoje správy ďalej nepošlú.

1. Vyhľadaj svoje okolie v [odporúčaných nastaveniach](/guides/settings/) alebo sa opýtaj svojej [miestnej skupiny](/community/), ktorý kód potrebuješ.
2. Zadaj ten kód v aplikácii ako predvolený región. Pole nájdeš v experimentálnych nastaveniach.

Ak sa v tvojom okolí regióny nepoužívajú, nechaj pole prázdne.

## 6. Pozdrav ostatných {#hello}

1. **Daj vedieť, že si tu.** Stlač v aplikácii tlačidlo advertu a vyber *flood*. *Advert* je krátka správa s menom tvojho uzla. Repeatery ho posielajú ďalej, aby si ťa mohli pridať aj ľudia, ktorí sú ďalej.
2. **Napíš niečo do kanála Public.** Tento kanál už v aplikácii máš. Nepotrebuješ naň kontakty a každý, kto tvoju správu prijme, si ju môže prečítať.
3. **Daj zoznamu kontaktov trochu času.** Niekoho uvidíš, až keď prijmeš advert z jeho uzla. Repeatery ho predvolene posielajú každých 47 hodín, takže v prvý deň môže byť zoznam ešte prázdny.
4. **Pridaj si niekoho ručne.** Ide to aj bez advertu: naskenuj aplikáciou QR kód uzla. Na [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) ho nájdeš na stránke každého uzla, ktorý tam bolo počuť.
5. **Pošli súkromnú správu.** Otvor kontakt a napíš správu. Aj druhý človek ťa musí mať medzi kontaktmi.
6. **Pridaj kanál.** Ťukni na 3 bodky vpravo hore, vyber *Pridať kanál* a potom *Pripojiť sa k hashtagovému kanálu* a napíš názov. Na test použi `#test`. Tvoja [miestna skupina](/community/) vie, aké kanály sú v tvojom okolí, napríklad `#nl`.

Chceš sa s ostatnými stretnúť aj naživo? Pozri, či je v tvojom okolí nejaké [stretnutie](/meetings/).

## Keď niečo nefunguje {#troubleshooting}

- **Aplikácia nenájde tvoj uzol alebo párovanie zlyhá.** Možno máš na doske verziu pre USB. Čítaj ďalej na stránke [Bluetooth a párovanie](/support/bluetooth/).
- **Zoznam kontaktov je prázdny aj po 2 dňoch.** Čítaj ďalej na stránke [žiadne uzly ani kontakty](/support/no-nodes/).
- **Čítaš ostatných, ale nikto neodpovedá.** Najprv skontroluj, či máš správny región. Čítaj ďalej na stránke [správy nedorazia](/support/messages/#reach).
- **Niečo iné.** V časti [Pomoc](/support/) je stránka pre každý problém a tvoja [miestna skupina](/community/) pozná sieť okolo teba.
