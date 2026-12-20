---
title: Pakettisuodatin
lead: 'Estä toistintasi välittämästä roskaa: kaukaa tulevia floodeja, loputtomasti postaavaa bottia tai meluisaa kanavaa. Kokeile asetusta ensin ja ota se sitten käyttöön.'
description: 'DMC-toistinlaiteohjelmiston pakettisuodatin: mitä se pudottaa, valmiit asetukset tavalliselle ja kiireiselle toistimelle, jokainen suodatinkomento oletusarvoineen ja miten näet, mitä se pudotti.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-19'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Toistin (solmu, joka välittää viestejä eteenpäin) toistaa kaiken, minkä se kuulee.
Vilkkaassa meshissä mukana on myös roskaa. Botti lähettää viestin joka minuutti. Yksi solmu
lähettää ilmoituksensa uudelleen muutaman minuutin välein. Ilmoitus on tervehdys, jonka avulla muut löytävät solmun.
Perille tulee viestejä, jotka ovat kulkeneet puolen maan halki. Jokainen toisto vie
lähetysaikaa kaikilta ympärilläsi olevilta. Pakettisuodattimen avulla toistimesi pudottaa tämän liikenteen
eikä välitä sitä eteenpäin. Ohjeesta [Tee meshistä kestävä](/guides/resilient/) selviää,
mikä meshiäsi ensimmäisenä tukkii ja mikä auttaa suodattimen lisäksi.

