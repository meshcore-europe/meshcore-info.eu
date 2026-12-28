---
title: "Recommended settings"
layout: settings
lead: "The radio preset your area uses, and the settings your neighbours changed. Pick your country, set the preset and copy the commands."
description: "The MeshCore radio preset per area in Europe, its regions, and the repeater and companion settings local groups changed, with the commands."
---

Each area below uses its own radio preset, or changes a few of MeshCore's
defaults. Everything not listed stays at the default, so you only change what
your area changed. A repeater passes messages on for everyone. A companion is
the node you message from: paired with your phone or laptop over Bluetooth or
USB, or with its own screen.

The [repeater guide](/repeater-guide/#config) shows how to reach your
repeater's command line, and the [serial console](/firmware/console/) on this
site is where you type commands yourself. Under each area you can also send its
settings over USB, and see the [legal limits](/repeater-guide/#legal)
on 868 MHz.

**Do you only have a companion?** Then you need 2 things from this page: the
preset of your area, and its region if it uses one. The rest is for people who
run a repeater.

## Keep traffic down {#traffic}

These settings apply to every area. Each repeater passes on every flood
message it hears. One message from you costs one transmission, plus one for
each repeater that hears it. Under the 10% duty cycle a repeater may
transmit for 360 seconds an hour. A short channel message takes about 0.5
seconds on the EU/UK (Narrow) preset and 0.23 seconds on an SF7 preset such
as Netherlands. A repeater can then pass on about 650 or 1,500 of them an
hour, and everyone around it shares that number. A message that travels
further than it needs to uses some of it up.

**Send to the smallest region that reaches the people you write to.**
Regions nest: a country, a province, a local group, each with its own code,
such as `nl`, `nl-ov` and `nl-ov-zwo`. A message for `nl-ov-zwo` stays with
the repeaters in that group. A repeater only passes on the regions it holds
itself: holding `nl` does not make it pass on `nl-ov`. Put each repeater in
every region it serves, and only those; your [local group](/community/) knows
which ones those are. [Regions and scopes](/guides/regions/) explains what a
region does, where you set it and what `region denyf` costs.

**Near a border, agree on regions with your neighbours.** A repeater close
to another country can hold that country's region too, such as `fr` on the
German side of the Rhine. It then passes messages for that region across the
border. Agree on it with the group on the other side first.

**Limit what your repeater passes on.** These settings keep traffic that has
no need to travel far close to home:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: adverts, which announce a node to the mesh, travel
  at most 3 hops.
- `flood.max.unscoped 1`: a message without a region passes through one
  repeater at most.

**See what adverts cost.** In the Montreal mesh, more than 1 in 6 packets
was an advert: 188,927 of 1,051,112 in 30 days, counted on 20 September 2026.
Its operators now advise
[fewer adverts and a lower hop limit](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Those values are for Montreal. If your area changed these settings, its own
values are in the list below.

## Faster preset or less traffic? {#faster}

On a busy mesh, packets collide and messages get lost. Some groups then move
to a faster preset. A lower spreading factor (SF) sends each packet in less
time, but does not reach quite as far.

The Dutch community measured this on 6 to 8 March 2026, with 138 node pairs
from 24 operators. Their
[SF test report](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) found:

- On the same pairs, 33.5% of traces reached the other end on SF8, 59.6% on
  SF7 and 51.5% on SF6.
- By the report's estimate, SF7 hears 3 dB less than SF8.
- Congestion was the main cause of failed traces. The spreading factor came
  second.

In that mesh, the shorter packets made up for the 3 dB. The Netherlands now
uses SF7, and [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) gives
its settings step by step.

Portugal chose SF7 for 868 MHz in October 2025. Its
[study](https://www.meshcore.pt/en/docs/articles/estudo868) calculates the
time each packet takes. The
[follow-up](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
shows why a narrow channel at 869.618 MHz stays clear of LoRaWAN, a network
that many sensors use.

Groups in Hamburg and Kiel tested SF7 on 14 November 2026, and the MeshCore
Analyzer measured it. Observers that switched to SF7 spent less time receiving.
The share of connections that held stayed within the spread of ordinary days.
The [results](https://meshcore-analyzer.eu/#sf7-hamburg-results) are in German.
The repeater operators of HanseMesh then voted 16 to 2 for SF7. Hamburg and its
surroundings
[have used it since 6 December 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Try less traffic first.** The settings under
[keep traffic down](#traffic) cost no range. Move to a new preset with
every node in the area at once: a node hears only nodes on its own preset.
Agree on it in your [local group](/community/).

## Path hash size {#path-hash}

A path names each repeater a message passed by the first bytes of its key,
the prefix. The path hash size is a setting of the sender: it says how many
bytes of each prefix go into the path. With 1 byte, the default, 256
prefixes exist and repeaters share them. A path then does not show which of
2 repeaters passed a message on. With 2 bytes, 65,536 prefixes exist.

The sizes work together. A repeater on firmware 1.14 or later passes on
every size, whatever it is set to itself. Firmware 1.13 and older drops a
message with 2 or 3 bytes. A longer hash also shortens the longest path: 64
repeaters with 1 byte, 32 with 2 and 21 with 3.

Use the size your area uses, so every path in your area reads the same way.
The areas below name it where they changed it. On a repeater the command is
`set path.hash.mode 1` for 2 bytes. On a companion you set it in the app's
experimental settings, and some presets in the app set 2 bytes for you.
