---
title: "How computers fill gaps in soil moisture records"
description: "Missing readings can be estimated from the readings around them. This works well in calm weather and is much harder when a storm falls into the gap."
date: 2027-01-14T05:58:00+05:30
draft: false
subjects: ["Measuring soil water"]
tags: ["Soil moisture", "Missing data", "Sensors", "Machine learning"]
cover: "filling-gaps-in-sensor-records.svg"
share: "filling-gaps-in-sensor-records.png"
cover_alt: "Drawing of six square trays of soil in a row, from pale and dry to dark and wet, with one empty dashed square where a tray is missing."
cover_caption: "Trays of one soil from dry to wet, with one missing. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

A sensor in the soil sends one reading every hour. During a storm the battery fails, and three days later the readings begin again. The soil is now wetter than before. When it became wet, and how wet it was at the peak, nobody recorded.

Such gaps are common in long records. Many calculations need a complete series, so the missing hours are filled with estimated values.

## Fast up, slow down

After rain, water runs into the larger pores within hours, and moisture rises steeply. It leaves much more slowly, by draining downwards, evaporating and passing through plants. A graph of soil moisture therefore has a steep front and a long, gentle slope behind it.

In dry weather, a straight line across a gap of some hours is often good enough, because little changes. Across a storm the same line fails. It joins the last value before the gap to the first value after it, and the peak between them disappears.

{{< fig-filling-gaps-in-sensor-records >}}

## Learning the shape of a wetting

Zhe Liu and colleagues [trained a computer program](https://doi.org/10.3390/agriculture16030354) on records from Baltimore in the United States, measured at five depths. They took complete weeks, each with one wetting, and deliberately removed 84 hours around it. Every estimate could then be checked against the true readings.

The method is called a diffusion model. It begins with random noise in the gap and removes the noise in many small steps, while the real readings on both sides stay fixed. Before it saw field data, the program practised on artificial curves with a quick rise and a slow fall.

On average, the straight line was wrong by 1.6 percentage points of water content and the program by 1.3. But the line put the wettest moment about 33 hours away from the true time, and the program only about 2 hours away. A good average can hide a missed storm.

The program had an advantage. It was told when each wetting began, and there was only one in each week. A real gap in which nobody knows whether it rained is harder.

## Pictures from between two photographs

The same idea can be used with images. Soil becomes darker as it gets wetter, partly because films of water send less of the light back. Eunji Jung and colleagues in South Korea [photographed one silty soil](https://doi.org/10.3390/agriculture15171812) at twelve water contents, from about 4 to 20 per cent by weight. From the colours of two neighbouring photographs they calculated a picture for the moisture in between.

As a test, they rebuilt photographs they already had, using only the neighbours on either side. The red and green parts of the colour agreed quite well, and the blue part less well. The new pixels are drawn at random from the expected range of colours, so the picture has the right mixture of shades but no real clods or cracks. The authors regard the method as an addition to measurement, not a replacement.

## What a filled value cannot prove

Filling works when the missing part resembles something already seen. A program trained on ordinary wettings will draw an ordinary wetting. It cannot know that a pipe burst that night, or that a new crack carried water past the sensor.

For this reason I would mark every filled value. Marked values are useful for estimating a monthly average or drawing a continuous graph. They should not be used to show that a storm wetted the soil, or to test another model, because then one estimate is only being compared with another.

A rain gauge with its own battery is a useful companion to a soil sensor. It can say whether there was a storm to look for.

## Read the original

<div class="refs">

Liu, Z., Yang, F., Li, X., Zheng, E., Zhao, D. and Wang, Z. (2026). HyDSoil: A Hybrid Diffusion Model for Event-Centered Block Gaps in Multivariate Soil Moisture Time Series. Agriculture 16(3), 354. Free to read: [doi.org/10.3390/agriculture16030354](https://doi.org/10.3390/agriculture16030354)

Jung, E., Kim, D., Song, J. and Park, J. (2025). Image-Based Interpolation of Soil Surface Imagery for Estimating Soil Water Content. Agriculture 15(17), 1812. Free to read: [doi.org/10.3390/agriculture15171812](https://doi.org/10.3390/agriculture15171812)

</div>
