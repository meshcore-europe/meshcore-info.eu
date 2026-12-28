---
title: "What is MeshCore?"
lead: "MeshCore sends text messages by radio, from node to node. It works without the internet or a subscription."
description: "MeshCore sends text messages by LoRa radio, node to node, without the internet or a subscription. Node kinds, routing, encryption and the 868 MHz band."
eyebrow: "MeshCore 1.19.0"
---

MeshCore is free software for small LoRa radios. LoRa is a radio technique
that sends small amounts of data over long distances, on very little power. A radio with MeshCore is
called a *node*. Paired with the app on your phone or laptop, or with its own
screen and keyboard, it sends text to people kilometres away. No tower, router or provider sits in between.

The software is open source, developed at
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) under the MIT
licence.

## What MeshCore is not {#not}

New to radio? These are the things people most often expect from MeshCore,
and that it does not do.

- **It is not the internet or a phone.** MeshCore sends short text messages,
  about the length of a text message on your phone. No voice, photos, video
  or websites, and you cannot reach a normal phone number.
- **It is not an emergency service.** No emergency service promises to
  listen on the mesh. We know the mesh can work. Whether it works in an
  emergency, nobody knows.
- **It is not instant, and not everywhere.** A message hops from radio to
  radio and can take a few seconds, or not arrive at all. Whether it gets
  through depends on the repeaters around you, on height, buildings and your
  antenna. A small radio indoors often reaches nobody; a repeater on a roof
  reaches kilometres.
- **It is not a service someone runs for you.** There is no provider, no
  helpdesk and no coverage promise. The mesh exists where people in the
  community have put up repeaters.
