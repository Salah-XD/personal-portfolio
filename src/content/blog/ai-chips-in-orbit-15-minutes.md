---
title: "Google Put AI Chips in Orbit, But They Can Only Think for 15 Minutes"
date: "2026-12-16"
excerpt: "Four TPUs are circling Earth right now on a Google satellite. The hard part isn't launch cost or radiation. It's that there is no air up there to carry the heat away."
readTime: "7 min read"
tags: ["Space", "AI", "Satellites", "Data Centers", "Thermal Design"]
category: "Space"
author: "Mohd Salahudeen"
authorBio: "Founder, software engineer & founder of QSat"
---

On October 1, a refrigerator-sized satellite rode SpaceX's Transporter-18 rideshare out of Vandenberg with four of Google's Trillium TPUs inside. Google built it with Planet, calls the programme Project Suncatcher, and says the satellite is in contact and ["operating as expected"](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-prototype/).

[NPR](https://www.npr.org/2026/10/01/nx-s1-5983697/project-suncatcher-google-ai-data-center-space) adds the detail I can't stop thinking about: the chips run a version of Gemma for about 15 minutes at a time, because of heat.

Fifteen minutes. Then they stop, cool down, and go again.

On October 30, Google posted the [first answer back](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/). They uplinked a prompt asking the onboard Gemma 4 model for a haiku about being in space, and on a pass over Svalbard it came down:

> Blue marble below\
> Data streams in silent grace\
> Starlight feeds my core

Lovely. Also slightly ironic, because the starlight isn't the hard part. Getting rid of what the core does with it is.

I run a space-education company, so my reaction wasn't surprise. It was recognition. Heat is the first wall every satellite team hits, from a classroom CubeSat to whatever SpaceX is sketching on a whiteboard. It's also the part of the "data centers in space" story that gets the least airtime. So that's what this post is about.

## Why anyone wants this

The pitch is power. Google's own analysis puts a solar panel in the right orbit at [up to 8 times more productive](https://research.google/blog/exploring-a-space-based-scalable-ai-infrastructure-system-design/) than on the ground, and nearly continuous. The orbit they have in mind is dawn-dusk sun-synchronous: the satellite rides the day/night line and almost never passes through Earth's shadow. Barely any batteries, no night, no clouds, no land, no water permits, no neighbours objecting to a gigawatt substation.

The long-term sketch is 81 satellites flying in a 1 km-radius cluster at about 650 km, roughly 100 to 200 m apart, talking over optical links that Google wants to push to tens of terabits per second. On a bench they've demonstrated 800 Gbps each way with a single transceiver pair.

The economics rest on one number. Google projects launch prices falling below $200/kg by the mid-2030s, at which point they say an orbital data center's launch-plus-operations cost could be "roughly comparable" to the energy bill of an equivalent one on Earth, per kilowatt per year. That is a projection stacked on a projection. It is also the number the whole field is betting on.

Google isn't alone:

- **SpaceX** [filed with the FCC](https://www.datacenterdynamics.com/en/news/spacex-files-for-million-satellite-orbital-ai-data-center-megaconstellation/) at the end of January for up to one million orbital data center satellites, in shells between 500 and 2,000 km.
- **Starcloud** flew an Nvidia H100 on [Starcloud-1](https://www.datacenterdynamics.com/en/news/starcloud-1-satellite-reaches-space-with-nvidia-h100-gpu-now-operating-in-orbit/) in November 2025, trained a small language model in orbit, ran a version of Gemini on it, and has since asked the FCC for up to 88,000 satellites.
- **Blue Origin** announced TeraWave, about 5,400 satellites for data-center networking, in January, and [CNBC reported](https://www.cnbc.com/2026/06/21/do-space-based-ai-data-centers-make-economic-sense.html) a separate 51,600-satellite data-center filing called Project Sunrise in March.

Everyone is filing. Nobody is cooling.

## The problem is that space is not cold

That sounds wrong, so here's the physics.

On Earth, a data center is a heat-moving machine. Chips dump heat into air or water, fans and pumps carry it away, and a cooling tower hands it to the atmosphere. That's convection, and it works because there is stuff to carry the heat.

```mermaid
flowchart TB
    subgraph E["On Earth · convection"]
        direction LR
        C1["Chip"] --> W["Coolant loop<br/>air or water"] --> T["Chiller /<br/>cooling tower"] --> A["Atmosphere"]
    end
    subgraph S["In orbit · radiation only"]
        direction LR
        C2["Chip"] --> HP["Heat pipes"] --> R["Radiator panel"] -.->|"infrared, ∝ T⁴"| V["Deep space"]
    end
    E ~~~ S
```

In orbit there is no stuff. Vacuum doesn't conduct and doesn't convect. The only way to shed heat is to radiate it as infrared, and radiation follows the Stefan-Boltzmann law:

```
P = ε · σ · A · T⁴
```

Power out depends on the radiator's emissivity, its area, and the fourth power of its temperature. The T⁴ is the catch. A radiator you can run very hot sheds heat fast, but your chips want to sit well under 100 °C, and heat only flows downhill, so the radiator has to be cooler than the chips. Call it around 300 K. At that temperature a perfect black surface radiates about 460 watts per square metre. A real deployed panel that also sees the Sun on one side and a warm Earth on the other nets you a few hundred watts per square metre. Spacecraft thermal engineers plan around numbers in that range.

Now scale it. Analyst reporting puts the Suncatcher prototype at around [1 kW of solar power](https://futurumgroup.com/insights/project-suncatcher-prepares-to-launch-tpus-is-google-ahead-in-the-orbital-ai-race/). At a few hundred watts per square metre, that's a few square metres of radiator. Fine on a fridge-sized bus, with some margin.

A gigawatt, the size the big filings talk about, is a different animal. One gigawatt of compute is one gigawatt of heat. There is no exhaust pipe. At 300 W/m² you need about three square kilometres of radiator, before you count the square kilometres of solar panel the same satellites also need. That's my back-of-envelope arithmetic, not Google's, and it's generous to the radiator. Even if you count both faces of a deployable fin, you're in the square-kilometre range of thin, micrometeoroid-exposed panel that has to unfold reliably and stay flat for years.

| Compute (which is also heat) | Radiator at ~300 W/m², one face | For scale |
| -- | -- | -- |
| 1 kW · the Suncatcher prototype | ~3 m² | two doors laid flat |
| 100 kW | ~330 m² | a tennis court, plus change |
| 1 MW | ~3,300 m² | half a football pitch |
| 1 GW · what the big filings describe | ~3.3 km² | about 460 football pitches |

That is the 15 minutes. My read of NPR's number, and it is my inference because Google's own post doesn't give it: a small satellite can't carry a radiator sized for the TPUs' full draw, so it runs until the structure heat-soaks to a limit, then idles while it radiates back down. A duty cycle. It is a perfectly sensible way to run a test. It is not how you run a data center.

```mermaid
stateDiagram-v2
    direction LR
    state "Compute · ~15 min of Gemma" as Compute
    state "Heat-soaked" as Soaked
    state "Idle · radiate it away" as Radiate
    [*] --> Compute
    Compute --> Soaked: structure hits its thermal limit
    Soaked --> Radiate: TPUs stop
    Radiate --> Compute: cool enough to restart
```

## What Google has actually measured

Credit where it's due: the parts Google has tested, they've tested properly.

**Radiation.** They put Trillium in a 67 MeV proton beam. The HBM memory was the most sensitive part and only began showing irregularities after 2 krad(Si), nearly three times the 750 rad(Si) they expect over a shielded five-year mission. No hard failures from total dose up to 15 krad on a single chip. That's encouraging, and HBM being the weak link is exactly what you'd guess.

**Links.** 800 Gbps each way on the bench, as above. The target is tens of terabits.

**Orbit mechanics.** Simulated, not flown: they say an 81-satellite cluster at 650 km would need only modest station-keeping.

What they list as unsolved, in their own words: "thermal management, high-bandwidth ground communications, and on-orbit system reliability." Thermal is first on the list. I don't think that ordering is an accident.

## Where I land

This is a test. Google says so. Travis Beals, who leads the project, described it to NPR as "a very minimal test" to see whether the chips can run in space at all. Google's Oct 30 post says the satellite now goes through "a series of tests to evaluate how TPUs perform under thermal stress and radiation exposure in orbit", and then the next milestone is "twin interconnected satellites in 2027" to try the link between them. That's the mission I'll actually be watching, because distributed training across a cluster is what turns "chips in orbit" into "data center in orbit".

The solar argument is real. The launch cost curve might be real. The radiation numbers look fine. But every one of those is a reason it *could* work, and cooling is the thing that decides whether it *does*. We have about seventy years of experience flying electronics in vacuum, and the answer has always been the same: your radiator is bigger than you want it to be.

If you've ever built a CubeSat, even a classroom one, you've met this in miniature. A 10 cm cube in full sun with a board drawing a couple of watts gets surprisingly warm, and the first thing you learn is that you can't just add a fan. It is the same problem as Suncatcher with the decimal point moved, which is one of the reasons I started [QSat](https://qsat.vercel.app): the physics that matters at the frontier is physics you can teach with a kit.

Four TPUs are circling the planet right now, thinking in 15-minute bursts. I think that's great. I also think the 15 minutes is the headline.
