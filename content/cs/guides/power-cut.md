---
title: Když proud vypadne na několik dní
lead: MeshCore nepotřebuje internet ani elektřinu ze sítě, ale jen když ho nastavíš předem. Co si zařídit teď a jak mesh používat, dokud proud nejde.
description: 'Připrav MeshCore na dlouhý výpadek proudu: nabij a otestuj svůj companion, znej kanál své místní skupiny, nech repeater běžet na baterii nebo ze slunce a během výpadku posílej méně.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Companion a repeater na baterii předávají zprávy dál, i když chybí proud a
internet. Funguje to ale jen tehdy, když všechno nastavíš předem. Během
výpadku si nestáhneš aplikaci, nenajdeš kanál ani nekoupíš desku. Tato
stránka vychází z firmwaru MeshCore 1.19.0.

{{< callout type="warning" >}}
MeshCore není záchranná služba. V nebezpečí volej 112. Nikdo neví, jestli
mesh ve tvém okolí v krizi zprávu doručí. Záleží na repeaterech kolem
tebe, na jejich bateriích a na provozu.
{{< /callout >}}

## Než proud vypadne {#before}

- **Nastav si companion hned.** Companion je uzel, ze kterého píšeš
  zprávy, spárovaný s tvým telefonem. Aplikace MeshCore s ním komunikuje
  přes Bluetooth, bez internetu. Nahraj do něj firmware, spáruj ho a ještě
  dnes nastav [předvolbu](/guides/settings/) pro svou oblast.
- **Ulož si kontakty a kanály.** Lidi, se kterými chceš být ve spojení, si
  přidej jako kontakty a připoj se k místním kanálům. Během výpadku je
  nedohledáš na žádném webu.
- **Domluv se s domácností na kanálu.** Vyber jeden kanál a čas kontroly,
  třeba každou celou hodinu. Zapiš si to na papír.
- **Poznej svou místní skupinu.** Tvoje [místní skupina](/community/) ví,
  které repeatery mají baterie. Možná pro tyhle situace provozuje i vlastní
  kanál. Zeptej se teď.
- **Nabíjej a měj nabito.** Měj powerbanku pro telefon i companion a
  obojí každý měsíc nabij. Zjisti, jak dlouho tvůj companion vydrží na jedno
  nabití.
- **Vyzkoušej to.** Jednou za měsíc pošli zprávu někomu o pár ulic dál.
  Budeš tak vědět, že to funguje, ještě než to budeš potřebovat.

## Tvůj repeater {#repeater}

Repeater předává zprávy dál pro všechny. Když běží ze sítě, vypne se
zároveň s proudem. Aby fungoval dál:

- **Dej mu baterii.** Počítej aspoň s 5 až 7 dny bez slunce. V
  [návodu k repeateru](/repeater-guide/#power) najdeš, jak změřit odběr a
  jak dimenzovat baterii a panel.
- **Zapni úsporný režim.** Příkazem `powersaving on` necháš repeater mezi
  pakety spát.
- **Zajisti, aby hodiny vydržely.** Repeater bez modulu hodin ztratí
  nastavený čas při každém výpadku proudu. Příkazem `clock sync` z telefonu
  ho nastavíš znovu.

## Během výpadku {#during}

- **Posílej méně.** Každý repeater, který tvou zprávu zachytí, ji vyšle
  znovu. Všechny přitom sdílejí stejný vysílací čas. Piš krátké zprávy a
  neopakuj zprávu, na kterou ještě nikdo neodpověděl.
- **Zůstaň ve svém regionu.** Posílej do nejmenšího
  [regionu](/guides/settings/#traffic), který pokryje lidi, kterým píšeš.
- **Šetři baterie.** Sniž jas displeje telefonu a mesh kontroluj
  v domluvených časech, ne celý den.
- **Počítej s výpadky.** [Mapy pokrytí](/map/) a analyzátory potřebují
  internet, takže přestanou fungovat. Repeater, kterému dojde baterie,
  z meshe vypadne. Zprávy pak můžou jít jinou cestou, nebo nedorazí vůbec.

## Co dalšího potřebuješ {#else}

MeshCore přenáší krátké textové zprávy. Nenahradí rádio se zpravodajstvím
ani telefonní linku k záchranným složkám. Co dalšího mít doma, ti řekne
tvoje vláda, například [Denk vooruit](https://www.denkvooruit.nl) v Nizozemsku a
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
v Německu.

Evropská komise ve svých
[pokynech k připravenosti obyvatelstva](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
z listopadu 2026 doporučuje, aby domácí plán říkal, jak se spojíš s rodinou
a přáteli, když nefungují mobilní sítě. Mesh může být jednou z cest, jakmile
ho vyzkoušíš z domova. Pokyny žádné mesh rádio nejmenují.
