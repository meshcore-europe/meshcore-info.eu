---
title: "Messages and channels"
lead: "Common questions about sending messages and using channels. Each question has its answer under it, and the page that explains more."
description: "Answers to common MeshCore questions about messages and channels: who hears you, delivery, routes and hops, channels, room servers, bots and spam. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0. Menu names can differ a little
between app versions.

## Does anyone hear me, and why do I hear nothing? {#hear-me}

Open the RX log in the app first. It lists every packet your node receives
while the app is connected. The log stays empty: your node does not hear the
mesh. The log fills and nobody answers you: the mesh probably does not hear
you. Those are 2 different problems.

When you hear nothing, check the preset first: the frequency, bandwidth,
spreading factor and coding rate. If one of the first 3 differs from the
nodes around you, you hear nothing, however close they are. Then send a flood
advert and give it time. A repeater sends its own advert only every 47 hours
by default, so an empty list on the first day is normal. Indoors, go outside
or to a high window.

When nobody hears you, your preset is right: with the wrong one you would not
read the others. Check your region first. A new companion has none, and where
repeaters drop a message without a region, yours stops there. Set the region
of your area. If that does not help, a repeater reaches you and you do not
reach it. Go higher or outside, and check the antenna is screwed on and made
for 868 MHz: some are sold as 868 MHz and made for 915 MHz. One more setting
can stop you: with a path hash of 2 or 3 bytes, repeaters on firmware 1.13 or
older drop your message. Set it to 1 byte in the experimental settings of the
app to rule that out.

