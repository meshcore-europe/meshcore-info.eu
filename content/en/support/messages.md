---
title: "Messages do not arrive"
lead: "You send a message and the other side never gets it. Find out whether it is a direct message or a channel, then check the causes for that kind."
description: "MeshCore messages not arriving? Check contacts on both sides, regions on the repeaters, the channel name and key, and the reach of your node. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0. First check that your node sees
other nodes at all; if it does not, start with
[no nodes or contacts](/support/no-nodes/).

## A direct message does not arrive {#direct}

**You both need the other as a contact.** A node drops a message from someone
it does not know, without telling the sender. Send a flood advert, and ask the
other person to send one too. Then both of you appear in the other's list.

**Old contacts work, new ones never do.** A first message floods. When it
carries a region, a repeater only passes it on when it holds that region. One
without a region passes, unless the repeater blocks those. Later messages follow
a learned route, which no region check stops. Ask your
[local group](/community/) which regions the repeaters around you hold, and
check [the settings for your area](/guides/settings/#traffic).

**It arrives, and the confirmation does not.** The other person read your
message, and your app still waits. The way back can be weaker than the way
there. On a first message, the receiver's app floods the confirmation in its
own region. When your regions differ and no repeater holds both, the
confirmation never reaches you. Agree on one region with your contact, or ask
your [local group](/community/) which one to use.

**It worked before and stopped.** A message to a known contact follows the
route it learned. When a repeater on that route goes away, the message gets
lost on the way. Reset the path to that contact in the app, so the next message
floods and finds a new route.

## A channel message does not arrive {#channel}

**Check that you both use the same channel.** A channel is a name and a key. For a hashtag
channel such as `#nl`, the key follows from the name, so the same name gives the
same channel. Check the spelling, with the `#`. For a private channel, both of
you need the same key. [Find channels](/guides/channels/) shows the channels
heard in your country, with their keys.

**Check the region of the channel.** A channel message
always floods. When it carries a region, a repeater that does not hold that
region does not pass it on, as with a first direct message above. Without a
region it passes, unless the repeater blocks those.

## Your message does not get out {#reach}

You read what others write, and nobody answers you. So your preset is right:
with the wrong one you would hear nothing at all. The RX log in the app shows
the same: it fills with the packets your node receives.

**See whether a repeater heard you.** The app can count how often your node
heard a repeater pass your message on. When it did, a repeater near you has
your message, which says nothing about the receiver. A direct message gets a
confirmation from the receiver; a channel message never does.

**A repeater reaches you, and you do not reach it.** A repeater up high with a
good antenna reaches a small node, while that node's signal is too weak to be
heard over the noise there. A repeater in your contact list is not always in
range: repeaters pass adverts on, up to 8 hops by default. The [maps](/map/)
show where repeaters are. Take the node outside or to a high window, and check
the antenna is screwed on. Builders report antennas sold for 868 MHz that are
made for 915 MHz; see the [antenna guide](/guides/antenna/).
[Trace the route](/support/reach-repeater/#ping) to see which hop is weak.

**Check that your messages carry a region.** A new companion has no region set. Many
areas set their repeaters to drop a message without one, at once or after a
number of hops. Your node does not filter what it receives by region, so you
keep reading the others. Ask your [local group](/community/) which region to
set.

**Check the path hash size.** Repeaters on firmware 1.13 or older drop
messages with a path hash of 2 or 3 bytes. Set it back to 1 byte in the app's
experimental settings and send again.

**The app shows 10 dBm on a Heltec V4.** That is right, so do not raise it: the
amplifier on the board turns it into about 22 dBm.

**Still stuck?** Ask your [local group](/community/), or see the other
[problems](/support/).
