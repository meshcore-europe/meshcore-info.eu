---
title: "Manage a repeater"
lead: "Log in as admin from the app and change your repeater's settings over the radio, without climbing up to it. A few commands need the USB cable."
description: "Configure a MeshCore repeater remotely: log in as admin from the app, change its settings over the mesh, set its clock, and what needs USB. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0. Menu names can differ a little
between app versions.

You set up a new repeater over USB first: its preset, name and passwords. The
[repeater guide](/repeater-guide/#config) shows how. Once it is on the mesh, you
manage it from anywhere the mesh reaches.

## Log in as admin {#login}

1. Find the repeater in your contacts and open it.
2. Log in with the admin password. See
   [reach a repeater](/support/reach-repeater/) when it does not answer.
3. Open its settings, or its command line to type commands.

On Android and iOS, the app makes you wait between requests unless you unlock
remote management with an in-app purchase. The Windows and macOS apps have it
unlocked. See [MeshCore apps](/apps/#cost).

## What you can change {#settings}

Over the radio you use the same commands as over USB. These are the ones you
need most:

| What | Command |
| --- | --- |
| Its name | `set name <name>` |
| Its position | `set lat <degrees>` and `set lon <degrees>` |
| Its clock, from your phone's time | `clock sync` |
| Hours between flood adverts | `set flood.advert.interval <hours>` |
| Announce it now | `advert` |
| Restart | `reboot` |

**Use your area's values.** Your area may have changed some of the defaults,
such as the hours between adverts. [Recommended settings](/guides/settings/)
lists them per area, with the commands to copy. Its
[keep traffic down](/guides/settings/#traffic) part holds for every area.

**Set the clock now and then.** Without a clock module, a repeater loses the
time at every power cut. `clock sync` sets it from your phone.

**Watch it.** The status after a login shows the battery, the uptime and
the packets sent and heard. With the read-only password, since 1.19, someone
reads the sensors too and changes nothing. Do not ask on a short timer:
every request is traffic on the mesh.

**Update it over the air.** `start ota` starts a firmware update on boards
that support it. The [repeater guide](/repeater-guide/#update) has the steps.

## What needs USB {#usb}

Some commands work over USB only, such as `set freq` and the factory reset
`erase`. A change of preset over the radio can also cut you off: the repeater
then no longer hears your companion. Change the preset over USB.

Every command, with what it does and the value it starts with, is in
[CLI commands](/guides/cli/).
