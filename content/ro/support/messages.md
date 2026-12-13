---
title: Mesajele nu ajung
lead: Trimiți un mesaj, dar celălalt nu îl primește niciodată. Află dacă e un mesaj direct sau un mesaj pe canal, apoi verifică motivele pentru tipul respectiv.
description: Mesajele MeshCore nu ajung? Verifică contactele de ambele părți, regiunile de pe repetoare, numele și cheia canalului și raza nodului tău. Verificat pe firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-13'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Pagina aceasta se bazează pe firmware-ul MeshCore 1.19.0. Verifică întâi dacă
nodul tău vede măcar alte noduri. Dacă nu vede niciunul, începe cu
[niciun nod sau contact](/support/no-nodes/).

## Un mesaj direct nu ajunge {#direct}

**Fiecare trebuie să-l aibă pe celălalt la contacte.** Un nod aruncă mesajul de la
cineva pe care nu îl cunoaște și nu îl anunță pe expeditor. Trimite un anunț
flood și roagă-l pe celălalt să trimită și el unul. Apoi fiecare apare în lista celuilalt.

**Contactele vechi merg, cele noi niciodată.** Primul mesaj pleacă prin flood.
Dacă are o regiune, un repetor îl trimite mai departe doar dacă are acea
regiune. Un mesaj fără regiune trece, în afară de cazul în care repetorul
blochează astfel de mesaje. Mesajele următoare urmează o rută învățată, pe care
nicio verificare de regiune nu o oprește. Întreabă [grupul local](/community/)
ce regiuni au repetoarele din jurul tău și verifică
[setările pentru zona ta](/guides/settings/#traffic).

**Mesajul ajunge, dar confirmarea nu.** Celălalt ți-a citit mesajul, iar
aplicația ta încă așteaptă. Drumul înapoi poate fi mai slab decât cel dus.
La primul mesaj, aplicația destinatarului trimite confirmarea prin flood în
propria regiune. Dacă regiunea ta și cea a destinatarului diferă și niciun repetor nu le are pe
amândouă, confirmarea nu ajunge niciodată la tine. Stabilește o singură regiune
cu contactul tău sau întreabă [grupul local](/community/) pe care s-o folosiți.

**Înainte mergea, acum nu mai merge.** Un mesaj către un contact cunoscut
urmează ruta învățată. Dacă dispare un repetor de pe acea rută, mesajul se
pierde pe drum. Resetează în aplicație ruta către acel contact. Așa, următorul
mesaj pleacă prin flood și găsește o rută nouă.

## Un mesaj pe canal nu ajunge {#channel}

**Folosiți același canal.** Un canal înseamnă un nume și o cheie. La un canal
hashtag precum `#nl`, cheia derivă din nume, deci același nume dă același
canal. Verifică ortografia, cu tot cu `#`. La un canal privat, aveți nevoie
amândoi de aceeași cheie. Pe [Găsește canale](/guides/channels/) vezi canalele
auzite în țara ta, cu cheile lor.

**Repetoarele din jurul tău au regiunea canalului.** Un mesaj pe canal pleacă
mereu prin flood. Dacă are o regiune, un repetor care nu are acea regiune nu îl
trimite mai departe, la fel ca la primul mesaj direct de mai sus. Fără regiune,
mesajul trece, în afară de cazul în care repetorul blochează astfel de mesaje.

## Mesajul tău nu iese {#reach}

Citești ce scriu alții, dar nimeni nu îți răspunde. Deci presetarea ta e
corectă: cu una greșită nu ai auzi nimic.

**Vezi dacă te-a auzit un repetor.** Aplicația poate număra de câte ori nodul
tău a auzit un repetor trimițând mai departe mesajul tău. Dacă s-a întâmplat, un
repetor din apropiere are mesajul tău. Asta nu spune nimic despre destinatar. La
un mesaj direct primești confirmare de la destinatar, la un mesaj pe canal
niciodată.

**Repetorul ajunge la tine, dar tu nu ajungi la el.** Un repetor amplasat sus,
cu o antenă bună, ajunge la un nod mic. Semnalul nodului însă e prea slab ca
repetorul să-l audă peste zgomotul de acolo. Un repetor din lista ta de
contacte nu e mereu în rază: repetoarele trimit anunțurile mai departe, implicit
până la 8 salturi. Pe [hărți](/map/) vezi unde sunt repetoarele. Scoate nodul
afară sau du-l la o fereastră înaltă și verifică dacă antena e înșurubată.
Cei care își construiesc noduri semnalează antene vândute pentru 868 MHz, dar
făcute pentru 915 MHz. Vezi [ghidul despre antene](/guides/antenna/).
[Urmărește ruta](/support/reach-repeater/#ping) ca să vezi ce salt e slab.

**Mesajele tale nu au regiune.** Un companion nou nu are nicio regiune setată.
În multe zone, repetoarele sunt setate să arunce mesajele fără regiune, imediat
sau după un număr de salturi. Nodul tău nu filtrează după regiune ce primește,
așa că tu continui să citești mesajele celorlalți. Întreabă
[grupul local](/community/) ce regiune să setezi.

**Ai setat hash-uri de rută mai lungi.** Repetoarele cu firmware 1.13 sau mai
vechi aruncă mesajele cu un hash de rută de 2 sau 3 octeți. Readu-l la 1 octet
în setările experimentale ale aplicației și trimite din nou.

**Aplicația arată 10 dBm pe un Heltec V4.** E corect, deci nu crește valoarea:
amplificatorul de pe placă o transformă în aproximativ 22 dBm.

**Tot nu merge?** Întreabă [grupul local](/community/) sau vezi celelalte
[probleme](/support/).
