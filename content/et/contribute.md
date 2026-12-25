---
title: Aita kaasa
lead: Seda saiti kirjutavad, kontrollivad ja tõlgivad vabatahtlikud. Siit näed, kuidas aidata, GitHubi kontoga või ilma.
description: Lisa oma kogukond, seade või projekt, vaata tõlge üle või täienda mõnda juhendit saidil meshcore-info.eu.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

Kogu selle saidi sisu asub avalikus
[GitHubi hoidlas](https://github.com/meshcore-europe/meshcore-info.eu). Väikesed muudatused
esitad GitHubis vormiga (issue). Suuremad muudatused esitad pull requestina: see on
failide muudatusettepanek, mille hooldaja üle vaatab. Hooldaja kontrollib iga muudatust,
enne kui see avaldatakse.

Sul pole GitHubi kontot? Anna meile [Discordis](https://discord.meshcore-info.eu/) teada,
kui mõni grupp on puudu, mõni fakt vale või tõlge kõlab veidralt. Edasi tegeleb sellega
vabatahtlik.

## Miks me seda teeme {#why}

Teeme saite meshcore-info.eu ja [meshcore-analyzer.eu](https://meshcore-analyzer.eu/), sest meile meeldib tehnika: raadio, antennid ja võrk, mille ehitad oma kätega. Ja sest hästi toimiv võrk aitab kõiki, kes seda kasutavad. Kus palju repiitereid on üksteise lähedal, töötab võrk edasi ka siis, kui üks neist ära langeb. Selleks on vaja inimesi, kes teavad, milliseid seadeid nende naabrid kasutavad, ja kes näevad, mida nende sõlm teeb. See sait selgitab seda ja analüsaator näitab seda. Mõlemad on tasuta, ilma reklaamide, poelinkide ja jälgimiseta.

## Lisa oma kogukond {#community}

Kas sa juhid kohalikku MeshCore'i gruppi, millega igaüks saab liituda? Täida
[kogukonna vorm](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml)
ja lisa sinna nimi, piirkond ja avalikud lingid. Kui sinu grupp on lisatud, ilmub see
[Kohalike gruppide](/community/) lehele igas keeles.

## Soovita seadet või projekti {#device-project}

[Seadmete lehel](/devices/) on tootjate dokumentatsioonist pärit tehnilised andmed ja
sealt ei lingita kunagi poodidesse. Riistvara saad soovitada
[seadmevormiga](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml).
Oled teinud MeshCore'i jaoks avaliku lähtekoodiga rakenduse, tööriista, silla või
riistvaralahenduse? Lisa see
[projektivormiga](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## Vaata tõlge üle {#translate}

Teiskeelsed lehed on algul masintõlked ja lehe ülaosas on see ka kirjas. Tõlked on
eraldi hoidlas
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n), nii et
saidi koodi ei pea sa kunagi puutuma. Kui valdad mõnda neist keeltest hästi, saad tõlget
parandada:

1. Ava leht ja vajuta linki „Aita seda tõlget parandada“. Fail avaneb GitHubis, kus saad
   seda brauseris muuta.
2. Paranda sõnastust. Jäta lingid, kood, numbrid ja nimed, näiteks MeshCore, täpselt
   samaks.
3. Muuda ülaosas plokis `translation` väärtus `status: ai` väärtuseks `status: human` ja
   esita muudatusettepanek.

Lühikesed tekstid, näiteks kogukonna või projekti kirjeldus, on failis
`data/i18n/<language>.json`. Asenda masintõlgitud kirje oma sõnastusega,
mille kirjutad lihttekstina jutumärkide vahele.

Kasutad AI-agenti? Lase tal töötada
[tõlgete hoidlas](https://github.com/meshcore-europe/meshcore-i18n),
kus on juhised agentidele. Agent tõlgib puuduva osa ja annab
ülejäänu sulle kontrollida. Ülevaadatuks loetakse ainult see, mille oled läbi lugenud.

Leidsid vale sõna, aga sul pole aega seda parandada? Teata sellest
[tõlkevormiga](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## Täienda juhendit {#guides}

Juhendid kirjutatakse kõigepealt inglise keeles ja tõlgitakse sealt edasi. Parandused
ja uued teemad on oodatud
[sisuvormi](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
või pull requesti kaudu. Faktidel peab olema allikas: MeshCore'i püsivara või
dokumentatsioon, järelevalveasutus, tootja või hooldaja. Kirjuta oma sõnadega. Lühike
tsitaat koos allikaga sobib.

[Kaastöö juhendis](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
on kirjas, kuidas saidi kallal oma arvutis töötada.

## Tõlgete olek {#coverage}

„Üle vaadatud“ tähendab, et tõlget on kontrollinud inimene. „Masintõlge“ tähendab, et tõlke
on teinud masin ja keegi pole seda veel üle vaadanud. „Aegunud“ tähendab, et ingliskeelne
tekst on pärast tõlkimist muutunud. „Puudub“ tähendab, et lehel pole veel tõlget.

{{< coverage >}}

## Tänuavaldused {#credits}

Sait on ehitatud raamistikuga [Astro](https://astro.build/). Saidil on kasutusel kirjatüübid
IBM Plex Sans ja IBM Plex Mono, mille litsents on SIL Open Font License. Tõlked järgivad
projekti [kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n) tavasid ja kasutavad selle
MeshCore'i sõnastikke. MeshCore'i ennast arendatakse hoidlas
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore).

Tekstide ja tõlgete litsents on CC BY 4.0, koodi litsents on MIT.
