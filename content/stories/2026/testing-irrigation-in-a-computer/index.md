---
title: "Trying out irrigation plans in a computer first"
description: "A crop model can compare many plans for water and fertiliser without planting a seed. The best plan on the screen may still be too close to the others to call a winner."
date: 2027-01-11T05:57:00+05:30
draft: false
subjects: ["life-food-and-health"]
tags: ["Irrigation", "Computer models", "Maize", "Wheat"]
cover: "testing-irrigation-in-a-computer.svg"
share: "testing-irrigation-in-a-computer.png"
cover_alt: "Drawing of a computer screen showing a grid of small field plots in different greens, on a desk beside a window that looks out on a real maize field."
cover_caption: "Many virtual plots on a screen, and one real field outside. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

A field experiment is slow. To compare 25 combinations of water and fertiliser, researchers would need 25 sets of plots, each repeated several times. The answer would take a whole season and describe only that season's weather.

A crop model can make the comparison in very little time. The difficulty is knowing how far to trust it.

## A daily account of water

A crop model is a set of equations that follows a field one day at a time. It adds rain and irrigation to the water in the soil. It subtracts what the crop uses, what evaporates and what drains away. From the water, nitrogen, light and temperature, it calculates how much the plants grow.

Some values in the equations are hard to measure, such as how quickly one variety fills its grain. Researchers adjust them until the model agrees with a real crop. This step is called calibration. The next step, validation, compares the model with measurements that were not used in the adjustment.

## From six real combinations to 25 virtual ones

Rui Ma and colleagues [worked in this way with silage maize](https://doi.org/10.3390/agriculture16121271), which is harvested whole as animal feed. Their site was in the Hexi region of north-west China, where farming depends on irrigation. They calibrated a model on six combinations of water and nitrogen grown in 2022. They validated it on the same six combinations in 2023.

The model then simulated 25 plans. Water and nitrogen each ranged from 20 per cent below a reference plan to 20 per cent above it. Extra water did not increase the simulated growth. Extra nitrogen helped at first, and then the gain levelled off.

{{< fig-testing-irrigation-in-a-computer >}}

## A gap smaller than the error

With the weather of 2023, the best plan produced 0.19 tonnes more dry matter per hectare than the reference, out of about 26. When the model was compared with real plots in that year, its typical error was 0.80 tonnes. With the weather of 2022 the gain was larger, about half a tonne, but the model had been adjusted to that year.

Two plans in one model share part of the error, so their difference may be more reliable than either result alone. Even so, such a small gap is weak evidence for a winner.

The authors looked for plans that did well in both years and stayed close to the reference. Their suggested range was the reference amount of water or 10 per cent less, with the same nitrogen or 10 per cent more. The lower amount of water was below anything tested in their plots, so it still needs a trial.

## What one wet season cannot show

Xu Liu and colleagues [used models to search for watering rules](https://doi.org/10.3390/agriculture16070806) for winter wheat in Shandong, eastern China. A rule states how dry the soil may become before irrigation starts, and how much water to give. Their preferred plan used two irrigations, 75 millimetres in total.

The models were adjusted on one irrigation system and checked on another beside it, in the same wet season. This does not show how they would perform in a dry year, as the authors point out. In a wet year, rain may hide mistakes in how the model handles drought.

## Choosing what to try outside

A model seems most useful for removing poor plans, so that two or three good ones can be tested on real land. If several plans give nearly the same harvest, the one that saves water or fertiliser can be tried first.

The same plans could also be run with the weather of twenty or thirty past years. The best choice might be the one that still gives an acceptable harvest in the driest year.

## Read the original

<div class="refs">

Ma, R., Liu, Q., Li, G., Wang, J., Ma, X. and Liu, J. (2026). Simulation of Silage Maize Dry Matter and Mean 0–30 cm Soil Moisture at Maturity Using the Root Zone Water Quality Model 2 (RZWQM2) for Irrigation–Nitrogen Management in the Hexi Irrigation District. Agriculture 16(12), 1271. Free to read: [doi.org/10.3390/agriculture16121271](https://doi.org/10.3390/agriculture16121271)

Liu, X., Liu, Z., Tang, W., An, Z., Liang, J., Chen, Y., Miao, Y., Zha, H. and Kusnierek, K. (2026). Optimized Decision Model for Soil-Moisture Control Lower Limits and Evapotranspiration-Based Irrigation Replenishment Ratios Based on AquaCrop-OSPy, PyFAO56, and NSGA-II and Its Application. Agriculture 16(7), 806. Free to read: [doi.org/10.3390/agriculture16070806](https://doi.org/10.3390/agriculture16070806)

</div>
