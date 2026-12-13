---
title: CLI-komennot
layout: cli
lead: Kaikki komennot toistimellesi, room serverillesi, sensorillesi tai companionillesi, ryhmiteltyinä sen mukaan, mitä haluat tehdä. Lue, mitä komento tekee ja mikä sen oletusarvo on, täytä oma arvosi ja kopioi se.
description: 'MeshCore-laiteohjelmiston 1.19.0 kaikki komennot toistimille, room servereille, sensoreille ja companioneille tehtävän mukaan ryhmiteltyinä: mitä komento tekee, millä arvolla laiteohjelmisto aloittaa ja missä solmuissa komento on.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-13'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Nämä komennot perustuvat MeshCore-laiteohjelmiston versioon 1.19.0, ja ne on poimittu laiteohjelmiston
lähdekoodista. Jos komento on lisätty vasta uudessa versiossa, sen kohdalla kerrotaan, minkä version se vaatii. Toistin
välittää viestejä eteenpäin, room server tallentaa ryhmän julkaisut, anturi
raportoi mittauksia. Room servereillä, antureilla ja companioneilla on monta yhteistä komentoa.
Jokaisen komennon kohdalla kerrotaan, missä solmuissa se on. "Mikä solmu?" näyttää vain
oman solmusi komennot.

Toistimelle, room serverille tai sensorille kirjoitat komennot tietokoneelta USB:n kautta, esimerkiksi tämän sivuston [sarjakonsolissa](/firmware/console/). MeshCore-sovellus lähettää ne meshin kautta. [Toistinoppaassa](/repeater-guide/#config) näytetään molemmat tavat.

Versiosta 1.18 alkaen myös companionilla on komentorivi. Companion on solmu, josta lähetät viestejä. Se on pariliitetty puhelimeesi tai kannettavaasi, tai sillä on oma näyttö. Avaa Command Line MeshCore-sovelluksen asetuksista. Sovelluksen version on oltava 1.50 tai uudempi. Yhteystieto, jolla on Remote CLI -oikeus, voi lähettää companionillesi samat komennot meshin kautta. Niihin kuuluvat myös Wi-Fi- ja PIN-komennot.

Komennon oletusarvo on toistimen arvo. Room serverin, sensorin tai companionin oletusarvo voi olla eri. Jos komento on vain companionissa, sen kohdalla näkyy companionin oma oletusarvo.
