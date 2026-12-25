---
title: "Set up a room server"
lead: "A room server is a message board for your area. People who were out of range log in later and get the posts they missed."
description: "Set up a MeshCore room server: flash it, set its preset, name and passwords, place it where the mesh reaches it, and log in from the app. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0.

A channel message reaches only the people in range at that moment. A room
server keeps the posts. When you log in, it sends you the ones you missed, up
to the last 32. A local group uses one for announcements and meeting notes.

## What to know first {#limits}

- **It keeps posts in memory only.** A restart or a power cut clears them.
  Put it on a steady power supply.
- **It does not repeat by default.** For that, put a [repeater](/repeater-guide/) on a
  separate board.
- **A post holds up to 151 bytes**, a bit less than a text message.

## 1. Flash it {#flash}

Any board on the [devices page](/devices/) that lists room server works.
Open the [flasher](/firmware/flasher/), pick your board and choose
**Room server**.

The MeshCore firmware runs on LoRa boards, not on a Raspberry Pi computer.
Its source has a room server build for the Raspberry Pi Pico W, a small
microcontroller board.

## 2. Set it up over USB {#setup}

Keep the board on the USB cable. Open the [serial console](/firmware/console/)
in Chrome, Edge or Opera, and type these commands:

| What | Command |
| --- | --- |
| Your area's preset | `set radio <freq>,<bw>,<sf>,<cr>` |
| Its name | `set name <name>` |
| Admin password | `password <new password>` |
| Password to join | `set guest.password <password>` |
| Its position, optional | `set lat <lat>` and `set lon <lon>` |
| Restart | `reboot` |

[Recommended settings](/guides/settings/) lists the preset values per area.
Without the right preset, the room server does not hear the mesh.

**Change the admin password.** It starts as `password`, and anyone who logs in
with it becomes an admin. Since 1.19 it has to differ from the password to
join.

**Pick the password to join.** Most builds start with `hello`; `get
guest.password` shows yours. Everyone who knows it can read and post. Share it
with the people you want in the room.

**Let others read without a password**, if you want: `set allow.read.only on`
lets anyone in to read, but not to post. It is off by default, so a wrong password
gets no answer.

## 3. Place it {#place}

Put it where a repeater of the mesh hears it. It sends a flood advert every
47 hours, so others can add it. Type `advert` once after you place it, so
nobody has to wait that long.

## 4. Log in from the app {#login}

1. Find the room server in your contacts. It appears after its advert reached
   you.
2. Open it and log in with the password to join.
3. The posts you missed come in one by one. Write a post like a message in a
   chat.

The admin password gives you its settings too. You then manage it over the
radio, with the same commands as over USB. Some commands work over USB only,
such as `set freq` and `erase`.

`room.post <text>` posts a message as the room server itself, for example an
announcement.

Every command, with what it does and the value it starts with, is in
[CLI commands](/guides/cli/).
