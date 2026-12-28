---
title: "Reach a repeater"
lead: "You reach a repeater over the mesh, from your companion: log in with its password and read its status. Bluetooth does not connect to a repeater."
description: "Connect to a MeshCore repeater: log in over the mesh from the app as a guest or admin, check that it answers, and trace the route to it. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0. Menu names can differ a little
between app versions.

A repeater has no Bluetooth. You reach it over the mesh or over a cable:

- **Over the mesh**, from the app on your companion. This works from anywhere
  the mesh reaches.
- **Over USB**, with a cable, in the [serial console](/firmware/console/).

## Log in over the mesh {#login}

1. Find the repeater in your contacts. It appears after its advert reached
   you; repeaters send one every 47 hours.
2. Open it and log in.
   - As a **guest**, with the guest password, or with none when it has none.
     You read its status and its neighbours.
   - With the **read-only password**, when its owner set one. You also read
     its sensors. Repeaters have had this password since 1.19.
   - As an **admin**, with the admin password. You also change its settings.
     See [manage a repeater](/support/manage-repeater/).
3. Once you are in, ask for its status: its battery, how long it has been up,
   and how many packets it sent and heard.

Each request is traffic on the mesh. Log in when you need to, not on a timer.

## Check that it answers {#ping}

An answer to your login is the check: the repeater heard you, and you heard it
back. No answer means one of the two did not get through. Try again from a
higher spot, or check the route below.

**Trace the route.** The app can send a trace along the route to a contact.
Every repeater on the way adds how well it heard the one before. You then see
which hop is weak.

**Read the numbers.** The value per hop is the SNR in dB: how far the signal
was above or below the noise. LoRa still reads a signal below the noise. The
firmware counts on -10 dB as the lowest SNR on SF8 and -7.5 dB on SF7, and
rates a hop 10 dB above that limit as sure. So a hop at 0 dB or higher on
SF8 is good. A hop near the limit drops messages.

## Who runs it? {#owner}

A repeater belongs to the person who put it up. There are 3 ways to find
them:

- **On the MeshCore Analyzer.** Search the repeater by name on
  [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Its page shows when
  it was last heard. An owner who claimed the repeater there shows on the
  page; otherwise the page says it is not claimed.
- **On the repeater.** An owner can store contact text on the repeater, and
  other nodes can request that text over the mesh.
- **Through the local group.** Ask the [local group](/community/) for the
  area, and name the repeater.

Run a repeater yourself? `set owner.info <text>` stores how to reach you, up
to 119 characters. Claim your repeater on the Analyzer too.

## It does not answer {#fails}

- **The password is wrong.** A repeater does not answer a wrong password at
  all, so it looks as if it is out of range.
- **It is out of range.** See
  [no nodes or contacts](/support/no-nodes/#reach) for how to find a
  repeater in range.
- **The route to it broke.** Reset the path to the repeater in the app, so the
  next login floods.

Next: [manage a repeater](/support/manage-repeater/).
