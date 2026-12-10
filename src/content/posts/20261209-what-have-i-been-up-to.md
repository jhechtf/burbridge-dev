---
title: What I've been up to
date: 2026-12-04
summary: The main website has been down for some time, so what exactly have I been up to?
category: about
tag: me
featured: true
---

About 2 years ago I noticed that something happened with my personal website.

It was originally hosted on GitLab pages, and somehow or another the certificate
that served our website became invalid. This definitely seemed like something that
was in the responsibility of GitLab, but over the random instances I checked we never seemed
to have gotten that fixed.

I also largely stopped using GitLab for my personal projects. At some point (I
don't remember when) they updated their pricing and this was not something I felt
like I could continue supporting. Over time this has meant that I've been doing
more and more of my work in GitHub over GitLab. I never really got a lot of traffic
so I just sort of let my website be broken.

## So what _have_ I been up to?

Well for the past 3 years I've worked at Yahoo! Finance.

I started on an internal team of engineers whose goals were to bring Yahoo Finance
into a more modern approach to basically everything. Tech stacks, hosting setups,
deployments; if it involved engineers and code we were tasked with figuring out
how to bring Yahoo Finance's setup into the modern software world.

Things got weird before I even started. I was roughly fourth hire, and from my interviews
it seemed like the team was meant to be about 15-20 or so engineers total once they
were done hiring. The week before I was set to start my boss emailed me to let me know
that Yahoo Finance had acquired a company called CommonStock.

### CommonStock?

I've never been a big "stocks" guy -- couldn't tell you why. You'd think it would
right up my alley; in fact over my time I've had quite a few people tell me exactly
that. CommonStock was a platform for communicating with other people who could
link their stock portfolios and post and comment to one another. A bit of a social
network but solely for stocks and finance.

The email I got from my boss went a little like this:

> Hey, I don't know if you've heard but Yahoo Finance acquired CommonStock.
>
> As of right now, it seems like everyone from CommonStock reports to me.
>
> This shouldn't change anything about our mission, but wanted to give you a heads up

**Spoiler:** It (sort of) changed our mission.

When I joined there were also quite a few people from CommonStock equally, if not
_more_ confused than I was. Credit to CommonStock, they built one hell of a platform
with a very small team.

After doing all of the initial onboarding processes I began working on showing how
we could update our setups to use GraphQL (Yahoo was already using it) with GraphQL
Federation to make it easier to combine smaller, more focused Graphs that each had
individual deployments behind them meaning that Team A could update their subgraph
and not affect Team B at all.

After that, though I was asked if I could help build out a Proof-of-Concept for
CommonStock in Yahoo Finance which they'd named "Community". CommonStock used React,
and at the time Finance did not; I was one of the very few people with experience
in Svelte before coming to Finance so my boss wanted me to help bring them up to
speed and get this PoC going.

I agreed, and we managed to make the deadline and do our last bit of polish the morning
our work was meant to be shown off. Phew!

I was moved onto the CommonStock Front End team shortly after. It wasn't particularly
what I'd signed on to do, but the work was at least a little interesting, and we could
bring some of our new tooling and guidance into Community and use them to show it off
to other teams and get this ball rolling.

After a few months working on CommonStock I wasn't feeling fulfilled in my job.
While I was happy to help, I didn't join Yahoo Finance to work on Community. I told
my direct manager that I wasn't really feeling it on the team, no fault to him and
my new coworkers this just wasn't what I'd wanted to work on.

I then also spoke with my original manager, the one who had hired me and sent me that
email when the CommonStock deal became public. I said something like, "Hey, I'm not
really enjoying what I'm doing here. If this is all there is for us now, I'm probably
going to start looking for a new job."

I wasn't sure how he'd react; if I'd be fired or what. Instead he booked a quick meeting
on my calendar and asked "so what _do_ you want to do?" I told him that after working
in the main Yahoo Finance app for a few months I definitely had some grievances about
it, and I'd love to try and fix it.

### Developer Experience

Almost immediately after we joined onto the Community team another engineer and I
began to have... questions.

> What is this and why are we doing it???
>
> What do you mean this is a load bearing period???
>
> Why would they do it this way???

_One of those isn't real. guess which one_

We started a document to bring to higher ups at some point and we'd shared it with
both our new manager and original boss. This started a conversation around
the developer experience at Yahoo Finance and what we could do to fix the things
that were not up to snuff.

These conversations lead to the formation of the Developer Experience Guild inside
Yahoo Finance's Engineering teams. The "DevX" guild as it was originally called
was made up of people who volunteered their time and expertise in trying to fix
some of the wonkier things engineers faced in trying to work in the main Finance
app.

Unfortunately engineers always had something they needed to be doing, so this became
mostly a meeting for people to complain, and for nothing to get done.

When I brought up the fact that I still wanted to do something, my original boss
asked if I'd be willing to work on DevX full time. I'd said yes, but said that one
person can't possibly fix everything in any reasonable time. He said he knew that,
and that another engineer that went to work on the Community work post PoC was also
not happy with their work at the moment, so it would be the two of us.

Thus, the DevX Squad was born.

### DevX

DevX was originally two people, and we very quickly ran into some issues.

First was that there was _a lot_ of things that we could tweak to fix and make
everything just a little bit better for the larger engineering team. Like way more
than even two people could reasonably handle.

The second was that we ended up getting a lot of stuff piled onto us. There
were quite a few places in the main app's codebase that were not clear on ownership
and as a new team with the generic mission of "make the developer experience better"
these things often fell to us, even if we had no idea what they were.

We had to send a lot of messages to the tune of "hey, DevX is not the right owner
for this."

Keeping those boundaries was important, and it was unfortunately not a battle that
was going to get any easier.

## Departures

First our VP of Engineering left. This was the man who had hired my original boss,
and who had first set our mission. With his departure my team's groundings were
shaky at best.

A few months after that, my original boss left as well. He was finding more friction
with his original mission under his new boss and he wasn't here for an "eventually" &ndash;
he was here for a more "in the next X months."

When he left we got moved to a new director. He was very down with our new-ish team
and it's mission. The biggest issue with our new boss was that he is a **_very_** busy
man. He had his hands in almost any initiative going on at the time. This meant
that he himself was pushing for DevX to own things that we simply did not have the
time to own, at least not properly.

## DevX Lead

Over the next year or so we worked on as much as we could, though personally I wish
I could've worked more directly.

As I said, our new Director was in meetings all the time. There is no formatting I could give those words to really bring
that man's calendar schedule the proper emphasis.

I took on the role of Lead at Yahoo Finance largely because I began wondering if maybe
I would be of better use managing people instead of managing code, and also because
our team needed someone to be the point of contact for anything we _did_ own.

Lead was a good middle ground -- I still got to push out code, but I was also the
"the guy" to talk to or add to meetings, leaving the other engineer free to focus
on his work. I was still new to this, so I won't pretend like I was great at it immediately.

This did come with some downsides though, namely being that I found myself in _so many_
meetings of my own. Some days all I had was meetings. This meant that I couldn't ever
get the amount of coding work I needed done; at least not to my satisfaction.

Eventually we got a new member who joined us part time because he was also really interested
in the work we were doing but he was on a squad that still needed him. We attempted
to make this the working model for DevX, but it was always hard to have managers
or directors let someone devote their time outside of their product concern, and the
internal logistics of having someone on the team for a week or two and then off of it
again for who knows how long was hard.

Eventually we got a more permanent member who was focused on our Design System.

### Design System

Yahoo Finance's design system was in a bad spot overall. Many designers would create
mocks without really checking the internal guidelines set by Yahoo central, and
as such our codebase was littered with one-off components or utilities. One of our
founding issues on DevX was the design system, but while it was an issue it wasn't
one that we could prioritize because it would involve a lot of direct involvement
and we were already owning and working on a lot.

This person had joined the Personal Finance team but found himself dealing with
the design system more and more, and on a trial basis he began joining our stand ups
and plannings. He eventually became the Design System guy, focusing all of his effort
on bringing Yahoo Finance's design system to a great spot.

He's also a great guy to talk to, and in talking with him I found out that at previous
companies he had been a people manager. This gave me someone more on my own level to talk
to in our one-on-ones(1:1s) about the difference that being a manager vs. a lead
really meant.

## Promotions

Eventually our direct boss got promoted, and we all knew this meant we needed a manager.
This meant we needed either (1) to promote one of us to manager or (2) to find / hire
a manager for this team.

While (2) may have been a good idea, you never know what kind of people you will get
when hiring externally. So we were hoping for (1). The options were myself, or the
Design System guy.

I did a bit of soul searching and came to the conclusion that while the manager
position is still a _goal_, I wasn't there yet. I still needed some work in areas
that would be crucial for managing an already active team. If we needed someone in
a few months, I would be a great choice; but we needed someone _now_ and I wasn't
going to become a good fit through sheer force of will overnight.

We had happened to all be in the office one day, and I had my 1:1 with our design
system guy. In our talks I mentioned that I have a meeting with our boss later, and
that if he asks about our manager I'm going to give our boss Design System guy's name.

He asked why and I explained my reasoning. He thanked me for having such a high opinion
of him.

When I met with our boss later the topic was indeed brought up, and I asked him if
he had anyone in mind. He braced and said "Design System guy." I nodded and went
"Great, glad we agree. It was going to feel weird if I had to convince you to promote
someone else."

After the audible blinking that occurred my boss and I talked it out. Turns out
he had come to the exact same conclusion that I did, and he was worried I wouldn't
take it well.

## Front End Platform

With Design System Guy, also known as Roque, being promoted to manager our team
got a new identity: Front End Platform.

It also got new people, full time, bringing us up to 6 engineers (woo!). It also
meant we were taking on more things as we had more headcount.

One of those things was a move off of our current app onto something faster,
better architected, with decisions made at every point in time.

I spent my last year at Yahoo Finance on this squad, and we got a lot done.

We began setting up a new repo for our Micro Front-End Architecture, helping to speed
up basically all aspects of our current monolith. This also let us rebuild our CI/CD pipeline,
which was historically **_very_** slow.

We'd begun the onboarding of other teams and were even starting to serve production traffic
with no issue!

## Layoffs

Unfortunately all good things must come to an end, and my time at Yahoo was no
exception. I was informed on December 2nd that my last day would be December 4th.

It was a whirlwind of emotions over so short a time, but at the end of the day I know
that the Front End Platform team will be fine under Roque's leadership and the immense
amount of knowledge the other team members bring.

I'm currently scoping out new roles, so if you'd like to connect reach out on <a href="https://linkedin.com/in/james-burbridge/" target="_blank" rel="noopener">LinkedIn</a>.

## What Now?

Well, other than looking for my next role, I'm doing a lot of things.

I've been a software engineer / programmer / "coder" since I was 13, so I'm always building _something_.

Recently though I did deploy an app for myself and my family, so expect a write up of that coming soon.

Otherwise I'm doing many things all at once, such as:

1. Helping my friend bring an idea for a game he had to life; I'm doing a lot of the artwork
   and helping with the script of the game.
2. Drawing for pleasure -- I've always been a doodler but recently I bought an iPad so I'm using it to explore
   digital art.
3. Stories / Digital Fiction -- I have another website more dedicated for this type of thing, but I'm working
   on two stories that I've had in my head. Hopefully once I get some more base information planned out
   you'll see the first few entries on my personal website soon.
