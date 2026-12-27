---
title: "Estimating the water a coffee hillside loses under cloud"
description: "Water vapour leaving a crop cannot be photographed, and clouds hide the clues that satellites normally use. In the hills of southeastern Brazil, radar was used to help fill the gaps."
date: 2027-01-03T05:58:00+05:30
draft: false
subjects: ["seen-from-space"]
tags: ["Evapotranspiration", "Radar", "Coffee", "Brazil"]
cover: "measuring-water-use-under-clouds.svg"
share: "measuring-water-use-under-clouds.png"
cover_alt: "Drawing of a satellite sending a radar beam through a bank of cloud to rows of coffee bushes on a hillside."
cover_caption: "Radar waves pass through cloud. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

Water leaves a coffee hillside all day without being seen. Part of it evaporates from the soil. Another part is taken up by roots and escapes through tiny openings in the leaves. Together these losses are called evapotranspiration, and their size shows how much water a crop is using.

In the hills of southeastern Brazil, most of the rain falls between October and March. In those months clouds often cover the coffee.

## Evaporation leaves a mark in temperature

Turning liquid water into vapour takes a large amount of energy. Under the same sunshine, a surface that loses water freely therefore stays cooler than a dry one. Many satellite methods use this. They measure the warmth of the land and the greenness of its plants, and from these they calculate the water loss.

Both clues travel to the satellite as visible or infrared light, and neither can pass through thick cloud. Greenness can also mislead, because a plant short of water closes its leaf openings long before it turns yellow.

## Echoes from branches and leaves

Radar works differently. The satellite sends out its own microwaves, with a wavelength of a few centimetres, and records the echo. Such waves pass through cloud by day and by night.

Water in leaves and branches makes the echo stronger. The tangle of a canopy also changes the polarisation of part of the wave, which is the direction in which it vibrates. The echo thus carries information about the structure and moisture of the bushes. It does not contain a direct measurement of evaporation, and a link between the two has to be found from data.

## Filling the empty dates

Gustavo Klinke Neto and colleagues [looked for such a link](https://doi.org/10.3390/su18136473) in the coffee area of Caconde, São Paulo State. Records from 2015 to 2025 were divided into 251 periods.

{{< fig-measuring-water-use-under-clouds >}}

The standard satellite map of evapotranspiration was missing in more than half of them. The authors relate this to cloud and to quality checks that reject rugged land. Radar was nearly always available.

They then built a simple equation, a weighted sum of four quantities. Two describe the radar echo. The others are surface temperature and soil moisture, taken from other satellite products. The result is a map with squares of 100 metres, against 500 in the standard map.

## One estimate checked against another

For periods left out of the fitting, the equation typically differed from the standard satellite map by 2.9 millimetres in eight days. This is about 12 per cent of the average loss. The standard map is itself a calculation, however, and the area has no public ground measurements of evapotranspiration to test either of them. The 12 per cent describes how well two estimates agree. The distance from the true value is unknown.

Clouds remain part of the problem. The equation still needs surface temperature, which was missing in 31 per cent of periods. The test could use only the 111 periods in which every measurement existed. The cloudiest times, for which the method is most wanted, are therefore the least tested.

## What a single hillside could settle

The finer detail also needs checking. Within a 500-metre square, only the radar can separate one slope from its neighbour, because the other inputs are coarser still. Whether those differences are real could be tested on one instrumented hillside. Measuring rain, stream flow and soil water for a full rainy season would give an independent estimate of the water lost.

Until then, I would use such a map to compare a hillside with itself in other years. A constant error largely cancels in that comparison. It does not cancel when a farmer asks how many millimetres to supply this week.

## Read the original

<div class="refs">

Klinke Neto, G., Oliveira, A. H., Bolfe, É. L., Bergier, I. and Goulart, A. J. H. (2026). Cloud-Based Fusion of Sentinel-1 Radar, MODIS and Soil Moisture Data for Resolution-Refined Evapotranspiration Mapping in Mountain Coffee Systems. Sustainability 18(13), 6473. Free to read: [doi.org/10.3390/su18136473](https://doi.org/10.3390/su18136473)

</div>
