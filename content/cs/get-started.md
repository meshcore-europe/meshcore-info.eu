---
title: Začínáme
lead: Od nového rádia k první zprávě v meshi. Potřebuješ malé rádio LoRa, počítač pro instalaci MeshCore a telefon nebo notebook pro aplikaci.
description: Nainstaluj MeshCore na své rádio z prohlížeče, spáruj aplikaci, nastav rádiovou předvolbu a region, které se používají ve tvém okolí, a pošli první zprávu.
eyebrow: 6 kroků · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Tyto kroky odpovídají firmwaru MeshCore 1.19.0. Názvy nabídek v aplikaci se mezi verzemi mohou trochu lišit.

Tato slova se vracejí v každém kroku:

- **Deska** je malé rádio LoRa, které si koupíš. LoRa přenáší krátké zprávy na velkou vzdálenost s malou spotřebou energie.
- **Firmware** je software na desce. **Flashovat** znamená nainstalovat ho tam.
- **Uzel** je deska, na které běží MeshCore. Z té tvé bude **companion**: uzel, ze kterého píšeš.
- **Repeater** je uzel, který předává dál zprávy ostatních.

## 1. Vyber desku {#device}

Na [stránce zařízení](/devices/) si vyber desku, u které je uvedeno companion. Spáruješ ji s telefonem nebo notebookem přes Bluetooth nebo USB. Některé desky mají vlastní displej a klávesnici a fungují bez telefonu.

Vezmi verzi 868 MHz. Anténa z krabice stačí.

Běží na tvé desce teď Meshtastic? MeshCore ho nahradí a ty 2 spolu mluvit nemohou.

{{< callout type="warning" >}}
Než rádio zapneš, připoj anténu. LoRa rádio, které vysílá bez antény, si
může poškodit vlastní čip.
{{< /callout >}}

## 2. Nainstaluj na ni MeshCore {#flash}

1. Připoj desku k počítači datovým kabelem USB. Některé kabely jen nabíjejí a počítač pak desku nevidí.
2. Otevři [flasher](/firmware/flasher/) v prohlížeči Chrome, Edge nebo Opera.
3. Vyber svou desku a jako roli **Companion, Bluetooth**. Vyber **Companion, USB**, pokud ji budeš používat jen s kabelem.
4. U nové desky vyber **Čistá instalace** a stiskni **Připojit a nahrát**. U některých desek místo toho zkopíruješ na desku soubor; flasher ukáže jak.

**Aktualizace** vyber, až budeš později instalovat novější verzi. Zachová tvoje kontakty a tvůj klíč, podle kterého ostatní poznají tvůj uzel. Nová instalace smaže obojí.

Zastaví se to v půlce? Podívej se na [webový flasher nefunguje](/support/flasher/).

## 3. Nainstaluj aplikaci {#app}

Oficiální aplikace MeshCore běží na systémech Android, iOS, Windows, macOS a Linux. [Aplikace pro MeshCore](/apps/) odkazuje na každou verzi a říká, kolik stojí. Na počítači můžeš také použít [app.meshcore.nz](https://app.meshcore.nz) v Chrome nebo Edge, s kabelem USB.

Máme rádi i [KiekR](https://kiekr.app/), aplikaci do telefonu na psaní zpráv, která také mapuje pokrytí. Je v betě. Další kroky se drží oficiální aplikace.

## 4. Spáruj svůj uzel {#pair}

Zapni uzel, otevři aplikaci a připoj se k němu přes Bluetooth. Když se
aplikace zeptá na PIN:

- uzel **s** displejem ukáže PIN, zadej ho;
- uzel **bez** displeje používá `123456`.

Pak dej svému uzlu jméno. Vidí ho každý v meshi, takže vynech celé jméno a adresu, pokud je nechceš sdílet.

## 5. Nastav předvolbu a region svého okolí {#preset}

**Předvolba je povinná.** Nastavuje frekvenci a 3 další rádiové hodnoty. S jinými hodnotami, než mají uzly kolem tebe, neslyšíš nic. V nastavení rádia v aplikaci vyber předvolbu, která se používá ve tvém okolí:

{{< presets >}}

Tvoje země v seznamu není? Pak použij **EU/UK (Narrow)**. Tvoje předvolba není v aplikaci? Zadej její hodnoty ručně.

**Nastav region, pokud ho tvoje okolí používá.** Region je krátký kód oblasti, pro kterou je zpráva určena, například `nl` pro Nizozemsko. Nový companion žádný nemá a v některých oblastech repeatery zprávu bez regionu zahazují. Pak čteš ostatní, ale tvoje zprávy neprojdou.

1. Najdi své okolí v [doporučených nastaveních](/guides/settings/), nebo se zeptej své [místní skupiny](/community/), jaký kód použít.
2. Zadej ho jako výchozí region v experimentálním nastavení aplikace.

Tvoje okolí regiony nepoužívá? Nech pole prázdné.

## 6. Pozdrav ostatní {#hello}

1. **Ohlas se.** Stiskni v aplikaci tlačítko advertu a vyber *flood*. *Advert* je krátká zpráva se jménem tvého uzlu. Repeatery předávají flood advert dál, aby si tě mohli přidat i lidé, kteří jsou dál.
2. **Napiš do kanálu Public.** Tento kanál už v aplikaci je a nepotřebuješ k němu žádné kontakty. Každý, kdo tvou zprávu přijme, si ji může přečíst.
3. **Dej seznamu kontaktů čas.** Někdo se v něm objeví, když k tobě dorazí jeho advert. Repeatery posílají flood advert ve výchozím nastavení každých 47 hodin, takže prázdný seznam první den je normální.
4. **Přidej někoho ručně.** Nemusíš čekat na advert: naskenuj aplikací QR kód jeho uzlu. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) ho ukazuje na stránce každého uzlu, který slyšel.
5. **Pošli soukromou zprávu.** Otevři kontakt a piš. Druhý člověk tě také musí mít v kontaktech.
6. **Přidej kanál.** Klepni na 3 tečky vpravo nahoře v aplikaci, vyber *Add Channel* a pak *Join a Hashtag Channel* a napiš název. Na zkoušení použij `#test`. Tvoje [místní skupina](/community/) ví, které kanály jsou ve tvém okolí aktivní, například `#nl`.

Chceš ostatní poznat osobně? Podívej se na [setkání](/meetings/) ve svém okolí.

## Když něco nefunguje {#troubleshooting}

- **Aplikace nenajde tvůj uzel nebo se párování nedaří.** Na desce může být verze pro USB. Viz [Bluetooth a párování](/support/bluetooth/).
- **Seznam kontaktů je i po 2 dnech prázdný.** Viz [žádné uzly ani kontakty](/support/no-nodes/).
- **Čteš ostatní a nikdo neodpovídá.** Jako první zkontroluj svůj region. Viz [zprávy nedorazí](/support/messages/#reach).
- **Něco jiného.** [Nápověda](/support/) má stránku pro každý problém a tvoje [místní skupina](/community/) zná mesh kolem tebe.
