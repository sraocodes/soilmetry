---
title: "Why a ground-heated house depends on moist soil"
description: "A heat pump can collect warmth from pipes buried in the garden. Soil moisture affects how much it gets, and a sensor costing about 50 euros may help to follow it."
date: 2026-12-31T05:56:00+05:30
draft: false
subjects: ["ground-and-buildings"]
tags: ["Geothermal heat", "Heat pumps", "Sensors", "Capacitance"]
cover: "soil-that-heats-a-house.svg"
share: "soil-that-heats-a-house.png"
cover_alt: "Drawing of a house in snow at dusk with lit windows. Pipes lead from the house to a long loop buried in moist brown soil."
cover_caption: "A house that takes heat from pipes buried in the garden. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

In a cold winter, soil a metre or two below a garden is usually warmer than the air above it. A house can make use of this. Liquid circulates through long plastic pipes in the ground and picks up heat. A heat pump, which works like a refrigerator, then raises this heat to a temperature that can warm the rooms.

This is called shallow geothermal energy. At this depth, most of the warmth comes from the Sun and has been stored in the soil during the warmer months.

## Heat has to reach the pipe

The pipe cools the soil around it, so more heat must flow in from soil farther away. If it arrives slowly, the soil beside the pipe becomes colder and colder. The heat pump then needs more electricity to deliver the same warmth.

Water speeds up the flow. It replaces air in the gaps between the grains, and it conducts heat much better than air does. Moist soil also stores more heat in each litre. A garden with dry soil therefore needs a longer pipe than one with moist soil. Moisture varies with the season and from one corner of a garden to another.

## Two copper combs on a board

Joaquín del Pino Fernández and colleagues at the University of Huelva in Spain [built a moisture sensor](https://doi.org/10.3390/electronics15071453) with such heating systems in mind. Made by hand, it costs about 50 euros, including the electronics that read it.

Two copper combs lie flat on a board, their teeth interlocked without touching. A voltage between them creates an electric field that reaches a little way into the soil. The combs store electric charge, and the amount stored for each volt is called capacitance. Water strongly increases it. A small chip on the board measures the capacitance, and a calibration curve converts it into moisture.

## A coat that hides the water

Bare copper corrodes in the ground, so the sensor needs a protective coat. This creates a new difficulty. The electric field is strongest right beside the copper and fades quickly with distance. A thick coat of resin fills this zone, and whatever happens in the soil outside hardly changes the reading.

{{< fig-soil-that-heats-a-house >}}

With 0.76 millimetres of resin, the sensor could barely tell air from water. The final version has a very thin factory lacquer and a thin layer of resin on top. It responded about five times as strongly as the sensor with 0.30 millimetres.

## Drying one soil in an oven

To obtain the calibration curve, the team soaked a sandy clay soil from the area around their laboratory. They let it dry slowly in an oven at 30 °C, weighing it all the while. On a scale from 0 for dry soil to 100 for saturated soil, the curve had a typical error of less than three points.

That figure comes from the same measurements that were used to fit the curve. In another soil the error would probably be larger, because clay, salt and temperature also affect the reading. The authors recommend calibrating for the soil in question, and they have begun a year of measurements in different soils.

No heating pipes were buried in this study, and no flow of heat was measured. How much a heating system would gain from such readings is still unknown.

## Where a cheap sensor could help

One sensor in a damp corner says little about a loop that crosses the whole garden. Several inexpensive ones at the depth of the pipe could show whether one section dries out in summer.

Something can also be done without electronics. A paved terrace keeps rain out, so the ground above the pipes is better left open.

## Read the original

<div class="refs">

del Pino Fernández, J., Martínez Bohórquez, M. A., Andújar Márquez, J. M., Prieto, M. J. R. and Gómez, J. M. E. (2026). Measurement of Soil Moisture Using Capacitance Measurements: Development of a Low-Cost Device for Environmental and Very-Low-Enthalpy Geothermal Energy Applications. Electronics 15(7), 1453. Free to read: [doi.org/10.3390/electronics15071453](https://doi.org/10.3390/electronics15071453)

</div>
