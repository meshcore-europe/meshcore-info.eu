---
title: Vytvoř soukromý kanál
lead: Soukromý kanál je skupinový chat pro lidi, které si vybereš. Vytvoříš ho v aplikaci, pošleš jim jeho klíč a číst ho můžou jen oni.
description: 'Jak vytvořit soukromý kanál v MeshCore: založíš ho v aplikaci, klíč sdílíš jako QR kód, přidáš kanál od někoho jiného a zjistíš, co z něj ostatní pořád vidí. Ověřeno na firmwaru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Tato stránka vychází z firmwaru MeshCore 1.19.0. Názvy nabídek se mezi verzemi
aplikace můžou trochu lišit.

Kanál tvoří název a klíč. Klíč veřejného kanálu a kanálů s hashtagem, třeba
`#utrecht`, může znát kdokoli. Soukromý kanál dostane náhodný klíč. Číst ho
pak můžou jen lidé, kterým klíč dáš.

## Vytvoř kanál {#make}

1. V aplikaci otevři kanály a klepni na tlačítko pro přidání kanálu.
2. Zvol vytvoření soukromého kanálu a dej mu název.
3. Aplikace pro něj vygeneruje náhodný klíč. Psát do něj můžeš hned.

Název je jen popisek na tvém vlastním uzlu. Kdo kanál čte, určuje klíč. Dva
soukromé kanály se stejným názvem jsou proto pořád dva různé kanály.

## Sdílej klíč {#share}

Otevři kanál a zvol sdílení. Aplikace ukáže QR kód s názvem a klíčem.

- **Ukaž QR kód** lidem, které v kanálu chceš, třeba na
  [setkání](/meetings/).
- **Klíč pošli** jen přes chat, kterému věříš, nebo jako soukromou zprávu
  přes mesh. Nikdy ho nezveřejňuj v kanálu, ve skupinovém chatu ani na fóru.

Každý, kdo má klíč, může kanál číst i do něj psát. Klíč může také poslat dál.
Vzít ho zpátky nemůžeš. Když chceš někoho vyřadit, vytvoř nový kanál a jeho
klíč pošli jen ostatním.

## Přidej kanál, který ti někdo poslal {#add}

1. V aplikaci otevři kanály a klepni na tlačítko pro přidání kanálu.
2. Naskenuj QR kód, nebo zvol připojení k soukromému kanálu a zadej název
   a klíč.
3. Zprávy v kanálu se ti začnou zobrazovat od této chvíle. Starší zprávy
   nedostaneš.

Uzel má pevný počet míst pro kanály, na většině desek od 8 do 40. Když jsou
všechna obsazená, odstraň kanál, který už nepoužíváš.

## Kdo ho může číst {#who}

Zprávu můžou přečíst jen uzly s klíčem. Repeatery ji předávají dál, aniž by ji
četly, stejně jako u [soukromé zprávy](/support/private-message/).

Co ostatní pořád vidí a co [observery](/network/) hlásí do map:

- že odešla zpráva do kanálu, kdy a přes které repeatery;
- 1bajtovou nápovědu ke klíči, mnohem kratší, než aby z ní někdo klíč
  zjistil.

Nevidí název kanálu, text zprávy ani to, kdo ji napsal.

Jméno v kanálu nic nedokazuje. Kdokoli s klíčem může psát pod libovolným
jménem. Pro sdělení, které smí říct jen jeden člověk, proto použij
[soukromou zprávu](/support/private-message/).

Zpráva do kanálu se vždy šíří jako flood, takže zabírá vysílací čas v celé
oblasti. Piš krátké zprávy.

Dál: [spoj se s repeaterem](/support/reach-repeater/).
