---
title: "How many measurements does a lawn need?"
description: "Researchers pushed a probe into two sports fields at about a hundred points each, then asked how many of those points they could have left out."
date: 2026-12-30T05:57:00+05:30
draft: false
subjects: ["measuring-soil-water"]
tags: ["Sampling","Irrigation","Sports turf","Maps"]
cover: "measurements-for-a-lawn.svg"
share: "measurements-for-a-lawn.png"
cover_alt: "Drawing of a sports field seen from above, with darker and paler patches of grass and small measuring flags spread across it."
cover_caption: "A sports field with uneven soil moisture. Drawing: SOILMETRY"
linkedin_post: ""
---

A sports field looks like the simplest piece of land imaginable. It is flat or nearly so, it carries one kind of grass, and it is watered by a planned system. Yet the soil beneath it is not equally wet.

At Brigham Young University in Utah, Ruth Kerry and colleagues [measured two such fields](https://doi.org/10.3390/agronomy16080794) in detail. On several dates they pushed a probe with 6-centimetre pins into the turf at 101 points in one field and 103 in the other. They then used the data to answer a practical question. If a groundskeeper wants a reliable moisture map, how many measurements are enough?

## Why a lawn is uneven

Some of the causes were natural. Water moves down slopes, and a surface facing the afternoon sun dries sooner. Others came from people. Play was concentrated near a building, a car park and an equipment shed, and those areas probably had more compacted soil. Pipes in tunnels below one field warmed the ground, melted the snow early and left the soil above them drier. Water from neighbouring sprinklers overlapped in places.

These influences form patches, and patches are what make sampling possible. Two points one metre apart usually have similar moisture, so measuring both adds little. Two points in different patches tell us much more. Every extra measurement helps, but each one tends to help less than the last.

{{< fig-lawn-samples >}}

## Borrowing the pattern from a photograph

The team did not rely on the probe alone. Aerial images show where grass is dark and healthy or pale and thin, and height maps show where water should collect. These sources cover every square metre, but they do not give soil moisture in proper units.

The first method was a machine-learning technique called a random forest. It searches the measurements for relationships between moisture and everything visible in the images. The authors concluded that 40 to 60 points were enough on most dates in one field, and 25 to 30 in the other.

The second method was simpler. It takes the pattern directly from the images and uses the probe only to set the scale: the average moisture and how much it varies. About 15 points were enough on most dates.

## The price of simplicity

The simple method works because it assumes more. It takes for granted that the pattern in the images is the pattern of moisture. Someone must also know whether dark grass means wet soil or dry soil in that field. If the assumption is wrong, the map will be wrong in a neat and convincing way. A random forest needs more data because it has to discover the relationship for itself.

Neither method worked equally well on every date. Both were also judged against maps that had been filled in between the measurements, and not against fresh readings. For the random forest, even the sample points were drawn from those maps. This is a gentler test than returning to the field and measuring somewhere new.

## No single number

It would be convenient to conclude that a lawn needs 15 measurements. The two fields show why that would be a mistake. They lie in the same town, under the same weather, with the same grass, and they needed different numbers.

The number depends on how many patches there are, how sharply they differ and what else is known about the land. A sensible first step is to look at an aerial photograph before buying any sensors. If the image shows four distinct areas, one sensor in the middle of the field will miss most of the story, however accurate it may be.

## Read the original

<div class="refs">

Kerry, R., Hammari, E., Ingram, B., Sanders, K., Hansen, N. and Hopkins, B. (2026). Investigation of Sample Numbers Needed to Map Spatial Changes in Soil Moisture Using Random Forests and Z-Score Calibration for Precision Irrigation of Turfgrass. Agronomy 16(8), 794. Free to read: [doi.org/10.3390/agronomy16080794](https://doi.org/10.3390/agronomy16080794)

</div>
