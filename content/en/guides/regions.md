---
title: "Regions and scopes"
lead: "A region keeps a message in the area it is meant for. Set the region your area uses, on your companion and on your repeater, or your messages may not get through."
description: "What a MeshCore region is, which one to set on your companion and repeater, where you set it, what region denyf * does, and how to reach someone in another region. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0. Menu names in the app can differ
a little between versions.

A region is a short code for an area, such as `nl` for the Netherlands or
`nl-nh` for North Holland. A message can carry one. A repeater, a node that
passes messages on, then only passes it on when it holds that region. So the
message stays in its area, and the airtime everywhere else stays free.

## What regions are for {#what}

Without regions, a channel message travels as far as repeaters pass it on.
Every repeater on the way spends airtime on it, also far from the people it
is meant for. A message with a region stops at the edge of that region.

**Region and scope are 2 words for one thing.** The region is the area and
its code. The scope of a message is the region it carries. The app uses both
words.

**A repeater has a default region and a home region.**

- The default region goes on the flood packets the repeater sends itself,
  such as its adverts. Set it with `region default <name>`.
- The home region marks the region the repeater stands in. The region list
  shows it with a `^`. In stock firmware 1.19.0 it does not change what the
  repeater passes on. Set it with `region home <name>`.

A companion, the node you message from, only has a default region.

### The layers of a region {#layers}

`region put nl-nh nl` puts `nl-nh` inside `nl`. Stock firmware checks each
region on its own, so there the layers only order the list. A repeater that
holds `nl` does not pass on `nl-nh` for that reason alone.

The Dutch MeshCore firmware uses the layers. Its region gate, off until the
owner turns it on, watches how much of the time the repeater transmits. When
that gets too high, the repeater stops passing on the widest layer first:
messages without a region, then the country, then the next layer in. It
never drops the innermost layer or its home region. So on that firmware,
nest your regions and set the home region. This follows the `dmc-dev` branch
of 27 December 2026.

## Which region to set {#which}

Set the region your area uses, on your companion and on your repeater.
[Recommended settings](/guides/settings/) lists the regions per area. Is your
area not there? Ask your [local group](/community/). Does nobody around you
use regions? Leave it empty.

A new companion has no region. Set 1 default region on it. It goes on every
channel message you send, on your flood adverts and on your first message to
a contact.

On a repeater you add every region it serves, and no others. Your local
group knows which ones those are. Add them nested: the country first, then
the province inside it, as in `region put nl-nh nl`.

Without a region your companion still reads everything. In an area where
repeaters drop messages without a region, nobody hears you. See
[your message does not get out](/support/messages/#reach).

## Where you set it {#where}

**In the app.** Open the experimental settings and enter the default region.

**On a companion with its own screen**, such as a T-Deck with the MeshCore
companion firmware. Its own menu has no setting for the region. Connect the
app once and set the default region there. The companion stores it, and
messages you type on the device carry it. Other firmware for these devices
has its own menus: see its maker's pages.

**On a repeater.** Type the commands over USB in the
[serial console](/firmware/console/), or over a remote login from your
companion:

```text
region put nl
region put nl-nh nl
region default nl-nh
region save
```

`region put nl-nh nl` adds `nl-nh` inside `nl`. Type `region` to see what
your repeater holds. [Recommended settings](/guides/settings/) has the
commands for your area, ready to copy.

## Messages without a region: region denyf {#denyf}

In `region denyf *`, the `*` stands for messages without a region. After
these 2 commands, your repeater no longer passes on flood messages that
carry none:

```text
region denyf *
region save
```

Messages with a region your repeater holds still pass. So do messages that
follow a learned route: a repeater only checks the region of a flood.

Set it when your local group asks for it, and add your regions first. With
`region denyf *` and no regions, your repeater passes on no flood at all.

Know what it costs. Someone with a new companion has no region yet. Your
repeater then no longer passes that person on: they read the others, and
nobody hears them.

There is a milder setting. `set flood.max.unscoped 1` lets a message without
a region pass through 1 repeater and no further.
[Keep traffic down](/guides/settings/#traffic) advises it for every area.

## What you still receive {#receive}

Your region decides how far your own messages travel. It does not filter
what you receive: your companion shows every message that reaches it, in
every channel you have.

A message from abroad reaches you when the repeaters between you pass it on.
They do that when it carries a region they hold, such as `eu`. They also do
it when it carries no region and they pass those on. Near a border, a
repeater can hold the neighbouring country's region on purpose.

## Reach someone in another region {#reach}

**A contact you already message.** Nothing changes. Your messages follow the
route they learned, and a repeater does not check the region of those.

**A new contact, or a route that broke.** Your message floods and carries
your default region. Every repeater between you and the other person must
hold that region. So agree on a region that covers you both: the country
code inside one country, or `eu` across a border, where the repeaters on the
way hold it. The other person sets the same one, because the confirmation
comes back in the region of their companion.

**A channel.** A channel message carries the default region of the companion
that sends it. Everyone in the channel sets a region that covers the whole
group.

Radio sets the limit before regions do. See
[how far a message gets](/about/#reach).

## Find the regions around you {#list}

There is no single list. Nobody hands regions out: each local group picks
its own codes. These 3 places show the ones that matter to you:

- [Recommended settings](/guides/settings/) lists the regions per area, for
  the areas we know.
- Your [local group](/community/) knows the regions around you.
- `region` on your own repeater shows the regions it holds.

## Make your own region {#own}

A region is only a name. A repeater works out the key from the name, as with
a hashtag channel, so you register nothing:

```text
region put my-village
region save
```

A region only works on the repeaters that hold it. Add it to 1 repeater, and
a message with that region stops at that repeater. So agree on new regions
with your [local group](/community/), and put them on every repeater in the
area.

A repeater holds at most 32 regions, and a name has at most 30 characters.

A channel has no region of its own on the companion in firmware 1.19.0. What
you send there carries your default region.
