---
title: Când curentul lipsește zile întregi
lead: MeshCore funcționează fără internet și fără rețeaua electrică, dar numai dacă îl pregătești înainte de pana de curent. Află ce să organizezi acum și cum folosești rețeaua mesh cât timp nu ai curent.
description: 'Pregătește MeshCore pentru o pană lungă de curent: încarcă și testează companionul, află canalul grupului local, ține repetorul pornit pe baterie sau pe soare și trimite mai puțin cât lipsește curentul.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Un companion și un repetor alimentate de baterie transmit mai departe
mesajele chiar și fără curent și fără internet. Asta merge doar dacă ai
pregătit totul dinainte. În timpul unei pene de curent nu mai poți
descărca o aplicație, căuta un canal sau cumpăra o placă. Pagina aceasta
se bazează pe firmware-ul MeshCore 1.19.0.

{{< callout type="warning" >}}
MeshCore nu este un serviciu de urgență. Dacă ești în pericol, sună la 112.
Nimeni nu știe dacă rețeaua mesh din zona ta transmite un mesaj într-o
criză: depinde de repetoarele din jur, de bateriile lor și de trafic.
{{< /callout >}}

## Înainte să se ia curentul {#before}

- **Pregătește-ți companionul acum.** Companionul este nodul de pe care
  trimiți mesaje, asociat cu telefonul tău. Aplicația MeshCore comunică cu
  el prin Bluetooth, fără internet. Instalează firmware-ul, fă asocierea și
  alege astăzi [presetarea](/guides/settings/) pentru zona ta.
- **Salvează-ți contactele și canalele.** Adaugă ca contacte oamenii pe care
  vrei să-i contactezi și intră în canalele locale. În timpul penei de
  curent nu ai niciun site unde să le cauți.
- **Stabilește un canal cu cei din casă.** Alege un canal și o oră de
  verificare, de exemplu la fiecare oră fixă. Notează-le pe hârtie.
- **Cunoaște-ți grupul local.** [Grupul local](/community/) știe care
  repetoare au baterii și poate avea un canal pentru astfel de situații.
  Întreabă acum.
- **Încarcă și ține totul încărcat.** Păstrează o baterie externă pentru
  telefon și pentru companion și încarcă-le pe amândouă în fiecare lună.
  Verifică cât timp merge companionul cu o singură încărcare.
- **Testează.** Trimite o dată pe lună un mesaj cuiva aflat la câteva
  străzi distanță. Așa știi că merge înainte să ai nevoie de el.

## Repetorul tău {#repeater}

Un repetor transmite mai departe mesajele tuturor. Dacă e alimentat de la
priză, se oprește odată cu curentul. Ca să rămână pornit:

- **Dă-i o baterie.** Plănuiește cel puțin 5 până la 7 zile fără soare.
  În [ghidul pentru repetoare](/repeater-guide/#power) afli cum
  măsori consumul și cum dimensionezi bateria și panoul.
- **Activează economisirea energiei.** Cu `powersaving on`, repetorul
  doarme între pachete.
- **Ai grijă de ceas.** Un repetor fără modul de ceas pierde ora la fiecare
  pană de curent. Cu `clock sync` de pe telefon o setezi din nou.

## Cât timp nu ai curent {#during}

- **Trimite mai puțin.** Fiecare repetor care îți aude mesajul îl transmite
  din nou, iar toate împart timpul de emisie. Scrie mesaje scurte și nu
  repeta un mesaj la care încă nu ți-a răspuns nimeni.
- **Rămâi în regiunea ta.** Trimite în cea mai mică
  [regiune](/guides/settings/#traffic) care îi cuprinde pe cei cărora le
  scrii.
- **Economisește bateriile.** Redu luminozitatea ecranului telefonului și
  verifică rețeaua mesh la orele stabilite, nu toată ziua.
- **Așteaptă-te la goluri.** [Hărțile de acoperire](/map/) și analizoarele
  au nevoie de internet, deci nu mai funcționează. Un repetor rămas fără
  baterie iese din rețeaua mesh. Mesajele pot lua atunci altă rută sau pot
  să nu mai ajungă.

## De ce mai ai nevoie {#else}

MeshCore transmite mesaje text scurte. Nu înlocuiește un radio pentru
știri sau o linie telefonică spre serviciile de urgență. Autoritățile îți
spun ce altceva să ții în casă, de exemplu
[Denk vooruit](https://www.denkvooruit.nl) în Țările de Jos și
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
în Germania.

[Ghidul Comisiei Europene privind pregătirea populației](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
din noiembrie 2026 sugerează ca planul gospodăriei să spună cum iei
legătura cu familia și prietenii când rețelele mobile nu merg. Rețeaua
mesh poate fi una dintre căi, după ce ai testat-o de acasă. Ghidul nu
pomenește niciun radio mesh.
