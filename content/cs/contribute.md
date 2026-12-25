---
title: Přispěj
lead: Dobrovolníci tento web píšou, kontrolují a překládají. Tady zjistíš, jak můžeš pomoct, s účtem na GitHub i bez něj.
description: Přidej svou komunitu, zařízení nebo projekt, zkontroluj překlad nebo vylepši příručku na meshcore-info.eu.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

Celý obsah webu je ve veřejném
[repozitáři na GitHubu](https://github.com/meshcore-europe/meshcore-info.eu). Drobné změny
pošleš přes formulář na GitHubu (issue). Větší změny pošleš jako pull
request: návrh úpravy souborů, který zkontroluje správce. Správce
prověří každou změnu, než se objeví na webu.

Nemáš účet na GitHubu? Napiš nám na [Discord](https://discord.meshcore-info.eu/): chybějící
skupinu, špatný údaj nebo překlad, který zní divně. Dobrovolník
se o to postará.

## Proč to děláme {#why}

Děláme meshcore-info.eu a [meshcore-analyzer.eu](https://meshcore-analyzer.eu/), protože nás ta technika baví: rádio, antény a síť, kterou si postavíš vlastníma rukama. A protože dobře fungující mesh pomáhá všem, kdo ho používají. Kde je hodně repeaterů blízko sebe, mesh funguje dál, i když jeden vypadne. K tomu jsou potřeba lidé, kteří vědí, jaká nastavení používají jejich sousedé, a kteří vidí, co jejich uzel dělá. Tento web to vysvětluje a analyzátor to ukazuje. Oba jsou zdarma, bez reklam, odkazů na obchody a sledování.

## Přidej svou komunitu {#community}

Vedeš místní skupinu MeshCore, ke které se může přidat kdokoli? Vyplň
[formulář pro komunity](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml).
Uveď název, oblast a veřejné odkazy. Po přidání se tvoje skupina objeví
na stránce [Místní skupiny](/community/) ve všech jazycích.

## Navrhni zařízení nebo projekt {#device-project}

Na [stránce zařízení](/devices/) jsou parametry z dokumentace výrobců
a nikdy tam nejsou odkazy na obchody. Hardware navrhneš přes
[formulář pro zařízení](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml).
Vytvořil jsi aplikaci, nástroj, most nebo hardwarový návrh pro MeshCore s veřejným zdrojovým
kódem? Přidej ho přes
[formulář pro projekt](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## Zkontroluj překlad {#translate}

Stránky v jiných jazycích vznikají jako strojový překlad a nahoře to
uvádějí. Překlady mají vlastní repozitář,
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n), takže
kódu webu se nikdy nemusíš dotknout. Pokud některý z jazyků dobře ovládáš,
můžeš překlad vylepšit:

1. Otevři stránku a klikni na „Pomoz vylepšit tento překlad“. Otevře se
   soubor na GitHubu, kde ho upravíš přímo v prohlížeči.
2. Oprav znění. Odkazy, kód, čísla a názvy jako MeshCore nech
   přesně tak, jak jsou.
3. V bloku `translation` nahoře změň `status: ai` na
   `status: human` a navrhni změnu.

Krátké texty, třeba popis komunity nebo projektu, jsou v
`data/i18n/<language>.json`. Strojový záznam nahraď vlastním zněním,
zapsaným jako prostý text v uvozovkách.

Pracuješ s AI agentem? Nech ho pracovat v
[repozitáři překladů](https://github.com/meshcore-europe/meshcore-i18n),
kde jsou postupy pro agenty. Agent přeloží, co chybí, a zbytek ti
ukáže ke kontrole. Jako zkontrolované se počítá jen to, co jsi přečetl.

Našel jsi špatné slovo, ale nemáš čas ho opravit? Nahlas ho přes
[formulář pro překlad](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## Vylepši příručku {#guides}

Příručky píšeme nejdřív anglicky a z angličtiny je překládáme. Opravy
a nová témata rádi přijmeme přes
[formulář pro obsah](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
nebo jako pull request. Fakta musí mít zdroj: firmware nebo dokumentaci MeshCore,
regulační úřad, výrobce nebo správce. Piš vlastními slovy. Krátká
citace s uvedením zdroje je v pořádku.

V [příručce pro přispěvatele](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
najdeš, jak na webu pracovat na vlastním počítači.

## Stav překladů {#coverage}

„Zkontrolováno“ znamená, že překlad prověřil
člověk. „Strojově“ znamená strojový překlad, který zatím nikdo nezkontroloval.
„Zastaralé“ znamená, že se anglický text po vzniku překladu změnil.
„Chybí“ znamená, že stránka zatím nemá překlad.

{{< coverage >}}

## Poděkování {#credits}

Web je postavený na [Astro](https://astro.build/). Používá písma
IBM Plex Sans a IBM Plex Mono pod licencí SIL Open Font License. Překlady
se řídí
konvencemi projektu [kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n) a
sdílejí jeho glosáře pro MeshCore. Samotný MeshCore se vyvíjí v repozitáři
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore).

Texty a překlady jsou pod licencí CC BY 4.0, kód pod licencí
MIT.
