---
title: Közreműködés
lead: Ezt az oldalt önkéntesek írják, ellenőrzik és fordítják. Így segíthetsz, GitHub-fiókkal vagy anélkül.
description: Vedd fel a közösségedet, egy eszközt vagy egy projektet, nézz át egy fordítást, vagy javíts egy útmutatót a meshcore-info.eu oldalon.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

Az oldal teljes tartalma egy nyilvános
[GitHub-tárolóban](https://github.com/meshcore-europe/meshcore-info.eu) található. A kisebb
változtatásokat egy GitHub-űrlapon (issue) küldheted be. A nagyobbakat pull
requestként adod be: ez egy javasolt módosítás a fájlokon, amelyet egy karbantartó átnéz.
Minden változtatást egy karbantartó ellenőriz, mielőtt élesbe kerül.

Nincs GitHub-fiókod? Írd meg nekünk a [Discordon](https://discord.meshcore-info.eu/), ha
hiányzik egy csoport, hibás egy adat, vagy furcsán hangzik egy fordítás. Onnan
egy önkéntes viszi tovább.

## Miért csináljuk {#why}

Azért készítjük a meshcore-info.eu és a [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) oldalt, mert szeretjük a technikát: a rádiót, az antennákat és a hálózatot, amelyet te magad építesz. És mert a jól működő mesh mindenkinek segít, aki használja. Ahol sok átjátszó van közel egymáshoz, ott a mesh akkor is működik tovább, ha az egyik kiesik. Ehhez olyan emberek kellenek, akik tudják, milyen beállításokat használnak a szomszédaik, és látják, mit csinál a csomópontjuk. Ez az oldal elmagyarázza, az elemző pedig megmutatja. Mindkettő ingyenes, reklámok, bolti linkek és követés nélkül.

## Vedd fel a közösségedet {#community}

Helyi MeshCore-csoportot működtetsz, amelyhez bárki csatlakozhat? Töltsd ki a
[közösségi űrlapot](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml)
a csoport nevével, a területtel és a nyilvános linkekkel. A felvétel után a csoportod
minden nyelven megjelenik a [Helyi csoportok](/community/) oldalon.

## Javasolj egy eszközt vagy egy projektet {#device-project}

Az [eszközök oldalán](/devices/) a gyártói dokumentációból vett műszaki adatok szerepelnek,
és az oldal sosem hivatkozik webáruházakra. Hardvert az
[eszközűrlapon](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml) javasolhatsz.
Készítettél MeshCore-hoz alkalmazást, eszközt, hidat vagy hardvertervet nyilvános forráskóddal?
Vedd fel a
[projektűrlapon](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## Nézz át egy fordítást {#translate}

A más nyelvű oldalak gépi fordításként indulnak, és ezt az oldal tetején jelzik is.
A fordítások külön tárolóban vannak,
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n) néven, így
sosem kell az oldal kódjához nyúlnod. Ha jól beszélsz valamelyik nyelvet,
jobbá teheted a fordítást:

1. Nyisd meg az oldalt, és kattints a „Segíts javítani ezt a fordítást” linkre. Ez
   megnyitja a fájlt a GitHubon, ahol a böngésződben szerkesztheted.
2. Javítsd a megfogalmazást. A linkeket, a kódot, a számokat és az olyan neveket, mint a MeshCore,
   hagyd pontosan úgy, ahogy vannak.
3. A fájl tetején lévő `translation` blokkban írd át a `status: ai` sort
   `status: human` értékre, majd javasold a változtatást.

A rövid szövegek, például egy közösség vagy egy projekt leírása, a
`data/i18n/<language>.json` fájlban vannak. A gépi bejegyzést cseréld le a saját
megfogalmazásodra, sima szövegként, idézőjelek között.

AI-ügynökkel dolgozol? Dolgoztasd a
[fordítások tárolójában](https://github.com/meshcore-europe/meshcore-i18n),
amely az ügynököknek szóló lépéseket tartalmazza. Az ügynök lefordítja, ami hiányzik,
a többit pedig megmutatja neked, hogy ellenőrizd. Csak az számít átnézettnek, amit elolvastál.

Hibás szót találtál, de nincs időd kijavítani? Jelezd a
[fordítási űrlapon](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## Javíts egy útmutatót {#guides}

Az útmutatók először angolul készülnek, a fordítások ebből születnek. A javításokat
és az új témákat a
[tartalmi űrlapon](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
vagy pull requestben várjuk. A tényekhez forrás kell: a MeshCore firmware-e vagy dokumentációja,
szabályozó hatóság, gyártó vagy karbantartó. Írj a saját szavaiddal. Rövid
idézet belefér, ha megjelölöd a forrását.

A [közreműködői útmutató](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
elmagyarázza, hogyan dolgozhatsz az oldalon a saját gépeden.

## A fordítások állapota {#coverage}

A „Reviewed” azt jelenti, hogy egy ember ellenőrizte;
a „Machine” azt, hogy gépi fordítás, amelyet még senki sem nézett át;
az „Outdated” azt, hogy az angol szöveg a fordítás elkészülte után megváltozott;
a „Missing” azt, hogy az oldalnak még nincs fordítása.

{{< coverage >}}

## Köszönetnyilvánítás {#credits}

Az oldal az [Astro](https://astro.build/) keretrendszerrel készült. Az IBM Plex Sans és
az IBM Plex Mono betűtípust használja, a SIL Open Font License alatt. A fordítások
a [kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n)
konvencióit követik, és annak MeshCore-szójegyzékeit használják. Magát a MeshCore-t a
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) tárolóban fejlesztik.

A szövegek és a fordítások CC BY 4.0, a kód MIT
licenc alatt érhető el.
