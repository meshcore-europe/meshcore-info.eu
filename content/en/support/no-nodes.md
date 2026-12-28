---
title: "No nodes or contacts show up"
lead: "Your companion is on, the app is connected, and the contact list stays empty. Check these 4 things, the most likely first."
description: "MeshCore shows no nodes or contacts? Check the radio preset, send a flood advert, find a repeater in range and check the clock. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0.

**Look at the RX log first.** The RX log in the app lists every packet your
node receives while the app is connected. Does it stay empty? Then your node
hears nothing: start at step 1. Do packets come in while your list stays
empty? Then the radio works: go to step 2.

## 1. Check your preset {#preset}

Two nodes only hear each other when they use the same frequency, bandwidth,
spreading factor and coding rate. Together these are the radio preset. If the
frequency, the bandwidth or the spreading factor differs, your node hears
nothing at all, however close the others are.

Look up the preset your area uses in the [settings for your area](/guides/settings/)
and set the same in the app. The preset name alone is not enough: check the
4 values.

## 2. Send an advert {#advert}

An advert is how a node tells the mesh its name and key. A companion, the node
you message from, only sends one when you press the advert button in the app.
Choose the flood advert: repeaters pass it on, so nodes further away learn about
you, and their replies come back to you.

Repeaters send a flood advert on their own, but only every 47 hours by default,
and some owners switch it off. Your list can stay empty for 2 days after you join. To see a repeater sooner,
ask its owner, or your [local group](/community/), to send an advert.

## 3. Find a repeater in range {#reach}

Your companion does not pass messages on. Without a repeater in range, you only
hear the radios close to you. Indoors, walls cut the range.

- Take the node outside or to a high window, and send a flood advert again.
- Check the [maps](/map/) for repeaters near you, or ask your
  [local group](/community/) where the nearest repeater is.
- Check the antenna is screwed on. A radio that sends without its antenna can
  break.

## 4. Let the app add new contacts {#auto-add}

The app has a setting to add new contacts on its own. With it off, nodes you
hear do not end up in your list. It also only adds nodes within its hop limit.
Check both in the app's settings.

## Also check {#also}

**A contact shows "last seen" days ago although they are active.** One of the 2
nodes has the wrong time. A companion takes the time from your phone. A
repeater or room server gets its time from its owner: `clock sync` over a
remote login, or `time` over USB. The clock only moves forward: the firmware
refuses a time earlier than its own. Is the clock ahead on a board without a
clock chip? Take the power off, the battery too, and set the time again.

**Still nothing?** Ask your [local group](/community/), or see the other
[problems](/support/).
