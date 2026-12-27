---
title: "How a model and a measurement correct each other"
description: "A computer model and a satellite both make mistakes when they estimate soil moisture. Combined with care, they can be more accurate than either one."
date: 2027-01-10T05:59:00+05:30
draft: false
subjects: ["measuring-soil-water"]
tags: ["Data assimilation", "Models", "Satellites", "Soil moisture"]
cover: "combining-a-model-and-a-measurement.svg"
share: "combining-a-model-and-a-measurement.png"
cover_alt: "Drawing of a laptop on a table in a field. Its screen shows a layered soil column and a curve that jumps to blue points. On the right a satellite observes the wet surface of the soil."
cover_caption: "A calculation on the left, an observation on the right. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

Before satellite navigation, a ship's position was worked out from its speed, its direction and the time since the last known point. Small errors added up. When a lighthouse came into view, the navigator corrected the position and started again from there.

Soil moisture can be followed in a similar way. A computer model calculates how rain, evaporation and drainage change it from day to day, but its errors can grow. A satellite supplies a fresh observation, which is also imperfect. Joining the two is called data assimilation.

## Weighing two estimates by their errors

Suppose the model says that water fills 28 per cent of the soil volume, with a typical error of 4 percentage points. The satellite says 22 per cent, with a typical error of 2 points. A simple average, 25, would ignore that the satellite is more reliable.

The usual method gives each source a weight that depends on the square of its error. Here the satellite's error is half as large, so it receives four times the weight. The result is about 23 per cent. If the two errors are unrelated, the expected error falls to about 1.8 points, smaller than that of either source.

{{< fig-combining-a-model-and-a-measurement >}}

The corrected value becomes the starting point for the next calculation, so the next forecast begins closer to reality.

## Thirty versions of the same model

The model does not know its own error. One solution is to run many copies, each with slightly different moisture. Where the copies spread apart, the model is uncertain and the observation gets more influence. This is the idea behind the ensemble Kalman filter, named after the group of copies and the engineer Rudolf Kalman.

The copies also carry the correction downwards. Satellite signals describe mainly the uppermost soil. If copies that are wetter at the surface also tend to be wetter below, a surface observation can adjust the deeper layers.

## A dry spring in Yunnan

Xinlei He and colleagues [used 30 copies](https://doi.org/10.3390/rs18132248) of a land model in Yunnan Province, China, during the dry spring of 2024. The observations came from a detailed moisture map based on several satellites. Forty ground stations that had not been used to make the map served as the test.

At a depth of 10 centimetres, the model alone tended to be too wet, with a typical error of 7.5 percentage points. After assimilation the error was 3.7 points. The satellite map by itself had already reached about 3.5 points there. Near the surface, most of the improvement therefore came from the satellites. What the model added was the soil beneath. At 40 centimetres the combined error was 4.4 points.

## Smaller gains on salty farmland

In Inner Mongolia, Yule Sun and colleagues [corrected a soil water model](https://doi.org/10.3390/agriculture15121320) that had already been adjusted to local measurements. Its error in the upper 20 centimetres was only about 2 points. With satellite corrections, the model's forecasts improved to 1.7 points. Corrections from field measurements helped more, and the benefit became smaller with depth.

Together the two studies suggest something reasonable: a model that starts badly has more to gain.

## When both are wrong in the same direction

The method handles random errors well, but not shared ones. If both sources are too wet, their combination will be too wet as well, and it may look very certain. Only independent ground measurements would show this.

If the satellite repeatedly pushes the model towards wetter soil in one district during a dry month, chance is an unlikely reason. Perhaps farmers are irrigating there and the model has not been told. A long run of corrections in one direction can show what a model is missing.

## Read the original

<div class="refs">

He, X., Zhu, W., Liu, S., Xu, T., Wu, Z., Bateni, S. M., Hao, Z., Li, X., Wu, D. and Liang, H. (2026). Estimation of High-Resolution Multi-Layer Soil Moisture Using Land Data Assimilation and the Three-Cornered Hat Method. Remote Sensing 18(13), 2248. Free to read: [doi.org/10.3390/rs18132248](https://doi.org/10.3390/rs18132248)

Sun, Y., Liu, Q., Wang, C., Liu, Q. and Qu, Z. (2025). Improving Soil Moisture Estimation by Integrating Remote Sensing Data into HYDRUS-1D Using an Ensemble Kalman Filter Approach. Agriculture 15(12), 1320. Free to read: [doi.org/10.3390/agriculture15121320](https://doi.org/10.3390/agriculture15121320)

</div>
