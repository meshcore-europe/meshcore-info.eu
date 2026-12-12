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

## It does not answer {#fails}

- **The password is wrong.** A repeater does not answer a wrong password at
  all, so it looks as if it is out of range.
- **It is out of range.** See
  [no nodes or contacts](/support/no-nodes/#reach) for how to find a
  repeater in range.
- **The route to it broke.** Reset the path to the repeater in the app, so the
  next login floods.

Next: [manage a repeater](/support/manage-repeater/).
