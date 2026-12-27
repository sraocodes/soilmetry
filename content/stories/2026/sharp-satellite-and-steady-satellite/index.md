---
title: "How a coarse satellite and a sharp one can map soil together"
description: "One satellite judges the amount of water in soil fairly well but sees only large squares. Another sees single fields but cannot say how wet they are."
date: 2027-01-12T05:57:00+05:30
draft: false
subjects: ["seen-from-space"]
tags: ["SMAP", "Sentinel-1", "Radar", "Soil moisture maps"]
cover: "sharp-satellite-and-steady-satellite.svg"
share: "sharp-satellite-and-steady-satellite.png"
cover_alt: "Drawing of farmland from above. The left side shows a few large squares of plain colour, and the right side shows many small fields beside a river."
cover_caption: "The same land in coarse squares and in fine detail. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

A satellite map of soil moisture may give a single value for a square nine kilometres wide. Inside it there may be hundreds of fields, some irrigated and some dry. A fair average is of little use to a farmer there.

Other satellites show details only 10 to 20 metres across. They separate one field from the next, but are poor at saying how wet each one is.

## Two uses of microwaves

NASA's SMAP satellite now only receives. All ground gives off faint natural microwaves, which are weaker when the ground is wet. The signal is so weak that it has to be collected from a wide area. In return, it is linked fairly directly to the amount of water near the surface.

The European Sentinel-1 satellites send out microwaves and record the echo. This method, radar, gives a sharp picture. Wet soil usually returns a stronger echo, but so does a rough surface, and leaves add an echo of their own. One echo therefore cannot be read as an amount of water.

## A position between dry and wet

Yunjia Wang and colleagues [combined the two](https://doi.org/10.3390/rs18122045) for the Shandian River Basin in northern China, on squares of 100 metres. Their method, called change detection, compares each place with its own driest state.

The weakest echo from a spot over two years is taken to mark that state. A stronger echo then means wetter soil, provided that the roughness of the surface has hardly changed. The radar thus shows how far a spot has moved from dry towards wet, but not how much water either end contains.

SMAP supplies the two ends. For every large square, the researchers took values close to the driest and the wettest in about eight years.

{{< fig-sharp-satellite-and-steady-satellite >}}

## Leaves shorten the scale

A plant canopy weakens the radar waves on their way down and again on their way back. The same rain then causes a smaller change in echo over a green field than over a bare one. If this is ignored, the green field appears too dry.

The researchers therefore let the strongest expected echo depend on the greenness seen by another satellite. The greener the place, the smaller the change that counts as fully wet. This helped where the plant cover was moderate or dense, although results still became poorer as the cover increased.

## The meaning of 100 metres

The method was tested against sensors in the top five centimetres of soil, in the two years after those used to set up the radar scale. Its values were too low by about 6 percentage points on average, and the typical error that remained after correcting this offset was about 7 points. It was also tried, without new adjustment, in a similar dry region of Australia. Errors there were no larger, with some stations too wet and others too dry.

A small square on a map is no proof of accuracy at that size. A sensor represents one point, and the only independent comparison over a wide area came from one flight, which measured squares of one kilometre. All the small squares inside one large square share the same two limits, so a wet hollow cannot appear wetter than that upper limit.

Ploughing and harvesting change the roughness of a field within a day, and the radar may read this as a change in water.

I would therefore trust the pattern on such a map before its numbers. Which fields are close to their driest state is a question about position, and the radar observes that. The amount of water depends on limits borrowed from the coarse satellite. A few ground sensors in one area would show how far those limits can be believed.

## Read the original

<div class="refs">

Wang, Y., Sun, H., Pei, H., Gao, J., Xu, Z., Wang, Y. and Wu, D. (2026). A SMAP-Anchored Sentinel-1 Change Detection Method for 100 m Surface Soil Moisture Mapping with Vegetation-Conditioned Constraints. Remote Sensing 18(12), 2045. Free to read: [doi.org/10.3390/rs18122045](https://doi.org/10.3390/rs18122045)

</div>
