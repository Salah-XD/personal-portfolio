---
title: "Gaganyaan's First Passenger Doesn't Breathe, But She'll Pretend To"
date: "2026-12-16"
excerpt: "ISRO's crew capsule will fly with no crew, now likely in early 2027. On board: a half-humanoid robot, ten parachutes, and a year of tests you never heard about. The empty flight is the hard one."
readTime: "6 min read"
tags: ["Space", "ISRO", "Gaganyaan", "Human Spaceflight", "India"]
category: "Space"
author: "Mohd Salahudeen"
authorBio: "Founder, software engineer & founder of QSat"
---

Sometime early next year, if the latest reports hold, a rocket will leave Sriharikota carrying India's first crew-rated capsule to orbit, with [nobody in it](https://www.businesstoday.in/india/story/4-launch-pads-by-2029-isro-lays-out-indias-next-big-space-expansion-plan-563705-2026-10-26).

Well, almost nobody. Strapped inside will be [Vyommitra](https://en.wikipedia.org/wiki/Vyommitra), a half-humanoid robot ISRO unveiled in January 2020, built mostly from aluminium alloy, who can flip panel switches, read out cabin parameters, and answer questions in Hindi and English. On this flight she has one more job, as [The Week](https://www.theweek.in/news/sci-tech/2026/10/17/are-we-closer-to-uncrewed-gaganyaan-launch-mission-clears-key-test.html) describes it: mimic human breathing, so the life-support system gets tested against something that behaves like a lung.

I run a space-education company in India, so I've been following this mission more closely than is probably healthy. And the thing I keep wanting to explain to people is this: the flight with nobody on board is not the warm-up. It's the exam.

## What G1 actually is

The mission is Gaganyaan-1, or G1. The rocket is HLVM3, the human-rated version of ISRO's heaviest launcher: the same two S200 solid boosters and L110 core as LVM3, with a C32 cryogenic upper stage, and every stage requalified for carrying people. ISRO told Parliament in July that all three propulsion stages have [finished development and ground testing](https://ddnews.gov.in/en/gaganyaan-mission-reaches-advanced-stage-as-isro-completes-key-systems-infrastructure/).

On top sits the orbital module: a crew module of roughly 5.7 tonnes and a service module carrying propulsion and power. The [published plan](https://en.wikipedia.org/wiki/Gaganyaan-1) is insertion into a 170 × 408 km orbit, circularising on the third orbit, then re-entry and splashdown at sea with the Navy on recovery. Beyond Vyommitra, the capsule carries an unpressurised engineering model of the environmental control and life-support system, which is what she'll be breathing at.

```mermaid
flowchart TB
    subgraph UP["Ascent"]
        direction LR
        L["Liftoff · HLVM3<br/>Second Launch Pad, Sriharikota"] --> B["S200 boosters →<br/>L110 core → C32 upper stage"] --> O["Insertion<br/>170 × 408 km"] --> C["Circularise<br/>on orbit 3"]
    end
    subgraph ORBIT["On orbit"]
        direction LR
        V["Vyommitra works the panels,<br/>ECLSS model under test"] --> D["Deorbit burn"] --> S["CM–SM separation<br/>pyros cut umbilicals,<br/>jettison pushes apart"]
    end
    subgraph DOWN["Return"]
        direction LR
        R["Re-entry ·<br/>heat shield"] --> P["Parachutes in sequence<br/>2 apex cover · 2 drogue<br/>3 pilot · 3 main"] --> W["Splashdown<br/>at sea"] --> U["Uprighting<br/>system"] --> N["Navy<br/>recovery"]
    end
    UP --> ORBIT --> DOWN
    classDef ground stroke:#d97706,stroke-width:3px
    class S,P,U ground
```

The highlighted steps are the ones ISRO has rehearsed on the ground or in drop tests over the past year. G1 is the first time all of them run in order, for real.

Launch is from the Second Launch Pad at Sriharikota, refitted with a crew access arm, a "bubble lift", and a zip-line for emergency evacuation. None of that is needed for G1. All of it gets rehearsed by G1.

## Why the empty flight is the hard one

Here is the thing about human-rating a rocket. The hardware is the easy part to explain and the hard part to trust. What you're really certifying is a sequence: hundreds of events that must happen in the right order, at the right millisecond, with no human in the loop to improvise.

Look at what ISRO has been testing for the last year, and notice that almost none of it is "does the rocket go up":

- **The abort.** TV-D1, in October 2023, flew a test vehicle to altitude and fired the crew escape system to pull the crew module away mid-flight. Five types of escape motors have been built and static-tested since.
- **The parachutes.** Two Integrated Air Drop Tests. The [first](https://www.newsonair.gov.in/isro-successfully-conducts-first-integrated-air-drop-test-for-gaganyaan), on August 24, 2025, dropped a 4.8-tonne dummy module from an Air Force Chinook at about 3 km. The [second](https://www.isro.gov.in/ISRO_conducts_Second_Integrated_Air_Drop_Test_for_Gaganyaan.html), on April 10, 2026, dropped a 5.7-tonne simulated crew module, the mass of the real G1 article, from the same height, and ten parachutes of four types opened in sequence: two to pull off the apex cover, two drogues, three pilots, three mains. The Navy fished it out.
- **The separation.** On October 16, ISRO announced a [series of ground tests](https://www.isro.gov.in/Crew_Module_Service_Module_Separation_Tests.html) at VSSC in Thiruvananthapuram that severed the umbilical lines between crew and service module with pyrotechnic cutters and pushed the two apart with jettison systems, while checking that the avionics, the inertial navigation, the heat shield, the uprighting system's pyros, and the thermal and humidity control all survived the shock. ISRO's own wording ties it to G1, "targeted for launch in 2026."
- **The uprighting.** The capsule has to end up the right way up in the sea. That system has been tested on its own.
- **Everything else.** Chairman V. Narayanan put the count at about 8,000 ground experiments.

On a calendar, the road to G1 looks like this:

```mermaid
timeline
    title The road to G1
    2023 : Oct · TV-D1 in-flight abort test
    2025 : Aug 24 · IADT-01, 4.8 t dummy module dropped from 3 km
    2026 : Apr 10 · IADT-02, 5.7 t simulated crew module, ten parachutes
         : Apr 28 · Vyommitra pre-flight integration begins
         : Oct 16 · CM-SM separation tests announced at VSSC
         : Nov 20 · G1 reported to slip past December
    2027 : Feb at the earliest · G1, uncrewed, HLVM3
         : Target for the first crewed flight
```

Every one of those is a thing that would kill a crew if it misfired, and every one of them flies on G1 for real, in order, end to end, for the first time. The capsule is empty because you don't put people on the first run of the sequence. Not because the first run matters less.

This is the lesson Boeing paid for. Starliner's first uncrewed test in December 2019 had a mission-clock error that burned too much fuel to reach the station. The second uncrewed attempt didn't fly until May 2022. The uncrewed flights found exactly what they existed to find. That's the bar G1 has to clear, and it's why I'd rather see it slip than see it rushed.

## About the slip

Because it has slipped. In October 2025, ISRO said G1 would fly in the [first week of December](https://www.newsonair.gov.in/isro-chairman-dr-v-narayanan-confirms-gaganyaan-g1-launch-set-for-december). In June 2026 that became the last quarter of 2026. On October 25 this year, Narayanan said within the next two months, and in mid-November he was still saying December. Then on November 20, India Today reported the flight is [unlikely before February 2027](https://www.indiatoday.in/science/story/gaganyaan-mission-delay-first-uncrewed-isro-launch-unlikely-before-february-2027-3043002-2026-11-20), to make room for more simulations and validation. ISRO hasn't confirmed a new date. Narayanan's line a few days later was that the launch vehicle is ready and the work is now on the [orbital module](https://openthemagazine.com/india/gaganyaan-mission-isro-chief-says-launch-preparations-are-in-final-phase-amid-delay-reports). Count it from the first December target and that's more than a year.

I don't read that as a problem. I read the list above. The second drop test was April. The separation tests were October. Vyommitra's pre-flight integration only started on April 28. Those are the dates of the real schedule, and they are the dates of a programme that keeps testing until the tests are done. Human spaceflight is the one corner of engineering where "on time" is not in the top three priorities.

After G1, Narayanan says two more uncrewed flights come before anyone climbs in. The first crewed mission is targeted for 2027. The four astronaut-designates have finished generic training in Russia and are doing mission-specific training in Bengaluru.

## The bigger picture Narayanan drew in October

The October 25 G1 line was buried in a longer speech, and the rest of it is worth a paragraph. Narayanan said India will have "four functional launch pads by 2029", including a 2,000-acre complex at Kulasekarapattinam in Tuticorin district dedicated to the Small Satellite Launch Vehicle, with its own integration buildings, pads, rail systems and tracking. He mentioned Chandrayaan-5, a joint mission with Japan carrying a 350 kg rover built for 100 days on the lunar surface. And he said ISRO will "handhold startups and private enterprises", while making clear ISRO itself isn't being privatised.

Four pads, a dedicated small-launcher site on the Tamil Nadu coast, and a crewed programme ticking through its test matrix. If you're a student in India wondering whether space is a real career here, that's the paragraph to read twice.

## Why I care about this one

The distance between a classroom CubeSat and a human-rated capsule is enormous. But the discipline is identical, and it's the one thing I try hardest to get across at [QSat](https://qsat.vercel.app): you don't trust a sequence you haven't run. You drop the parachute before you need the parachute. You fire the pyros on the ground before you fire them at 400 km. You fly the robot before you fly the person.

So when G1 goes, and the news says "uncrewed", I hope people hear it right. Nobody's aboard because this is the flight that decides whether anybody ever is.