- **Not everything on it is private.** Direct messages are encrypted, but
  Public and the hashtag channels can be read by anyone, and your node's
  name and shared position are visible to everyone in range.
  [Observers](/network/) report what they hear to public maps. The
  [encryption section](#encryption) explains what stays private.
- **It is not unlimited.** Everyone in an area shares one radio channel, and
  the rules for the [868 MHz band](#band) limit how long each radio may send.
  Every message takes airtime from everyone else, so bots, frequent adverts
  and test messages slow the mesh down for all.
- **It is not Meshtastic.** Meshtastic is a different system that runs on
  much the same boards. The two cannot talk to each other. You switch by
  flashing: MeshCore replaces Meshtastic on the board, and flashing
  Meshtastic again brings it back. One board runs one of the 2 at a time.

## The mesh in a minute {#mesh}

One LoRa radio reaches a few kilometres in a town, and much further from a
hill or a roof. To get further, radios pass messages on for each other: that
is a *mesh*. In MeshCore, radios called *repeaters* do the passing on. A
repeater that hears a message sends it again, so it can cross a whole region.

Nobody owns the mesh. Every node and every repeater belongs to someone in the
community. The mesh reaches as far as their repeaters do.

## The kinds of node {#roles}

You choose what kind of node it is when you put MeshCore on it. Your first node
is a companion. Besides the 3 below there is a sensor node, which measures
things: see [what people use it for](#uses).

**Companion.** Your own radio. It pairs with the MeshCore app on your phone or
laptop over Bluetooth or USB; some have their own screen and keyboard. The app
is where you read and type. The companion keeps your contacts and channels,
and the messages that arrived while the app was not connected. A companion does not pass on messages for others.

**Repeater.** A radio placed high that passes on messages for everyone. Most
run on solar power. You only need your own where the mesh does not reach
yet. It has no app of its own. You set it up over USB, or
log in with a password and manage it over the radio. The
[repeater guide](/repeater-guide/) shows how.

**Room server.** A small message board on the mesh. When you log in, you get
the posts you missed while out of range, up to the last 32. It keeps them
in memory only, so a restart or a power cut clears them. A local group uses
one for announcements.

## How a message finds its way {#routing}

Every node has a secret key and a public key. The public key is its identity. A node
announces itself with an *advert*: a signed packet with its name and, if you
choose, its position. Someone appears in your contacts after one of their
adverts reached you, or when you scan their QR code. The app has a button to send your own.

Your first message to a contact goes out as a *flood*. Every repeater that
hears it passes it on once, and adds its own short ID on the way. The reply
carries that list of IDs back. From then on your messages to that contact
follow the recorded route, and only the repeaters on it send. When the route
breaks, the app floods again. Each direction has a route of its own, so
your messages and the replies can pass different repeaters.

The receiver confirms each direct message, and your app then marks it as
arrived. Sometimes only the confirmation gets lost on the way back. The other
person has then read your message while your app still waits.

Messages to a channel have no single address, so they always flood. Nobody
confirms them: you do not see who received one, and a node out of range misses
it for good. Only a [room server](#roles) keeps posts for later.

Repeaters remember what they recently passed on and drop copies that arrive
again by another route. A message can cross up to 64 repeaters, or 32 where the preset uses 2-byte
IDs.

## How far a message gets {#reach}

Observers are nodes that report what they hear to
[meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Their reports show how
far messages get in practice. These numbers are from 25 December 2026.

The observers heard about 590,000 different packets in 24 hours, from 38
countries. In the Public channel alone, people wrote 7,500 to 9,500 messages
a day in the week before.

Most links are short. More than half of the links between 2 nodes are shorter
than 20 km, and 9 in 10 are shorter than 100 km. The longest link from the
Netherlands that works in both directions reaches 149 km, into Germany.

Most packets arrive after a few hops. A hop is one step from one repeater to
the next. Half of all adverts are heard within 4 hops, and 9 in 10 within 8.

So you reach your town and your region, and sometimes the next country. You
do not chat with the other side of Europe, and that is on purpose:
[regions](/guides/settings/) keep messages local, which leaves airtime for
the people nearby.

## Encryption and privacy {#encryption}

Your direct messages are encrypted end to end: only you and the other person
can read them. A repeater sees who a packet is for only as a 1-byte hint.

Channels are encrypted with a shared key, so who can read them depends on who
has that key:

- **Public** is set up on every companion. Its key is published, so anyone
  can read it.
- **Hashtag channels**, such as `#utrecht`, take their key from their name.
  Anyone who knows the name can join, so treat them as public too.
- **Private channels** use a random key that you share yourself, for example
  as a QR code.

The sender's name in a channel message is plain text. Nothing checks it, so
anyone with the key can write under any name. A direct message is signed with
the sender's key, so there you know who wrote it.

Adverts are signed but not encrypted. Your node's name, and its position if
you share it, are visible to everyone in range. Pick a name that says no more
than you want.

## The 868 MHz band in Europe {#band}

In Europe, MeshCore uses a small part of the 868 MHz band that anyone may use
without a licence. A *preset* is a ready set of radio values. The European one, EU/UK (Narrow), uses
869.618 MHz with a 62.5 kHz channel. That is inside the 869.40-869.65 MHz
sub-band, which allows up to 500 mW e.r.p. A device may send there at most 10%
of the time. The
[legal section of the repeater guide](/repeater-guide/#legal) has the details
and the limits per country.

Everyone in an area uses the same preset, or their radios cannot hear each
other. Some countries and regions use a variant: your
[local group](/community/) knows which one.

## What people use it for {#uses}

- Staying in touch on hikes, at sea and at festivals where the mobile network
  is overloaded or absent. This also works
  [without a repeater](/guides/without-a-repeater/).
- A backup channel for family or neighbours when power or mobile networks
  fail. On 28 April 2025 Spain and Portugal lost power, in some places for
  up to 20 hours. [When the power is out for days](/guides/power-cut/)
  shows what to set up before that happens.
- A backup for local authorities when their usual networks fail. In
  Amsterdam, [Waag and the city](https://waag.org/en/project/nodenet/)
  tested this from December 2025 to May 2026, with 30 MeshCore nodes that
  residents kept at home.
  In Drenthe, the [safety region and 2 companies](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) put a
  repeater on the TV tower at Hoogersmilde to test it.
- Local chat on radios that people own themselves.
- Keeping a search and rescue team in touch where there is no mobile network.
  MeshCore SAR, a community app on [Projects](/projects/), adds maps and
  shared locations.
- Checking a remote site from home. Repeaters and sensor nodes report their
  battery voltage and other readings when you ask.
- Watching a sensor. A sensor node runs MeshCore's firmware for measuring
  things. It keeps a history of its battery voltage. Log in as admin and it
  alerts you when the battery runs low. You add alerts for other readings
  with your own code.
- Switching something far away, such as a pump. You add that to the sensor
  firmware with your own code.
- Experimenting with radio, antennas, solar power and open-source software.

Some authorities are building or testing a backup on MeshCore. We checked
these examples in November 2026.

- Cyclone Gabrielle cut all communications in Tairāwhiti, New Zealand. In
  September 2025 the region's emergency management named MeshCore
  [one of at least 6 backup ways to communicate](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  It was also building solar repeaters as the backbone.
- The German district of Bad Kissingen
  [is building a text network on MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  for authorities, emergency services and critical sites. Fire stations
  connect first.
- The council of Hilversum, in the Netherlands,
  [voted 34 to 1 for a trial](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  with a repeater on the town hall tower. The municipality
  [will evaluate it in autumn 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 Dutch safety regions, which organise the response to a crisis, are
  experimenting with MeshCore:
  [South Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  and [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthe calls it too early to say how or when it could use it.
- In Dalfsen, also in the Netherlands, volunteers
  [run a pilot alongside the municipalities](https://noodnetoverijssel.nl/).
  They use voice radio first and MeshCore as a second layer for text.

Whether the mesh near you works in an emergency, nobody knows.
