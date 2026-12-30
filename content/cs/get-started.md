---
title: Začínáme
lead: Od nového rádia k první zprávě v meshi. Potřebuješ malé rádio LoRa, počítač pro instalaci MeshCore a telefon nebo notebook pro aplikaci.
description: Nainstaluj MeshCore na své rádio z prohlížeče, spáruj aplikaci, nastav rádiovou předvolbu a region, které se používají ve tvém okolí, a pošli první zprávu.
eyebrow: 6 kroků · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Tyto kroky jsou napsané pro firmware MeshCore 1.19.0. Ve tvé verzi aplikace se nabídky můžou jmenovat trochu jinak.

Tato slova se vracejí v každém kroku:

- **Deska** je malé zařízení LoRa, které si koupíš. LoRa je rádiová technika, která posílá krátké zprávy na velkou vzdálenost a spotřebuje málo energie.
- **Firmware** je software, který běží na desce. Nahrát ho tam se říká **flashovat**.
- **Uzel** je deska s MeshCore. Uzel, ze kterého posíláš vlastní zprávy, se jmenuje **companion**.
- **Repeater** je uzel, který předává dál zprávy ostatních.

## 1. Vyber desku {#device}

Na [stránce zařízení](/devices/) je u každé desky napsané, k čemu se hodí. Vyber si takovou, u které je uvedeno companion. Spáruješ ji s telefonem nebo notebookem přes Bluetooth nebo USB. Jsou i desky s vlastním displejem a klávesnicí a k těm telefon nepotřebuješ.

Vezmi verzi pro 868 MHz. S anténou z krabice můžeš klidně začít.

Máš teď na desce Meshtastic? Pak ho nahradíš MeshCore. Potom už si s uzly Meshtastic psát nemůžeš.

{{< callout type="warning" >}}
Vždycky nejdřív připoj anténu a teprve potom desku zapni. Když LoRa rádio vysílá bez antény, čip se může zničit.
{{< /callout >}}

## 2. Nainstaluj na ni MeshCore {#flash}

1. Připoj desku k počítači kabelem USB. Pokud počítač desku nevidí, zkus jiný kabel. Některé kabely umí jen nabíjet.
2. Otevři [flasher](/firmware/flasher/) v prohlížeči Chrome, Edge nebo Opera.
3. Vyber svou desku a potom roli **Companion, Bluetooth**. Pokud ji budeš používat jen s kabelem, vyber **Companion, USB**.
4. U nové desky vyber **Čistá instalace** a stiskni **Připojit a nahrát**. U některých desek zkopíruješ soubor na desku ručně. Flasher ti pak ukáže, jak na to.

Pokud budeš později chtít novější verzi, vyber **Aktualizace**. Zůstanou ti kontakty a taky klíč, podle kterého ostatní poznají tvůj uzel. Při čisté instalaci přijdeš o obojí.

Když to nejde, podívej se na [webový flasher nefunguje](/support/flasher/).

## 3. Nainstaluj aplikaci {#app}

Oficiální aplikace MeshCore je pro Android, iOS, Windows, macOS a Linux. Na stránce [Aplikace pro MeshCore](/apps/) jsou všechny verze a jejich ceny. Na počítači nemusíš nic instalovat: otevři [app.meshcore.nz](https://app.meshcore.nz) v Chrome nebo Edge a připoj uzel kabelem USB.

Máme rádi i [KiekR](https://kiekr.app/). V téhle aplikaci posíláš zprávy a na mapě vidíš, kde máš pokrytí. KiekR je zatím v betě a jen pro telefon. Další kroky se týkají oficiální aplikace.

## 4. Spáruj svůj uzel {#pair}

Zapni uzel, otevři aplikaci a připoj se přes Bluetooth. Pokud se aplikace zeptá na PIN, najdeš ho na displeji uzlu. Pokud uzel displej nemá, je to `123456`.

Potom dej uzlu jméno. V meshi ho vidí všichni, takže radši nepoužívej celé jméno ani adresu.

## 5. Nastav si předvolbu a region {#preset}

Tvoje rádio musí mít stejné hodnoty jako uzly kolem tebe, jinak nic neslyšíš. K tomu jsou **předvolby**: 1 volba nastaví všechny hodnoty správně. V nastavení rádia v aplikaci vyber předvolbu, která se používá v tvém okolí.

{{< presets >}}

Pokud tvoje země v seznamu není, vyber **EU/UK (Narrow)**. Pokud tvoje předvolba v aplikaci chybí, můžeš hodnoty zadat i ručně.

V některých oblastech potřebuješ taky **region**. Je to krátký kód oblasti, kam má tvoje zpráva dojít, například `nl` pro Nizozemsko. Nový companion zatím žádný nemá. Pak sice můžeš číst, co píšou ostatní, ale repeatery, které region sledují, tvoje zprávy dál nepředají.

1. Najdi své okolí v [doporučených nastaveních](/guides/settings/), nebo se zeptej své [místní skupiny](/community/), jaký kód potřebuješ.
2. Zadej ten kód v aplikaci jako výchozí region. Pole najdeš v experimentálním nastavení.

Pokud se ve tvém okolí regiony nepoužívají, nech pole prázdné.

## 6. Pozdrav ostatní {#hello}

1. **Dej vědět, že tu jsi.** Stiskni v aplikaci tlačítko advertu a vyber *flood*. *Advert* je krátká zpráva se jménem tvého uzlu. Repeatery ho předávají dál, aby si tě mohli přidat i lidé, kteří jsou dál.
2. **Napiš něco do kanálu Public.** Tenhle kanál už v aplikaci máš. Nepotřebuješ k němu kontakty a každý, kdo tvou zprávu přijme, si ji může přečíst.
3. **Dej seznamu kontaktů trochu času.** Někoho uvidíš, až přijmeš advert z jeho uzlu. Repeatery ho ve výchozím nastavení posílají každých 47 hodin, takže první den může být seznam ještě prázdný.
4. **Přidej si někoho ručně.** Jde to i bez advertu: naskenuj aplikací QR kód uzlu. Na [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) ho najdeš na stránce každého uzlu, který tam byl slyšet.
5. **Pošli soukromou zprávu.** Otevři kontakt a napiš zprávu. Druhý člověk tě také musí mít v kontaktech.
6. **Přidej kanál.** Klepni na 3 tečky vpravo nahoře, vyber *Přidat kanál* a pak *Připojit se k hashtag kanálu* a napiš název. Na test použij `#test`. Tvoje [místní skupina](/community/) ví, jaké kanály jsou ve tvém okolí, například `#nl`.

Chceš ostatní poznat i osobně? Podívej se, jestli je ve tvém okolí nějaké [setkání](/meetings/).

## Když něco nefunguje {#troubleshooting}

- **Aplikace nenajde tvůj uzel nebo se párování nedaří.** Možná máš na desce verzi pro USB. Čti dál na stránce [Bluetooth a párování](/support/bluetooth/).
- **Seznam kontaktů je i po 2 dnech prázdný.** Čti dál na stránce [žádné uzly ani kontakty](/support/no-nodes/).
- **Čteš ostatní, ale nikdo neodpovídá.** Nejdřív zkontroluj, jestli máš správný region. Čti dál na stránce [zprávy nedorazí](/support/messages/#reach).
- **Něco jiného.** V [Nápovědě](/support/) je stránka pro každý problém a tvoje [místní skupina](/community/) zná mesh kolem tebe.