To test it, send a message in the channel `#test`. If your app does not have
it yet, tap the 3 dots at the top right, choose *Add Channel* and then *Join a
Hashtag Channel*, and type `#test`. Then look your message up under
[Channels](https://meshcore-analyzer.eu/#channels) on meshcore-analyzer.eu. It shows how many observers heard it and
which repeaters passed it on. An observer is a node that forwards what it
hears over MQTT. A message that is not there after 2 minutes reached no
observer.

Read more: [your message does not get out](/support/messages/#reach) and
[no nodes or contacts show up](/support/no-nodes/).

## My private message does not arrive: what does the mark in the app mean? {#delivery-mark}

The app marks a private message when the receiver confirms that it arrived.
Without that mark the message did not arrive, or the confirmation got lost on
the way back. A channel message never gets a confirmation. There the app can
only count how often your node heard a repeater pass your message on.

When a private message does not arrive, check 3 things. Both of you need the
other as a contact, because a node drops a message from someone it does not
know. So both send a flood advert. When old contacts work and a new one does
not, look at the region: a first message floods, and a repeater only passes it
on when it holds the region the message carries. When it worked before and
stopped, a repeater on the route went away. Reset the path to that contact.
Can the other person read your message while the mark stays away? Then only
the confirmation gets lost. On a first message it comes back in the region of
the other person, so set the same region on both sides.

Read more: [a direct message does not arrive](/support/messages/#direct).

## A channel message does not arrive: what now? {#channel-fails}

Check that you both use the same channel. A channel is a name and a key. For
a hashtag channel such as `#nl` the key follows from the name, so check the
spelling, with the `#`. For a private channel both of you need the same key.

Then look at the region. A channel message always floods. When it carries a
region, a repeater that does not hold that region does not pass it on.
Without a region it passes, unless the repeater blocks those. Your local
group knows which regions the repeaters around you hold.

Read more: [a channel message does not arrive](/support/messages/#channel).

## How do I see the path of a message, and how do I reset it? {#message-path}

A private message learns its route by itself. Your first message to a contact
floods: every repeater that hears it passes it on. The confirmation brings
the route back, and your next messages follow it. Your node stores that route
with the contact, 1 route per contact, and the app reads it from there.

You reset the route in the app, at the contact. The next message floods again
and finds a new route. You do not need to do that after every failure. When
the route breaks, the app sends the message again, and by default it floods
the last try.

For a channel message, look under [Channels](https://meshcore-analyzer.eu/#channels) on
meshcore-analyzer.eu. Open the
message to see which repeaters passed it on and which observers heard it.

Read more: [how a private message finds the way](/support/private-message/#route).

## How many hops does a message travel, and what is a sensible maximum? {#hops}

A hop is 1 step from one repeater to the next. A message can cross up to 64
repeaters, or 32 where the preset uses 2-byte path hashes. On a companion you
set nothing for this: the repeaters decide how far they pass a message on.

A repeater has 3 settings for it. `flood.max` covers everything that floods
and is 64 by default. `flood.max.advert` covers adverts and is 8 by default.
`flood.max.unscoped` covers messages without a region and is 64 by default
too. For every area meshcore-info.eu advises `set flood.max.advert 3` and `set flood.max.unscoped 1`. Adverts
then stay within 3 hops, and a message without a region passes through 1
repeater. A message with a region is not limited by these 2: it stops at the
edge of its region.

Read more: [keep traffic down](/guides/settings/#traffic).

## Which channels exist, and which do I follow? {#which-channels}

Public is already in the app, and everyone with MeshCore has it. Next to it
are the hashtag channels, such as `#nl` or `#utrecht`. Nobody creates those.
You type the name with the `#` in the app, and everyone who types the same
name is in the same channel.

[Find channels](/guides/channels/) on meshcore-info.eu lists the channels heard in
your country. [Channels](https://meshcore-analyzer.eu/#channels) on meshcore-analyzer.eu shows where
people are writing now. Start with Public
and the channel of your country or area, and ask your local group which ones
they use. Do your tests in `#test`. Every message costs airtime for everyone
around you, so Public stays free for conversations.

Read more: [find channels](/guides/channels/).

## How do I make a channel or a private channel, and how do I join one? {#make-channel}

A channel is a name and a key. For a hashtag channel the key follows from the
name, so you make it and join it the same way. Tap the 3 dots at the top right
of the app, choose *Add Channel* and then *Join a Hashtag Channel*, and type
the name. Everyone who knows or guesses the name reads along.

A private channel gets a random key. Open the channels in the app, add one
and choose a private channel. The app makes the key and shows a QR code with
the name and the key. Show that code to the people you want in, or send the
key as a private message over the mesh. Never post it in a channel or a group
chat. Whoever has the key can read, write and pass the key on, and you cannot
take it back.

To join a channel someone shared, scan the QR code, or type the name and the
key. You get the messages from that moment on, not the earlier ones.

Read more: [make a private channel](/support/private-channel/).

## Can I see how many people are in a channel? {#channel-members}

No, because a channel has no member list. A channel is only a key, and nobody
signs up anywhere. Someone who reads along without writing stays invisible.

You do see who writes. [Channels](https://meshcore-analyzer.eu/#channels) on meshcore-analyzer.eu shows per channel how
many messages its observers heard. The numbers of a channel also give the
count of different senders that wrote in it.

Read more: [find channels](/guides/channels/).

## Is it encrypted, and who can read along? {#encrypted}

A private message is encrypted end to end. Only the contact you write to can
read it. The repeaters on the way pass it on without reading it.

A channel message can be read by everyone who has the key of the channel. For Public and the hashtag channels that is everyone, because anyone can know that key. Observers pick those messages up, and sites such as meshcore-analyzer.eu show them, under [Channels](https://meshcore-analyzer.eu/#channels). So write nothing there that not everyone may read. A private channel is read only by the people with its key. A name is no proof there: whoever has the key can write under any name.

Others always see that a message went out, when, and through which repeaters.
Your advert is not encrypted. It holds your name and your public key, and
your position if you share it.

Read more: [encryption and privacy](/about/#encryption).

## What is a room server, and how do I get in? {#room-server-join}

A room server is a notice board for your area. A channel message reaches only
the people in range at that moment. A room server keeps the posts. When you
log in, it sends you the ones you missed, up to the last 32.

You get in with the app. The room server is in your contact list once its
advert has reached you. Open it and log in with the password to join. You get
that password from its owner or from your local group.

A room server keeps its posts in memory only. After a restart or a power cut
they are gone.

Read more: [log in to a room server](/guides/room-server/#login).

## How do we message as a group without a repeater? {#group-without-repeater}

Companions hear each other without a repeater when they are in direct range.
Put everybody on the same preset. For the whole group, use a private channel
with a shared key, or a hashtag channel. For private messages, both of you
need the other as a contact.

To reach further, bring a repeater of your own. Put it as high as you can, on
a tent pole, a mast or a hill, and power it from a power bank. Set everything
up at home, walk apart and see where the messages stop.

Read more: [message as a group without a repeater](/guides/without-a-repeater/).

## What do the bots do, and which test channels exist? {#bots}

A bot is a node, run by someone in the community, that answers by itself.
Send a message in a test channel where a bot listens, and its answer shows
that your message arrived.

Do your tests in `#test`. On 28 December 2026 it was the busiest channel under [Channels](https://meshcore-analyzer.eu/#channels) on meshcore-analyzer.eu, measured over 24 hours, ahead of Public. `#bot` was among the busiest channels there too. Your local group knows which bots run in your area and what they answer. Do not test in Public: every message costs airtime for everyone around you.

Read more: [find channels](/guides/channels/).

## What is the spam, and can I block it? {#spam}

Spam is junk that someone sends on purpose to clog the mesh. You recognise it
by unreadable text from made-up senders, dated more than a year ago. Or by
messages from Public that come by again under another name. The sender keeps
changing its name and key.

Do not answer it: every reply costs airtime for everyone around you. [Channels](https://meshcore-analyzer.eu/#channels)
on meshcore-analyzer.eu marks spam and has a button to hide it.

Stopping spam happens on the repeaters. If you run one, the guide to a
resilient mesh says which setting helps against which kind.

Read more: [floods on purpose](/guides/resilient/#purpose).
