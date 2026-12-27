---
title: "Why climate models must be corrected with local records"
description: "Climate models describe large areas and carry regular errors. Long records from weather stations help to remove part of them."
date: 2027-01-03T05:56:00+05:30
draft: false
subjects: ["weather-and-climate"]
tags: ["Climate models", "Bias correction", "Weather stations", "Türkiye"]
cover: "correcting-a-climate-model.svg"
share: "correcting-a-climate-model.png"
cover_alt: "Drawing of a mountain landscape made of large square blocks on the left and with its true smooth outline on the right, where a white weather station stands."
cover_caption: "The same hills as large boxes and as a real landscape. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

A thermometer on a hilltop and another in the valley below can differ by several degrees on the same afternoon. A global climate model does not show this. It divides the Earth into large boxes and gives each box a single temperature, rainfall and soil moisture. A box can be about 250 kilometres wide and contain mountains, plains and several cities.

This creates two difficulties. The value for a box may not describe any real place inside it. The model may also have a bias, which is an error that tends to go in the same direction, such as being a little too warm in most years.

## A climate model does not follow the calendar

A long climate simulation cannot be compared with a weather station day by day, because it is not a weather forecast. The model produces weather that is physically possible, but its storms do not fall on the dates of the real ones.

What can be compared is the general pattern over many years, such as how often it rains and how hot the hottest days are. Suppose a station recorded an average of 18 °C over thirty years, and the model gives 16 °C for the same period. The simplest correction, called the delta method, adds 2 °C to every future temperature from the model.

## Matching values by their rank

One fixed amount is not enough when the error depends on the size of the value. Many models produce light rain on too many days and too little rain in the heaviest storms.

Quantile mapping deals with this by ranking. The model values for past years are sorted from lowest to highest, and so are the station values. Each model value is then replaced by the station value of the same rank. The wettest one per cent of model days receives the rainfall of the wettest one per cent at the station. The same replacements are then used for the future values. In the empirical version, the ranks are taken directly from the data and not from a smooth mathematical curve.

{{< fig-correcting-a-climate-model >}}

## Nine places in southeastern Türkiye

Pınar Spor and colleagues [compared these three methods](https://doi.org/10.3390/su18084014) for a semi-arid farming region on the upper Euphrates and Tigris rivers. The methods were tested at nine places, judged here by how well soil moisture agreed with local reference records.

The empirical version had the smallest average error at all nine, sometimes only slightly. At Şanlıurfa, where the delta method worked badly, the error fell by more than 40 per cent. When large errors were given extra weight, the delta method was slightly better at five of the nine places.

The team then mapped possible futures with one selected model. Compared with the average since 1963, warming up to 2050 generally stays below 1.5 °C if world emissions fall quickly. With very high emissions, warming passes 4 °C in some areas near the end of the century, and soil moisture generally declines. All of these values are simulated.

## The error of the past is used for the future

Every such correction assumes that the model will be wrong in the future in the same way as before. This is reasonable if the error comes from a mountain that is too low in the model, because the mountain will not change. It is less certain if the error depends on how dry the soil is, since the soil may become drier.

A sensible habit is to look at the results of several models, both before and after correction. If they all point the same way, the conclusion depends less on the choice of model or correction. If they disagree, a plan should allow for a range.

## Read the original

<div class="refs">

Spor, P., Aksoy, B., Atalay, C., Kartal, V. and Çıtakoğlu, H. (2026). Hydroclimatic Change Detection Based on Observations and Bias-Corrected CMIP6 Projections Under SSP Scenarios. Sustainability 18(8), 4014. Free to read: [doi.org/10.3390/su18084014](https://doi.org/10.3390/su18084014)

</div>
