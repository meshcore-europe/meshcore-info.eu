---
title: "Finding people and the network"
lead: "Common questions about the mesh around you: who is active near you, who runs a repeater, where to ask a question, meetings, and how to help. Each question has its answer under it, and the page that explains more."
description: "Common questions about the MeshCore mesh around you: coverage and people near you, who runs a repeater, where to ask, meetings, projects and how to help. Checked against firmware 1.19.0."
---

This page follows MeshCore firmware 1.19.0.

## Is anyone active near me, and is there coverage? {#around-me}

Open a [coverage map](/map/) and look at your own area. The maps page lists
the maps for Europe and for each country. They show the nodes around you and
where the mesh reaches. [Nodes and links](https://meshcore-analyzer.eu/#links)
on meshcore-analyzer.eu is one of them.

No map is complete. A node shows only when its owner published it, or when
an observer heard it: a node that reports what it hears over the internet.
So an empty spot on the map does not prove that nobody is there.

Your local group knows where the repeaters are and which channels are busy.
Got a node already? Discover nearby nodes in the MeshCore app asks the
repeaters in direct range to reply, so you see at once which ones you reach.
Then send a message on a test channel and see who answers.

Read more: [coverage maps](/map/).

## Who runs this repeater, and is it still on air? {#who-runs-repeater}

Search the repeater by its name under [Nodes](https://meshcore-analyzer.eu/#nodes) on
meshcore-analyzer.eu. Its page shows when
the repeater was last heard, so you see whether it is on air. When the owner
claimed the repeater there, the page shows that too. Otherwise it says the
repeater is not claimed.

No owner on the page? Ask the local group for the area, and name the repeater.
From your own companion you can check a repeater yourself: log in as a guest,
and an answer means it is on air. No answer proves nothing: a repeater with a
guest password stays silent when you leave the password out.

Run a repeater yourself? Put how to reach you in `set owner.info`, and claim
it on the Analyzer. Then nobody has to search for you.

Read more: [who runs a repeater](/support/reach-repeater/#owner).

## Where is a guide for beginners? {#beginners-guide}

[Get started](/get-started/) takes you from a new board to your first message in 6 steps. You choose a board, put MeshCore on it and install the app. Then you pair your node, set the preset and region of your area, and say hello.

The last part of that page lists what to check when a step does not work.

Read more: [get started](/get-started/).

## Where do I ask my question? {#where-to-ask}

Ask your local group. They know the radio settings your area uses, where the repeaters are and which channels are active. And they answer in your own language. The [Local groups](/community/) page lists the groups per country, with their chats and forums.

Does your question cross a border, or has your area no group yet? Ask on the Discord of meshcore-info.eu. Look on [Help](/support/) first: your question may be there with its answer.

Read more: [local groups](/community/).

## Is there a meeting near me? {#meeting-near-me}

The [Meetings](/meetings/) page lists the next meetings of local groups across Europe, soonest first. Some are in person, some online and some on a channel. Anyone can join.

The page has a calendar feed for Europe, for your country or for 1 group.
Add it to your own calendar. Each time is the local time of the meeting. Nothing near you? Ask
your local group when they meet next.

Read more: [meetings](/meetings/).

## How big is the mesh, and how do you see it? {#how-big-is-the-mesh}

The mesh keeps no record of itself: a message goes from node to node and is
gone. What you see on maps and in numbers comes from observers. An observer
is a node that also reports what it hears over the internet.

The [Network](/network/) page shows live numbers of the mesh in Europe, from those reports. They count what observers heard, so the real mesh is bigger. Every new observer shows a bit more of it.

Read more: [the network](/network/).

## Which projects build on MeshCore? {#projects-on-meshcore}

Communities build apps, analysers, bridges to MQTT and Home Assistant, libraries, firmware forks and hardware designs. The [Projects](/projects/) page lists a selection, each with a link to its code or its site.

Every project comes from its own makers, so its own page has the
documentation and the support. A firmware fork is a changed copy of MeshCore
and can behave differently from the official firmware.

Read more: [projects](/projects/).

## How can I help? {#how-to-help}

Volunteers write, check and translate meshcore-info.eu. You can add your local
group, suggest a device or a project, review a translation or improve a
guide. Small changes go through a form on GitHub. No GitHub account? Tell us
on Discord, and a volunteer takes it from there.

You help the mesh itself with an observer, which shows more of the mesh on
the maps. A repeater helps only where the mesh does not reach yet.

Read more: [contribute](/contribute/).

## Would a backbone of fast links help the mesh? {#backbone}

The idea is a few high repeaters as a backbone, with small cells of
companions around them. MeshCore cannot do that in firmware 1.19.0. A node
has 1 radio on 1 frequency, and a bridge between 2 boards passes everything
on.

You get close with what you already run. Use fewer repeaters and more
companions, put each repeater only in the regions it serves, and set hop
limits.

Read more: [hub and spoke](/guides/hub-and-spoke/).
