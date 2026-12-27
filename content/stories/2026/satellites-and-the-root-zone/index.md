---
title: "How satellites estimate water they cannot see"
description: "A soil moisture satellite senses only the top few centimetres, yet its maps describe a metre of soil. The rest is calculated, and in Argentina it was put to the test."
date: 2026-12-29T05:56:00+05:30
draft: false
subjects: ["seen-from-space"]
tags: ["Satellites","Root zone","Models","SMAP"]
cover: "satellites-and-the-root-zone.svg"
share: "satellites-and-the-root-zone.png"
cover_alt: "Drawing of a satellite above a green field, with a thin bright layer at the soil surface and deep roots reaching into darker soil below."
cover_caption: "Sensing the surface, estimating the rest. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

A maize plant can draw water from a metre below the ground. The satellites that measure soil moisture receive a signal from only about the top 5 centimetres. Maps of moisture in the whole root zone nevertheless exist, and they are updated every few hours for almost the entire world.

They are possible because most of the root zone is calculated and not observed.

## Filling in the depth

NASA's SMAP satellite measures weak microwaves given off naturally by the ground. Wet soil gives off less than dry soil, so the strength of the signal indicates moisture near the surface.

To go deeper, scientists use a computer model of the land. It receives rainfall, sunshine, temperature and the properties of the soil. Hour by hour it calculates how much water enters, how much evaporates and how much moves down. Whenever the satellite passes, its observation is compared with the model, and the model is nudged towards it.

{{< fig-root-zone-model >}}

The surface part of the finished map is therefore closely tied to observation. The deeper part depends much more on the model being right.

## A test in the Pampas

María Florencia Degano and colleagues [compared the product](https://doi.org/10.3390/hydrology13060146) with instruments in crop fields near Tandil, in the Argentine Pampas. They tested two versions, in normal to wet periods and in dry ones.

Near the surface, the satellite product followed the ups and downs of the field sensors moderately well. It also tended to read too wet, especially in dry periods. In the root zone the agreement was weaker, especially in wetter periods. The calculated moisture stayed within a narrow range, while the real soil varied more.

## Why the deeper soil is difficult

Soils in that region often have a layer rich in clay below the surface. Water moves through it slowly, may collect above it, and is held strongly within it. A model that works with broad averages of soil properties will tend to smooth out such details.

The scale is also very different. One value in the satellite product describes a square about 9 kilometres wide. An instrument describes the soil around its probe. Even a perfect map would not match a single point exactly.

There is a further difficulty with this comparison. The product describes the upper metre, while the field measurements did not reach that deep. Some of the disagreement may come from this. The test also relied on two stations, which is too few to judge the product for the Pampas as a whole, and certainly not for the world.

## How to use such a map

None of this makes the product useless. For seeing whether a large region is becoming drier than usual, a smooth estimate can be very helpful. It is less suitable for deciding whether one farmer should irrigate on Tuesday.

The distinction between sensed and calculated is rarely visible on a colourful map. It is worth looking for, because the two kinds of information fail in different ways. An observation may be noisy. A model may be smooth, plausible and wrong for months in the same direction.

A few well-placed instruments in the ground remain valuable for this reason. They cover very little land, but they can show where the calculation has drifted away from the soil.

## Read the original

<div class="refs">

Degano, M. F., Beninato, S., Pasapera, J., Holzman, M. E. and Rivas, R. E. (2026). Evaluation of SMAP Level 4 Versions 7 and 8 Soil Moisture Data in Rain-Fed Argentine Pampas Crops. Hydrology 13(6), 146. Free to read: [doi.org/10.3390/hydrology13060146](https://doi.org/10.3390/hydrology13060146)

</div>
