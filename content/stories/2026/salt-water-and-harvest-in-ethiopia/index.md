---
title: "Salt, harvests and how to read a near-perfect score"
description: "In irrigated fields of southern Ethiopia, saltier soil went with poorer harvests. A computer model matched the cotton figures almost exactly, which needs an explanation."
date: 2027-01-01T05:58:00+05:30
draft: false
subjects: ["life-food-and-health"]
tags: ["Salinity", "Nitrogen", "Machine learning", "Ethiopia"]
cover: "salt-water-and-harvest-in-ethiopia.svg"
share: "salt-water-and-harvest-in-ethiopia.png"
cover_alt: "Drawing of an irrigated field in dry country, with a water channel, banana plants on the left and a bare patch with a white crust of salt on the right."
cover_caption: "An irrigated field with a salt crust. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

In dry regions, an irrigated field sometimes develops a white crust. The crust is salt. It arrived dissolved in the water, or it was already in the ground. Water evaporates or passes through plants, and most of the salt stays behind. Where rain and drainage are too weak to wash it down, it builds up from year to year.

## Why salt, water and nitrogen act together

Salt makes it harder for roots to take up water, but this is only part of the damage. Much of the nitrogen that crops need enters the root as nitrate, a particle with a negative charge. Chloride from salt carries the same charge and can compete with it at the root surface.

Sodium, another part of common salt, can push clay particles apart, so that pores clog and water enters slowly. Nitrate also needs moist soil to travel to the root. A poor harvest in salty ground may therefore reflect several problems at once.

## The fields around Sille

Gezimu Gelu Otoro and Katsuaki Komai [examined these three factors](https://doi.org/10.3390/agriculture15222378) in the Sille irrigation scheme in southern Ethiopia. Rainfall there is below 850 millimetres a year, and farmers grow bananas, cotton and maize. In October 2023 the researchers took soil samples and measured harvests in farmers' fields. Satellite images helped them to estimate conditions at many more points.

Harvests varied widely. Values for cotton lay between 0.14 and 2.05 tonnes per hectare. Saltier places tended to have smaller harvests of all three crops, while places with more moisture and nitrate tended to do better.

The researchers then trained computer models to calculate the harvest from salt, moisture and nitrate. For each crop, the salt value had the largest influence on the calculated result. This shows what the models relied on. It does not prove that salt caused the whole difference.

## What a score of 0.998 means

Such models are often judged by a number called R². A value of 1 means that every calculated harvest equals the recorded one. For cotton, one type of model reached 0.998. For maize it reached about 0.79.

Real harvests also depend on seed, pests, weeds and sowing dates, and none of these was in the data. A score so close to 1 therefore calls for an explanation, perhaps in how the data were prepared.

{{< fig-salt-water-and-harvest-in-ethiopia >}}

The additional points were filled in with relationships between field measurements and satellite images. When harvest and soil values are both derived in this way, a model may partly learn the rule that produced them. One fifth of the points was kept for testing, but these came from the same area and season.

## Greenness on both sides

At the additional points, nitrate was estimated from how green the plants appeared from above. Greener crops usually yield more, so some link between nitrate and harvest is built in from the beginning.

The satellite index for salt needs similar care. It used the same red and near-infrared light as the greenness index, with the order reversed. A pale patch may be salty, or it may have few plants for another reason. Salt measured directly in 45 soil samples is firmer evidence.

The authors say that their data cover a limited area and time, and that organic matter and phosphate were left out. Their main finding agrees with long experience of salty land.

A harder test would leave out a whole village. The scheme serves three, so a model could be trained in two and compared with harvests weighed in the third. The score would probably be lower but more useful. In the field, drainage deserves attention as well, because extra water can only wash salt away if it has somewhere to go.

## Read the original

<div class="refs">

Otoro, G. G. and Komai, K. (2025). Integration of Machine Learning and Remote Sensing to Evaluate the Effects of Soil Salinity, Nitrate, and Moisture on Crop Yields and Economic Returns in the Semi-Arid Region of Ethiopia. Agriculture 15(22), 2378. Free to read: [doi.org/10.3390/agriculture15222378](https://doi.org/10.3390/agriculture15222378)

</div>
