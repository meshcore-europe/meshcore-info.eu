---
title: "Message as a group without a repeater"
lead: "On a hike, a boat or a festival field, no repeater may reach you. Your nodes still hear each other in direct range, and a repeater you bring takes you further."
description: "Use MeshCore as a group where no repeater reaches you: message in direct range, bring your own repeater, or use Repeat Mode on 869.495 MHz. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0.

## In direct range {#direct}

Companions, the nodes you message from, hear each other without a repeater
when they are in direct range. You need nothing extra.

- Put everybody on the same preset.
- For direct messages, both of you need the other as a contact. Send an
  advert; in range, a zero-hop advert is enough.
- For the whole group, use a private channel with a shared key, or a hashtag
  channel.

Walls, hills and people's bodies cut the range.

## Bring a repeater {#repeater}

A repeater is a node that passes messages on. One you bring yourself is the
best way to reach further. Flash a board as a repeater in the
[flasher](/firmware/flasher/), then give it your preset, a name and a new
admin password. The [repeater guide](/repeater-guide/#config) has the steps.

Put it as high as you can: on a tent pole, a mast or a hill. A power bank or
a battery powers it.

Your own nodes keep their normal settings. You are on the mesh again as soon
as one of its repeaters is near.

- **Region.** A fresh repeater passes messages without a region. Does
  someone's app send with one, as a default region or on the channel? Add
  that region to the repeater, or clear it in the app.
- **Airtime.** Type `set dutycycle 10`. A repeater starts at 50%, and
  Europe's limit in this band is 10%.

A repeater that moves breaks the routes your nodes learned. Reset the path to
a contact in the app, or use a channel.

A [room server](/guides/room-server/) keeps the last 32 posts for people who
were out of range. It does not repeat by default.

## Repeat Mode {#repeat-mode}

With Repeat Mode on, a companion passes messages on too. It has existed since
firmware 1.13 and works on 3 frequencies only: 433.000, 869.495 and
918.000 MHz. In Europe only 869.495 MHz fits. 433.000 lies just below the
licence-free band, and 918 has a very tight limit in much of Europe.

Use it as a last resort, because of its limits:

- **You leave the mesh.** No European preset uses 869.495 MHz. Everyone in
  the group switches to the same 4 radio values, and back afterwards.
- **Use 62.5 or 125 kHz bandwidth.** 250 kHz goes over the edge of the band,
  which runs from 869.4 to 869.65 MHz.
- **At least one node has Repeat Mode on.**
- **Keep the group small.** The firmware does not limit how far a message is
  passed on.
- **Send little.** The legal limit is 10% of the time, and a companion does
  not stop you before 50%.

## Test at home {#test}

Set everything up before you leave. Walk apart and see where the messages
stop. Charge every node and pack a spare battery.

## Emergencies {#emergencies}

Do not count on MeshCore to call for help: nobody may be in range, and nobody
has to be listening. In the mountains, carry a personal locator beacon (PLB).
At sea, carry a PLB and a VHF radio.
