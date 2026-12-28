---
title: "Regions and scopes"
lead: "Common questions about regions in MeshCore: which one to set, what a scope is, what region denyf does, what you still receive and how to reach another region. Each question has its answer under it, and the page that explains more."
description: "Common questions about MeshCore regions and scopes: which region to set on your companion and repeater, region denyf, messages from outside your region, other countries, IATA codes and making your own region. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0.

## Which region do I set, and on my companion too? {#which-region}

Set the region your area uses, on your companion and on your repeater.
[Recommended settings](/guides/settings/) lists the regions per area, and
[Radio settings and regions](https://meshcore-analyzer.eu/#radio-settings) on meshcore-analyzer.eu
shows them on a map. Your local group knows them too. Does nobody around you use regions? Leave it empty.

A new companion has no region. Set 1 default region on it: it goes on every
channel message you send, on your flood adverts and on your first message to
a contact. On a repeater you add every region it serves, and no others.

Without a region your companion still reads everything. In an area where
repeaters drop messages without a region, nobody hears you.

Read more: [which region to set](/guides/regions/#which).

## What are regions for, and what do scope, home and default mean? {#what-are-regions}

A region is a short code for an area, such as `nl` or `nl-nh`. A message
with a region stops at the edge of that region, because a repeater only
passes it on when it holds that region. That keeps the airtime elsewhere
free.

Region and scope are 2 words for one thing. The region is the area, and the
scope of a message is the region it carries.

A repeater has 2 of them. The default region goes on the flood packets it
sends itself, such as its adverts. The home region marks where the repeater
stands, and in stock firmware 1.19.0 it changes nothing in what the repeater
passes on. A companion only has a default region.

Read more: [what regions are for](/guides/regions/#what).

## What does region denyf * do, and should I set it? {#region-denyf}

The star in `region denyf *` stands for messages without a region. After
that command and `region save`, your repeater no longer passes on flood
messages that carry none. Messages with a region it holds still pass, and so do messages on a
learned route.

Set it when your local group asks for it, and add your regions first.
Without regions, your repeater then passes on no flood at all.

It has a price. Someone with a new companion has no region yet, and your
repeater no longer passes that person on. `set flood.max.unscoped 1` is
milder: a message without a region then passes through 1 repeater and no
further.

Read more: [messages without a region](/guides/regions/#denyf).

## Do I still get messages from outside my region, and why do I see messages from abroad? {#outside-my-region}

Yes. Your region decides how far your own messages travel. It does not
filter what you receive: your companion shows every message that reaches it,
in every channel you have.

A message from abroad reaches you when the repeaters between you pass it on.
They do that when it carries a region they hold, such as `eu`. They also do
it when it carries no region and they pass those on.

Read more: [what you still receive](/guides/regions/#receive).

## Where do I set the region: in the app, on a T-Deck, on the repeater? {#where-to-set-region}

In the app, open the experimental settings and enter the default region.

A T-Deck with the MeshCore companion firmware has no setting for the region
in its own menu. Connect the app once and set the default region there. The
companion stores it, and messages you type on the device carry it.

On a repeater you type commands, over USB or over a remote login:
`region put <name>` adds a region, `region default <name>` sets the default,
and `region save` keeps them. [Recommended settings](/guides/settings/) has the commands for your area,
ready to copy.

Read more: [where you set it](/guides/regions/#where).

## How do I reach someone in another region or another country? {#other-region}

With a contact you already message, nothing changes. Your messages follow
the route they learned, and a repeater does not check the region of those.

A first message to a new contact floods and carries your default region.
Every repeater between you and the other person must hold that region. So
agree on a region that covers you both: the country code inside 1 country,
or `eu` across a border, where the repeaters on the way hold it. The other
person sets the same one, because the confirmation comes back in their
region.

Radio sets the limit before regions do. You reach your town and your
region, and sometimes the next country.

Read more: [reach someone in another region](/guides/regions/#reach).

## Which IATA code is mine, and do I have to set it? {#iata-code}

An IATA code is the 3-letter code of an airport, such as `AMS`. Only an
observer needs one: a repeater that reports what it hears to the maps. It
tells the maps which area the observer is in. Take the airport nearest to
your node.

The code is not a region. It does not change which messages your node passes
on. With only a companion, you never set one.

Read more: [the settings of an observer](/guides/mqtt/#settings).

## Is there a list of all regions? {#list-of-regions}

No, there is no single list. Nobody hands regions out: each local group
picks its own codes.

You find the ones that matter to you in 3 places. [Recommended settings](/guides/settings/) lists the regions per area, for
the areas we know. Your local group knows the
regions around you. And `region` on your own repeater shows the regions it
holds.

Read more: [find the regions around you](/guides/regions/#list).

## Can I make my own region, for my village or for a channel? {#own-region}

Yes. A region is only a name, and a repeater works out the key from the
name. You register nothing: `region put my-village` and `region save` make
it.

A region only works on the repeaters that hold it. Add it to 1 repeater, and
a message with that region stops there. So agree on a new region with your
local group, and put it on every repeater in the area. A repeater holds at
most 32 regions.

A channel has no region of its own on the companion in firmware 1.19.0. What
you send there carries your default region.

Read more: [make your own region](/guides/regions/#own).
