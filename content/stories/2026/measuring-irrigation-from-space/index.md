---
title: "How satellites can estimate irrigation"
description: "If soil becomes wetter and it has not rained, someone has probably watered it. Turning that simple idea into a reliable figure is harder than it sounds."
date: 2026-12-27T00:28:00+05:30
draft: false
subjects: ["seen-from-space"]
tags: ["Irrigation","Satellites","Water management","Soil moisture"]
cover: "measuring-irrigation-from-space.svg"
share: "measuring-irrigation-from-space.png"
cover_alt: "Drawing of a satellite above fields, some dark and wet with sprinklers running and others pale and dry, under a clear sky."
cover_caption: "Irrigated fields become wetter without rain. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

Agriculture uses more fresh water than any other human activity, yet in many regions nobody knows exactly how much. Wells are often unmetered, and canals lose water on the way to the field. Official figures frequently rest on estimates.

Satellites offer another possibility. If the soil becomes wetter and there has been no rain, irrigation is a likely cause. Liming Zhu and colleagues [applied this reasoning](https://doi.org/10.3390/agriculture13091709) to Henan Province, one of the main farming regions of China.

## From wetness to water applied

The researchers used measurements from SMAP, a NASA satellite that detects natural microwave radiation from the ground. Wet soil emits less of it than dry soil, which allows moisture near the surface to be estimated.

An increase in soil moisture is not yet a volume of water. Some of the applied water drains below the layer that the satellite can sense, and some evaporates. The team used a water balance, which works like a household account. If one knows how much the store has increased and how much has been lost, one can calculate how much must have come in.

This gives the total water entering the soil. Subtracting the measured rainfall should leave the irrigation.

## The problem of false signals

In practice, a small increase may be nothing more than measurement noise. Rain may also have fallen between rain gauges, or been recorded on the wrong day. If every unexplained increase is counted as irrigation, these errors accumulate, because increases are added and decreases are ignored.

The researchers therefore kept only those increases that were large enough to be convincing. For comparison, they also made the calculation with every increase included.

{{< fig-irrigation-estimates >}}

Counting everything gave 72 per cent more than the official figure in 2016 and 85 per cent more in 2017. Using only clear signals gave 48 per cent less in 2016 and 35 per cent less in 2017. Light irrigation was being discarded along with the noise.

The filtered method came closer in both years, and it reproduced the expected pattern, with more irrigation in the drier north of the province than in the wetter south. It was nevertheless far from exact.

## What such estimates are good for

The two results show a choice that occurs in many kinds of detection. A sensitive test finds nearly everything but raises false alarms. A strict test avoids false alarms but misses real cases. There is no setting that removes both errors. Better data are needed for that.

One limitation is the size of the area seen. SMAP averages over tens of kilometres, so a watered field is mixed with its dry neighbours. The method also does not work for flooded rice, where the soil is already saturated and cannot become wetter. The area with extensive rice was left out.

The official statistics are not a perfect reference either. They are themselves estimates, and the difference between the two should not all be attributed to the satellite.

For India, where a large part of irrigation is pumped from millions of private wells, measuring every pump is unrealistic. Satellite estimates of this quality could not be used to charge an individual farmer. They could show whether irrigation in a district is rising or falling over the years, provided that the same method is used throughout. A consistent error does less harm to a trend than to a total, and the trend is often what a groundwater manager most needs to know.

## Read the original

<div class="refs">

Zhu, L., Wu, H., Li, M., Dou, C. and Zhu, A.-X. (2023). Estimation of Irrigation Water Use by Using Irrigation Signals from SMAP Soil Moisture Data. Agriculture 13(9), 1709. Free to read: [doi.org/10.3390/agriculture13091709](https://doi.org/10.3390/agriculture13091709)

</div>
