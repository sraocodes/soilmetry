---
title: "How a growing crop hides the soil from radar"
description: "Radar can sense moisture through thin vegetation. As leaves fill the field, the echo from the soil becomes weaker and errors grow."
date: 2027-01-08T05:57:00+05:30
draft: false
subjects: ["seen-from-space"]
tags: ["Radar", "Crops", "Soil moisture", "Water cloud model"]
cover: "radar-through-a-crop.svg"
share: "radar-through-a-crop.png"
cover_alt: "Drawing of radar waves reaching a field. On the left they return strongly from open soil with small seedlings. On the right a dense crop of wheat weakens them before and after they reach the ground."
cover_caption: "Dense leaves weaken the echo from the soil. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

In early March, a field of winter wheat in northern China still shows bare earth between the rows. By May, a person standing at its edge sees only leaves. The soil is now covered by a layer that contains a good deal of water.

Radar satellites are often used to estimate soil moisture, partly because microwaves pass through cloud. They also pass through thin vegetation, but a crop does not stay thin.

## Two echoes in one number

A radar satellite sends microwaves towards the ground and measures how much comes back. This returning part is called backscatter. Wet soil sends back more than dry soil, because water responds strongly to the electric field of the waves.

Leaves and stems contain water too, so they produce an echo of their own. The satellite records only their sum for each small area of land. If that number increases, the soil may be wetter, or the crop may have grown.

## The crop as a cloud of droplets

A widely used method for separating the two parts is called the water cloud model. It treats the crop as an even cloud of small water droplets above the soil.

The cloud sends some of the waves straight back. It also weakens those that pass through, and the echo from the soil is weakened twice, once on the way down and once on the way up. The loss depends on the water in the leaves and stems. Each additional kilogram per square metre removes the same share of whatever is left.

The study described below used one set of values for its crops. By our own calculation from them, 1 kilogram of plant water per square metre lets about 79 per cent of the soil echo through. For 4 kilograms it is about 39 per cent.

If the amount of plant water is known, the calculation can be reversed. The echo of the crop is subtracted, and the remaining soil echo is scaled up to its full strength. Every error is scaled up with it.

## Fifty-three stations in the Haihe basin

Rencai Lin and colleagues [used this model](https://doi.org/10.3390/agriculture15050497) in the Haihe basin in northern China. They set up the relation between echo and moisture with 31 stations in one area. They then tested it with 22 stations in another. Plant water was not measured but estimated from how green the land appeared in light images.

{{< fig-radar-through-a-crop >}}

On cropland with little plant cover, the estimates explained about 92 per cent of the variation at the test stations. Where plants covered 60 to 75 per cent of the ground, this fell to 40 per cent. Above 75 per cent cover it was 36. The typical error grew from about 2 to 6 percentage points of moisture.

The authors recommend the model for cropland with cover up to 75 per cent. They also note that its accuracy already falls clearly above 60 per cent.

The calculation treated the roughness of the ground as constant. In a real field, ploughing or heavy rain can change it and so alter the echo.

## The season sets the limit

One consequence is that a radar map of moisture is not equally reliable all year. It is most useful after sowing and in early growth, when young plants have shallow roots and depend on the upper soil. Later, the same map may look just as detailed and say much less about the ground.

It would help if plant cover were always shown beside the moisture. Longer radar waves pass through leaves more easily and can extend the useful period. Over a closed crop, the echo of these shorter waves still has value, but it says more about the plants than about the soil.

## Read the original

<div class="refs">

Lin, R., Xu, X., Zhang, X., Hu, Z., Wang, G., Shi, Y., Zhao, X. and Sang, H. (2025). Surface Soil Moisture Estimation Taking into Account the Land Use and Fractional Vegetation Cover by Multi-Source Remote Sensing. Agriculture 15(5), 497. Free to read: [doi.org/10.3390/agriculture15050497](https://doi.org/10.3390/agriculture15050497)

</div>
