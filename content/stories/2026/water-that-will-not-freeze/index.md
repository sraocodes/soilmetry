---
title: "Why some water in soil stays liquid below zero"
description: "A pond freezes at zero degrees, but part of the water in soil stays liquid in much colder ground. In cold, dry regions, calculations of soil moisture depend on it."
date: 2026-12-31T05:57:00+05:30
draft: false
subjects: ["how-soil-works"]
tags: ["Frozen soil", "Soil models", "Cold regions", "Rivers"]
cover: "water-that-will-not-freeze.svg"
share: "water-that-will-not-freeze.png"
cover_alt: "Drawing of a close view of soil in winter. Brown grains are wrapped in thin blue films of water, and pale ice with white crystals fills the spaces between them."
cover_caption: "Films of liquid water between soil grains and ice. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

A pond begins to freeze at about 0 °C. A field beside it behaves differently. When the soil has cooled to minus 5 °C, some of its water is ice, but some is still liquid. In clay, the liquid part can be considerable.

This matters in cold, dry regions. Liquid water can still move and evaporate, while ice stays where it is and blocks the way for other water.

## Held too tightly to become a crystal

To form ice, water molecules must join the regular pattern of a crystal. Molecules close to a soil grain are attracted by its mineral surface and held in a very thin film. While they are held in this way they do not join a crystal so easily, and a lower temperature is needed. The same is true of water in extremely narrow pores. Dissolved salts lower the freezing temperature further.

Water in the wide pores freezes first. As the ground becomes colder, ice enters smaller pores and the films grow thinner. Soil therefore has a freezing curve, which gives the amount of liquid water at each temperature. Clay has far more surface than sand, so it keeps more water liquid in the same cold.

Scientists who model the land often call this supercooled water. A supercooled droplet in a cloud freezes as soon as something starts a crystal. The film around a grain is different. It is stable, and it can remain liquid beside ice as long as the temperature stays the same.

## The same basin calculated 17,280 times

Yuanhong You and colleagues [examined this problem](https://doi.org/10.3390/agriculture15212286) in the basin of the Heihe, a river in northwestern China. It rises in high mountains, passes irrigated farmland and ends in desert.

They used a land surface model, a program that calculates how heat and water move between the ground and the air. For many processes nobody knows one correct rule, so the program offers several. The team chose ten processes and ran every combination of rules, which gave 17,280 simulations for each of three sites. They compared the results with one year of measured moisture in the top 10 centimetres of soil.

{{< fig-water-that-will-not-freeze >}}

For the amount of water that stays liquid in frozen soil, the program offers two rules. At the mountain meadow and at the farmland, the choice between them caused about half of the disagreement between simulations. In the desert it caused only about 5 per cent. There, the rule for how a dry surface slows evaporation was the most important.

## A rule that fits one site and not the next

One rule leaves more liquid water than the other. It gave better results at the mountain meadow, while the other rule was better at the farmland. The authors suggest that the farmland, which lies fallow without irrigation in winter, has little water left to stay liquid.

The percentages in the chart show where the simulations disagree with each other. They do not say how much unfrozen water the soil contained. Each landscape was represented by a single site. Below about 40 centimetres the standard version of the model did not follow the measured changes well, so the comparison of rules was limited to the surface layer.

## Reading a sensor in January

Most electronic moisture sensors respond strongly to liquid water and only weakly to ice. When the ground freezes, the reading falls although no water has left. In spring it can rise again without any rain.

A thermometer beside the sensor removes much of the doubt. Together, the two records show how much water stays liquid at each temperature in that particular soil. A few winters of such data from more places would give modellers a physical reason for choosing one rule.

## Read the original

<div class="refs">

You, Y., Lu, Y., Wang, Y., Zhou, H., Hao, Y., Chen, W. and Wang, Z. (2025). Sensitivity of Soil Moisture Simulations to Noah-MP Parameterization Schemes in a Semi-Arid Inland River Basin, China. Agriculture 15(21), 2286. Free to read: [doi.org/10.3390/agriculture15212286](https://doi.org/10.3390/agriculture15212286)

</div>
