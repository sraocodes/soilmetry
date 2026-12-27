---
title: "Finding dry fields by their warmth"
description: "Dry ground heats up more than wet ground in the sun. Together with the greenness of the crop, that warmth can show which fields are short of water."
date: 2027-01-14T05:55:00+05:30
draft: false
subjects: ["seen-from-space"]
tags: ["Surface temperature", "Vegetation index", "Irrigation", "Landsat"]
cover: "hot-fields-and-dry-fields.svg"
share: "hot-fields-and-dry-fields.png"
cover_alt: "Drawing of farmland seen from above, with some fields in warm orange, others in cool blue or green, and a canal running between them."
cover_caption: "Warm and cool fields beside an irrigation canal. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

On a sunny afternoon, dry sand can be too hot to walk on barefoot, while wet sand a few steps away feels cool. Both receive the same sunlight. The difference lies in what happens to the energy.

In wet sand, much of it is spent on evaporation, the change of water from liquid to vapour. That energy leaves with the vapour and does not warm the ground. A field behaves in the same way. A satellite that measures heat radiation can detect the result from space.

## Why warmth alone is not enough

Plants complicate the picture. Leaves release water vapour through tiny pores, a process called transpiration, and this cools them. A field with a dense crop can be cool although its surface soil is dry, because the roots draw water from deeper down. A cool field may therefore be wet, or green, or both.

Greenness must be measured as well. Healthy leaves absorb red light and reflect near-infrared light, which our eyes cannot see. Comparing the two gives a vegetation index, a number that rises as leaves cover more of the ground. Warmth can then be compared between fields that are equally green.

## A scale from the coolest to the warmest

Each point of a satellite image now has two values, greenness and surface temperature. On a graph, the points fill a shape like a triangle or a sloping band. Its upper side, called the dry edge, joins the warmest points at every level of greenness. The lower side, the wet edge, joins the coolest.

{{< fig-hot-fields-and-dry-fields >}}

Suppose that among bare fields the warmest is at 45 degrees Celsius and the coolest at 25. A bare field at 35 degrees lies halfway between them. This position is called the temperature vegetation dryness index. It runs from 0 at the wet edge to 1 at the dry edge.

## Irrigated fields that bend the edge

Feng Miao and colleagues [applied this idea](https://doi.org/10.3390/agriculture16050590) to a large irrigation district in Inner Mongolia, in northern China, where maize and sunflowers are grown. They used 12 Landsat images from the months of May to September in three different years.

In May, water had been let onto some fields before a crop covered them. These fields were bare and also cool, so the barest part of the dry edge no longer followed a straight line. The authors fitted the line only where it was straight. For the barest ground they used a single maximum temperature.

Growing crops changed the picture again. In an image from mid June, about 77 per cent of the farmland had a surface between 37 and 47 degrees. In one from late July of another year the share was 11 per cent. The air is warmer in July, but by then a dense crop was cooling the fields.

The researchers also compared the index with soil samples from the upper 20 centimetres. On the best of five dates, it accounted for about 81 per cent of the differences in moisture. The match was weaker on the other dates.

## A ranking of fields

The index ranks the fields within one image. It does not say how much water they contain. If rain has wetted every field, the least wet of them is still placed near the dry edge. Values from two dates are hard to compare without soil samples. Clouds also hide the ground, so a clear day is needed.

A ranking can still help someone who distributes irrigation water. When water is limited, the practical question is often which fields should receive it first. A warm field beside a cool one with the same crop deserves a visit. The visit remains necessary, because disease can also reduce transpiration and make a crop warmer.

## Read the original

<div class="refs">

Miao, F., Bai, Y. and Li, S. (2026). Synergistic Dynamic Optimization of Dry-Wet Edges in NDVI-LST/EVI-LST Feature Spaces and Surface Soil Moisture Monitoring Based on TVDI Crop Growth Periods in the Hetao Irrigation District. Agriculture 16(5), 590. Free to read: [doi.org/10.3390/agriculture16050590](https://doi.org/10.3390/agriculture16050590)

</div>
