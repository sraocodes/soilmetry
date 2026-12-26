---
title: "The ground under your feet is faintly radioactive"
description: "Natural radiation from soil and neutrons produced by cosmic rays offer two unusual ways of measuring how much water a field contains."
date: 2026-12-26T09:00:00+05:30
draft: false
subjects: ["measuring-soil-water"]
tags: ["Soil moisture", "Cosmic-ray neutrons", "Gamma rays", "Irrigation"]
cover: "radioactive-soil.svg"
share: "radioactive-soil.png"
cover_alt: "Drawing of a crop field cut open to show the soil. Potassium atoms below give off wavy orange gamma rays, neutrons fall from the sky, and a sensor stands on a pole in the middle."
cover_caption: "Gamma rays from potassium in the soil, and neutrons produced by cosmic rays in the atmosphere. Drawing: SOILMETRY"
# Paste the address of the LinkedIn post here and a link to the discussion appears.
linkedin_post: ""
---

A handful of ordinary agricultural soil contains naturally occurring radioactive elements. Some of these have been present since the formation of the Earth, approximately 4.5 billion years ago.

Although we cannot sense this radiation, sensitive instruments can detect it. What makes this interesting from an agricultural perspective is that the amount of radiation reaching a detector depends partly on how much water the soil contains.

A similar principle applies to neutrons produced by cosmic rays in the atmosphere. Neither method requires inserting a sensor into the soil. The agricultural instruments described here are also passive detectors: they count radiation that is already present and introduce no radioactive material into the field.

## The natural radioactivity of soil

The dust and rock that formed the Earth already contained some unstable atoms. Most of these radioactive isotopes have since decayed. Three decay so slowly that a good deal remains: uranium, thorium, and a rare form of potassium called potassium-40. Rock contains them, and as rock weathers into soil, the soil inherits them.

Potassium is the important one here, because most soils contain a good deal of it. It is also an essential plant nutrient, which is why farmers apply potash. Nearly all potassium is stable. About one atom in every 8,500 is not.

{{< fig-one-in-8500 >}}

Potassium-40 decays extremely slowly, with a half-life of 1.25 billion years. Since the Earth formed it has halved between three and four times, so roughly a twelfth of the original supply is left. That is still enough to give agricultural soils a weak but measurable gamma-ray signal.

When potassium-40 decays, it usually emits an electron, which does not travel far. About one time in ten it emits a gamma ray instead. Gamma rays are light with far more energy than the light we see by, and they can pass through several centimetres of soil and out into the air. These are the ones the instrument counts.

(Bananas contain potassium-40 as well. So does a bag of potash, and so do you.)

## How water affects gamma radiation

Consider a gamma ray emitted by a potassium atom 15 centimetres below the surface. In dry soil, part of the space above it is air. In wet soil, those same pores hold water, so there is more material in the way. More gamma rays are absorbed or scattered, and fewer reach the surface.

A detector held above the ground therefore records a slightly lower count over a wet patch than over the same patch when it was dry.

{{< fig-gamma >}}

## Measuring water using cosmic-ray neutrons

The second signal originates far beyond the farm.

Cosmic rays are particles, mostly protons, that cross the galaxy at close to the speed of light. When they strike the upper atmosphere they break up atoms of air, and the fragments break up more atoms, producing a shower of particles. Some of these are neutrons. When the shower reaches the ground, it releases further neutrons from the soil itself.

These neutrons are fast. They enter the soil, scatter from atom to atom, and many return to the air.

How much speed they lose depends on what they collide with. Anyone who has played carrom will recognise the principle. A striker that hits the wooden edge comes back nearly as fast as it went. If it hits a piece of about its own weight, dead centre, the striker almost stops while the piece moves away.

For a neutron, most atoms in soil behave like the wooden edge: they are too heavy to take much of its speed. Hydrogen is the exception, because its nucleus has almost exactly the same mass as a neutron. A few direct collisions with hydrogen remove most of the neutron's speed.

In agricultural soils, water is a major source of hydrogen. A wetter soil therefore slows more neutrons, and the sensor counts fewer fast ones.

{{< fig-neutron >}}

Both signals therefore move in the same direction. **Other things being equal, a lower count means a wetter soil.**

## The same physics on Mars

NASA's Curiosity rover has been using neutrons to look for hydrogen in the ground of Gale Crater since 2012. Its instrument, called DAN, differs from the agricultural version in one important respect: it is not only a passive detector. It can [fire its own pulses of neutrons into the ground](https://www.jpl.nasa.gov/images/pia16084-curiosity-blasts-ground-with-neutrons/) and then measure [how much energy the returning ones have, and how long they took](https://www.jpl.nasa.gov/images/pia16917-physics-of-how-dan-on-curiosity-checks-for-water-part-2/).

{{< fig-rover >}}

The hydrogen it finds there is probably bound inside minerals rather than present as liquid water. The underlying physics is the same.

## The problem of measuring soil moisture

One of the difficulties in soil moisture research is that the answer depends on the scale at which we measure it. A sensor installed beside a crop may record very different conditions from another sensor only a few metres away. A satellite, meanwhile, may average several agricultural fields with different soils, crops and irrigation practices. It also senses mostly the top few centimetres, and only when it passes over, while roots go deeper. On many farms, the decision to irrigate still rests on habit and the calendar.

