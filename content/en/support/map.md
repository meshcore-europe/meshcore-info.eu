---
title: "Your node is not on the map"
lead: "Your node works, but a map does not show it. Each map learns about nodes in its own way, so first find out which map you are looking at."
description: "MeshCore node not on the map? The MeshCore map needs you to add your node, the MeshCore Analyzer needs an observer to hear its advert, and both need a location. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0. The [maps page](/map/) lists the
maps for Europe and for each country.

## The MeshCore map {#meshcore-map}

The [MeshCore map](https://map.meshcore.io) only shows nodes their owner added.
Nothing shows up on its own.

- **Your companion:** in the app, open the menu at the top right, then
  `Internet Map`, and choose `Add me to the Map`.
- **Your repeater or room server:** in the contact list, open the menu next to
  it, then `Share`, and choose `Upload to Internet Map`.

Use the same companion to remove them again.

## The MeshCore Analyzer and other live maps {#live}

A live map shows a node once an observer has heard its advert. An observer is
a repeater that reports what it hears over MQTT.

- **Send an advert.** A repeater sends a flood advert only every 47 hours by
  default. After you put one up, send `advert` once, from a remote login or
  over USB, so the map learns about it now.
- **An observer must hear it.** With no observer near you, your adverts never
  reach the map. [The network](/network/) shows where observers are, and
  [MQTT on your observer](/guides/mqtt/) shows how to make your own repeater
  one.

**Is the repeater yours?** Open its page on the
[MeshCore Analyzer](https://meshcore-analyzer.eu/) and claim it. The page
takes you through the steps, and you need an account there. People who look
for the person behind a repeater then find one.

## Every map needs a location {#location}

A node without a location has no place on any map. On a companion, set it in
the app. A companion with GPS takes its own position once you switch the
receiver on: `gps on` in Command Line, in the settings of the app. Its advert
carries the position only when sharing it is on in the app's settings.

On a repeater or room server, set it with:

```
set lat 52.0907
set lon 5.1214
```

Use the latitude and longitude of the repeater's spot, not of your house.

**Still stuck?** Ask your [local group](/community/), or see the other
[problems](/support/).