{{< callout type="warning" >}}
Pakettisuodatin on osa **DMC-toistimen laiteohjelmistoa**. Se on
[Dutch-MeshCoren](https://github.com/Dutch-MeshCore/MeshCore) toistinversio.
Tavallisessa MeshCoressa ei ole pakettisuodatinta. Siinä on `region denyf *` ja
`set flood.max.unscoped`, jotka löydät sivulta [CLI-komennot](/guides/cli/). Tämä
ohje perustuu 5. joulukuuta 2026 julkaistuun 1.19.0.1-kehitysversioon (`99e4f96`).
Vakaassa 1.19.0-versiossa ei ole komentoa `filter snr` eikä komentoa `filter allow`.
Siinä ei voi myöskään lisätä yksityisiä kanavia tarkkailulistalle.
{{< /callout >}}

## Mitä suodatin tekee {#what}

Suodatin katsoo vain paketteja, jotka toistimesi välittää floodina (lähettää
kaikille kantaman solmuille). Se ei koske toistimesi omiin lähetyksiin eikä
paketteihin, jotka kulkevat tunnettua reittiä yhdelle solmulle. Myös
yksityisviestit ja pyynnöt omille yhteystiedoillesi ja niiltä kulkevat läpi.
Suodatin voi pudottaa:

- paketit, jotka ovat jo kulkeneet niin monen toistimen (hypyn) kautta kuin
  sallit, pakettityypeittäin;
- enemmän yhden tyypin paketteja minuutissa kuin sallit;
- ilmoituksen solmulta, joka on jo lähettänyt ilmoituksen viime tuntien aikana;
- floodit, jotka se kuuli niin heikosti, ettei niillä ole merkitystä;
- estämäsi kanavan viestit;
- kaiken, mikä tuli yhden estämäsi toistimen kautta;
- ryhmäviestit, jotka tulevat yhdeltä lähettäjältä tai sisältävät tietyn sanan
  tai kaavan, tai vain osan niistä;
- ryhmäviestit, jotka ovat rikki tai joiden aikaleima on kauempana
  menneisyydessä tai tulevaisuudessa kuin sallit.

Suodatin on **pois päältä**, kunnes kytket sen päälle. Asetat sen komennoilla.
Kirjoita ne USB:n kautta tämän sivuston [sarjakonsoliin](/firmware/console/).
Voit myös lähettää ne MeshCore-sovelluksesta, kuten
[toistinoppaassa](/repeater-guide/#config) neuvotaan.

## Hanki laiteohjelmisto {#firmware}

Flashaa **DutchMeshCore Repeater**
[DutchMeshCore Toolboxin](https://toolbox.dutchmeshcore.nl/) flasherilla.
Sivun [MQTT observerissasi](/guides/mqtt/) observer-laiteohjelmistossa on sama
suodatin.

## Kokeile ensin {#dryrun}

Dry-run-tilassa suodatin laskee jokaisen paketin, jonka se hylkäisi, mutta välittää sen silti eteenpäin.
Testaa asetusta näin ennen kuin se hylkää mitään:

```text
filter on
filter dryrun on
```

Kun dry-run on päällä, `filter`-komennon tilarivi päättyy tekstiin `(dry-run)`.
Luvut kertovat, mitä suodatin olisi pudottanut. Anna sen olla päällä vuorokauden ja
katso sitten lukuja (katso [Mitä se pudotti](#stats)). Kun luvut näyttävät
oikeilta, ota suodatin käyttöön:

```text
filter dryrun off
```

## Suositellut asetukset {#configs}

### Tavallinen toistin {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Ryhmäviestejä menee läpi enintään 20 minuutissa ja yksityisviestejä enintään 5
minuutissa. Rikkinäiset ryhmäviestit pudotetaan. Laiteohjelmiston oma tavallinen
asetus sallii 20 yksityisviestiä minuutissa. Tämä sivu käyttää arvoa 5, jota
laiteohjelmisto suosittelee heinäkuun 2026 yksityisviestitulvasta lähtien.

### Kiireinen toistin {#busy}

Toistimelle korkealla paikalla, josta se kuulee koko alueen, tai toistimelle,
joka on tulvan alla:

```text
filter on
filter malformed on
filter rate 05 10 60
filter rate 02 5 60
filter rate 04 5 60
filter advert 24
filter hops 05 16
filter hops 02 16
filter hops 04 8
```

Tämä puolittaa ryhmäviestit ja ilmoitukset ja päästää jokaisen solmun
ilmoituksen läpi kerran vuorokaudessa. Se pudottaa viestit, jotka ovat jo
kulkeneet 16 toistimen kautta. Uudelleenkäynnistyksen jälkeen jokaiselta
solmulta pääsee yksi ilmoitus läpi. Laiteohjelmiston omissa ohjeissa tähän
asetetaan myös `filter hash 2`. Tämä sivu jättää sen pois (syy kohdassa
[Kaikki asetukset](#settings)).

### Estä meluisa kanava {#channel}

```text
filter channel add #bot
```

Toistimesi kuulee kanavan edelleen. Se ei enää välitä sitä muille toistimille eikä companioneille (solmuille, joista ihmiset lähettävät viestejä). Enintään 16 kanavaa. Kanavan nimi alkaa merkillä `#` tai on `Public`.

Kanavilla on 1 tavun tiiviste, joten noin 1 kanavalla 256:sta on sama tiiviste kuin
`#bot`-kanavalla. Suodatin tarkistaa myös kanavan avaimen, joten nämä muut kanavat
pääsevät silti läpi. `filter channel add hash #bot` estää pelkän tiivisteen perusteella,
joten se hylkää myös nämä muut kanavat.

### Hidasta yhtä lähettäjää {#sender}

Botti postaa liian usein kanavalla, jonka haluat pitää:

```text
filter watch add #test
filter sender add Bob 60
```

Bobin viestit Public-kanavalla ja `#test`-kanavalla menevät nyt läpi kerran minuutissa. Loput pudotetaan.
Suodatin tunnistaa lähettäjän viestissä näkyvästä nimestä, joten nimensä vaihtava lähettäjä pääsee sen ohi.

Liian laajaan sääntöön, kuten kaikkia koskevaan `filter sender add *`,
voit tehdä poikkeuksen yhdelle lähettäjälle:

```text
filter allow add PA1XYZ Public
```

PA1XYZ pääsee nyt läpi kaikista lähettäjä- ja tekstisäännöistä Public-kanavalla. Enintään 8 poikkeusta.
Jätä kanava pois, niin poikkeus koskee kaikkia kanavia, joita säännöt tarkistavat.

### Nimeään vaihtava lähettäjä {#changing-name}

Osa roskapostista tulee joka viestissä uudella nimellä. Katso, mikä pysyy samana, ja kirjoita sääntö sen perusteella.

Nimen alku pysyy samana ja vain numero vaihtuu, esimerkiksi `Spammer278`
ja sitten `Spammer540`. Vertaa siis nimen alkua:

```text
filter sender add Spammer*
```

Nimi näyttää joka kerta samalta, mutta siinä on muiden aakkosten samannäköisiä kirjaimia.
Sovelluksesi näyttää yhden nimen. Suodatin näkee kymmeniä. Kun teksti pysyy
samana, vertaa tekstin sanaa:

```text
filter text add #SpamSlogan
```

Valitse sana, jota tavallisissa viesteissä ei käytetä, ja kokeile sääntöä ensin
komennolla `filter dryrun on`. Yleiseen sanaan perustuva sääntö hylkää myös oikeita viestejä.

### Estä yksi toistin ylävirrassa {#path}

Kun roskaa tulee yhden toistimen kautta, estä sen etuliite: sen tunnisteen alkuosa heksadesimaalimuodossa (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` näyttää estämäsi etuliitteet ja `filter stats path` sen,
paljonko kukin pudotti. `filter path remove a1b2` päästää toistimen taas läpi.
Lyhyt etuliite kuten `a1` estää myös kaikki muut toistimet, joiden tunnus
alkaa merkeillä `a1`. Käytä niin pitkää etuliitettä kuin voit. Enintään 8 etuliitettä.

## Kaikki asetukset {#settings}

Pakettityypit merkitään numeroilla. Toistimella `filter types` näyttää samat
numerot laiteohjelmiston nimillä, kuten `TXT_MSG` ja `GRP_TXT`:

| Numero | Tyyppi | Numero | Tyyppi |
| --- | --- | --- | --- |
| `00` | pyyntö | `06` | ryhmädata |
| `01` | vastaus | `07` | anonyymi pyyntö |
| `02` | yksityisviesti | `08` | reitti |
| `03` | kuittaus | `09` | jäljitys |
| `04` | ilmoitus | `10` | moniosainen |
| `05` | ryhmäviesti | `11` | ohjaus |

| Komento | Mitä se tekee | Oletus |
| --- | --- | --- |
| `filter on` / `filter off` | Kytkee suodattimen päälle tai pois. | pois |
| `filter dryrun on` / `off` | Laskee pudotukset, mutta välittää silti kaiken eteenpäin. | pois |
| `filter hops <type> <max>` | Pudottaa tyypin paketit, jotka ovat jo kulkeneet näin monen toistimen kautta, 0–64. | 32 ryhmäviesteille, 8 muille |
| `filter rate <type> <limit> <secs> [soft]` | Päästää läpi enintään `limit` tyypin pakettia `secs` sekunnissa. Kun `soft` on annettu, läpäisy vähenee vähitellen arvosta `soft` arvoon `limit`. `0` poistaa rajan. | 20 / 60 s yksityis- ja ryhmäviesteille, 10 ilmoituksille, 5 muille |
| `filter advert <hours>` | Päästää kunkin solmun ilmoituksen läpi kerran näin monessa tunnissa, enintään 720. `filter advert clear` unohtaa, mitkä solmut ovat jo päässeet läpi. | 0 (pois) |
| `filter snr <dB>` / `off` | Ei välitä floodia, joka kuultiin tätä heikommalla signaali-kohinasuhteella, -30–20. | pois |
| `filter channel add <#name>` | Lopettaa kanavan välittämisen. `filter channel add hash <#name>` estää kaikki kanavat, joilla on sama tiiviste. | ei mitään |
| `filter path add <hex>` | Pudottaa kaiken, mikä on tullut tällä etuliitteellä alkavan toistimen kautta, 2–8 heksanumeroa. | ei mitään |
| `filter sender add <name> [secs] [prob]` | Pudottaa lähettäjän ryhmäviestit Public-kanavalla ja tarkkailluilla kanavilla. `Bot*` osuu kaikkiin nimiin, jotka alkavat sanalla Bot. | ei mitään |
| `filter text add <word> [secs] [prob]` | Pudottaa sanan sisältävät ryhmäviestit Public-kanavalla ja tarkkailluilla kanavilla. `^word` osuu vain alkuun, `word$` vain loppuun. | ei mitään |
| `filter allow add <sender> [channel]` | Päästää lähettäjän kaikkien lähettäjä- ja tekstisääntöjen ohi, enintään 8. | ei mitään |
| `filter watch add <#name>` | Lähettäjä- ja tekstisäännöt lukevat myös tätä kanavaa, enintään 4. Public-kanavaa ne lukevat aina. `filter watch add <name> <key>` lisää yksityisen kanavan sen heksamuotoisella avaimella. | Public |
| `filter malformed on` / `off` | Pudottaa Public-viestit, jotka ovat tyhjiä, rikki tai joiden päiväys poikkeaa yli viikon (päiväystarkistus odottaa, kunnes kello on asetettu). | pois |
| `filter age <minutes>` / `off` | Pudottaa Public-kanavan ja tarkkailtujen kanavien ryhmäviestit, joiden päiväys on tätä kauempana menneisyydessä tai tulevaisuudessa, 1–10080. | pois |
| `filter hash <bytes>` | Pudottaa paketit, joiden reittitunniste on tätä lyhyempi, 1–3. | 1 |
| `filter reset` | Palauttaa kaikki asetukset oletusarvoihin. | |

Jokaisella `add`-komennolla on `remove` ja `list`, kuten `filter channel remove #bot`.
Lähettäjä- ja tekstisäännöissä `secs` päästää läpi yhden viestin näin monessa
sekunnissa. `prob` soveltaa sääntöä vain tähän osuuteen osumista, 1–100.
Enintään 8 lähettäjä- ja 8 tekstisääntöä. Nimissä ja sanoissa isot ja pienet
kirjaimet erotetaan. Nimi on enintään 15 merkkiä, sana enintään 23.

Nimi tai sana voi olla kaava. `[0-9]` vastaa yhtä numeroa. `{2,4}` toistaa sitä edeltävän osan 2–4 kertaa, ja `a|b` vastaa kumpaa tahansa. `.{0,6}` vastaa enintään 6:ta mitä tahansa merkkiä. Näin `Bot[0-9]{2,4}` löytää nimet Bot12, Bot123 ja Bot1234.
Kaavassa ei voi olla välilyöntiä: toistin jakaa komennon jokaisen välilyönnin kohdalta.
Käytä yhden välilyönnin paikalla `.{1}`, kuten `buy.{1}now`.

Nämä asetukset karsivat enemmän kuin ehkä odotat:

- `filter hash 2` pudottaa lähes kaiken liikenteen. Solmut lähettävät oletuksena 1 tavun reittitunnisteita.
- `filter age` luottaa toistimesi kelloon. Aseta kello sovelluksesta komennolla `clock sync`, tarkista se komennolla `clock` ja aloita väljästä arvosta: `filter age 60`. Toistin, jota et tavoita, voi ottaa ajan kuulemistaan ilmoituksista komennolla `clock mesh on`.

Kaikki asetukset säilyvät uudelleenkäynnistyksessä.

## Mitä se pudotti {#stats}

`filter` näyttää kokonaismäärät syittäin:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` näyttää yhden asetuksen tarkemmat tiedot. Aiheet ovat
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` ja `age`. `filter stats top` näyttää eniten pudotuksia
aiheuttavien solmujen tunnusten ensimmäisen tavun. Monella solmulla on sama tavu.
`filter stats air` näyttää lähetysajan, jonka toistimesi säästi, kun se ei välittänyt
näitä paketteja eteenpäin.

Laskurit alkavat taas 0:sta uudelleenkäynnistyksen ja `clear stats`
-komennon jälkeen.