A cosmic-ray neutron sensor offers an intermediate scale of observation. The area it measures is not a fixed circle. The Spanish study described below gives a radius of 100 to 150 metres, while [detailed simulations](https://doi.org/10.1002/2015WR017169) put it at 130 to 240 metres, depending on air humidity, soil moisture and vegetation. Either way, it covers several hectares or more. The depth varies too, from roughly 10 to 80 centimetres, and is greater when the soil is dry. The sensor can report every hour without touching the soil. This makes it potentially useful not only for agriculture but also for evaluating satellite-based soil moisture estimates.

A gamma-ray detector works at a finer scale. It senses a small patch, generally within the top 30 centimetres, and can be moved from place to place.

{{< fig-who-sees-what >}}

The two methods can also be used together, and this is perhaps the most interesting part of the research. A permanent neutron sensor could monitor how the average water content of a field changes over time, while occasional gamma-ray surveys could help identify areas that remain wetter or drier than their surroundings. One provides continuous observations over a large area; the other provides finer spatial information.

## Sixteen millimetres of rain in Zaragoza

Leticia Gaspar, Trenton Franz and Ana Navas [tested both instruments](https://doi.org/10.3390/agriculture15101074) on a flat, bare, stony field at a research station in Zaragoza, in the dry north-east of Spain. They installed a neutron sensor two metres above the ground and recorded for two weeks in late summer. On 28 August, when the soil was dry, they took gamma-ray readings at the four corners of a 20-metre square plot. A rainfall event on 1 September provided an opportunity to test both methods: 16 millimetres fell in a day, and the team repeated the readings on 2 September.

The neutron count fell sharply after the rain, then rose gradually over the following days as the field dried. The measurements captured the wetting and subsequent drying of the soil without disturbing it.

The gamma-ray readings changed as well. For comparison, the team also used an ordinary hand probe in the top five centimetres.

{{< fig-zaragoza >}}

The important result is not that all three instruments produced the same soil moisture value. They did not. Rather, all three detected the same wetting event despite observing different volumes of soil. This distinction matters when comparing instruments that operate at different spatial scales and depths.

Different measurement depths are a plausible explanation for the disagreement. The hand probe responds only to the top five centimetres, which had dried the most, while the other two reach deeper soil that still held some water. Calibration uncertainty could contribute as well. The neutron sensor, for example, had been calibrated at two sites in Austria rather than in this field.

## Practical limitations

This was one bare field and one rainfall event. The results do not establish how well the methods would work under grassland, orchards or standing crops, where the vegetation itself contains water and hydrogen.

Gamma-ray measurements also take time. In the study, the average measurement uncertainty decreased from approximately 21 per cent after 15 minutes of counting to about 9 per cent after an hour. One 15-minute reading corresponded to a water content of 90 per cent, a physically unrealistic estimate for this soil. Longer measurements reduced the uncertainty, and they also changed the answer. Averaging the one-hour estimates in the paper's Table 1 gives about 13 per cent before the rain and 24 per cent after it, well below the reported averages of 24 and 38 per cent. After a full hour, three of the four points showed a clearly lower gamma count after the rain, and the fourth had hardly changed.

Neither instrument detects water directly. The neutron sensor responds to hydrogen, which is also present in plants, organic matter and clay minerals, so it needs local calibration. The gamma-ray detector responds to potassium, so a recent application of potash fertiliser could affect the reading.

## Possibilities for Indian agriculture

What interests me particularly is how these methods would perform under Indian agricultural conditions.

Black cotton soils undergo considerable swelling and shrinkage between wet and dry seasons. During summer, deep cracks develop, altering the physical structure of the soil. In irrigated paddy fields, standing water introduces another difficulty in interpreting neutron measurements.

India's existing [COSMOS network](https://nora.nerc.ac.uk/id/eprint/518791), which includes [a sensor on black cotton soil in Pune](https://www.tropmet.res.in/~MOES/rac-2018/COSMOS_IITM_final.pdf), provides a useful starting point for investigating these questions. I would be interested in understanding whether combined gamma-ray and neutron measurements could help distinguish changes in soil water from changes in vegetation, surface water and soil structure.

For agricultural applications, detecting water is only the first step. The more difficult question is whether these measurements can tell us something useful about the water available to crops.

## Read the original

<div class="refs">

Gaspar, L., Franz, T. E. and Navas, A. (2025). Integrating Proximal Gamma Ray and Cosmic Ray Neutron Sensors to Assess Soil Moisture Dynamics in an Agricultural Field in Spain. Agriculture 15(10), 1074. Free to read: [doi.org/10.3390/agriculture15101074](https://doi.org/10.3390/agriculture15101074)

Köhli, M., Schrön, M., Zreda, M., Schmidt, U., Dietrich, P. and Zacharias, S. (2015). Footprint characteristics revised for field-scale soil moisture monitoring with cosmic-ray neutrons. Water Resources Research 51, 5772–5790. [doi.org/10.1002/2015WR017169](https://doi.org/10.1002/2015WR017169)

</div>
