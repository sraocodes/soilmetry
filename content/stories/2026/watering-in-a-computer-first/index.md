---
title: "How a computer model follows water through soil"
description: "Growers can test a watering plan on a computer before opening the tap. Strawberries in China and maize in Hungary show where such a model does well and where it goes wrong."
date: 2027-01-15T05:55:00+05:30
draft: false
subjects: ["how-soil-works"]
tags: ["Soil models", "Irrigation", "Strawberries", "Maize"]
cover: "watering-in-a-computer-first.svg"
share: "watering-in-a-computer-first.png"
cover_alt: "Drawing of a strawberry trough in a greenhouse, cut open to show the soil as square cells that turn from brown to blue near four drip emitters."
cover_caption: "A trough of soil as a model sees it, in small cells. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

A grower who waters strawberries in a trough sees the surface of the soil and, if too much is given, the drops that fall from the bottom. Everything between the two is hidden, and digging to look would damage the roots.

It can be calculated instead. Programs such as HYDRUS follow water through soil on a computer, so a watering plan can be tested before it is used.

## An account for every small piece of soil

The program divides the soil into many small pieces. For each one it calculates, step by step, how much water has entered from the neighbouring pieces, how much has left and how much the roots have taken.

Water in soil moves towards places where it is held more tightly, and gravity pulls it down. The program therefore needs two properties of the soil. The retention curve describes how strongly the soil holds its water at each stage of drying. The hydraulic conductivity describes how easily water passes through. It falls steeply as soil dries, because the wide pores empty first and only narrow, winding paths remain.

The calculation that connects these properties is called the Richards equation. The user must also supply the weather, the position of the roots and the moisture at the start.

## Strawberries in a trough

Ze Jing and colleagues [built such a model](https://doi.org/10.3390/horticulturae12060715) for strawberries on racks in a greenhouse in Hebei Province, China. A sensor moved through a buried pipe and measured moisture along the trough. Modelled and measured values typically differed by 1 to 3 percentage points of soil volume.

In the next two seasons, the model decided the amount of water. It added up what the roots had taken since the last watering and, where the soil was uncovered, what had evaporated. The plants received 8 to 13 per cent less water than under the usual practice. The harvest did not differ significantly.

## The first half hour

In the watering that the authors describe in detail, the sensor registered a change before the model did. After an hour the two agreed much better.

The authors suggest two reasons. The sensor responds to soil up to about 7 centimetres away, while the model gives values for single points. Water may also have run quickly along root channels or cracks. The model contains no such openings.

## A dry summer in Hungary

Nxumalo Gift Siphiwe and colleagues [used a similar model](https://doi.org/10.3390/agriculture14081340) for maize without irrigation in southeastern Hungary. They compared it with a buried probe in three growing seasons, from late April to late August.

{{< fig-watering-in-a-computer-first >}}

At a depth of 60 centimetres, the error in 2022 was more than twice as large as in the other years. That summer brought a severe drought, and the authors note that the model may need further adjustment for such conditions. In general, soil that dries strongly can shrink and crack, and water then moves through it in a different way. A model with fixed soil properties cannot show this change.

The check in Hungary was fairly easy. The model was adjusted using two days out of every three from the probe, then tested on the remaining days at the same spot. It does not show how well the model would work in another field. The strawberry team likewise advises against using its watering amounts elsewhere without new checks.

## When the model and the sensor disagree

A model and a sensor have different weaknesses. The model covers every depth but knows only what it has been told. The sensor records what is really there, but only around itself.

Using both seems sensible. When they begin to separate, something may have changed in the soil, such as a new crack, a leaking pipe or deeper roots.

## Read the original

<div class="refs">

Jing, Z., Yang, Y., Song, J., Song, C., Qian, J., Shan, G. and Di, B. (2026). Simulation of Root Zone Soil Moisture Dynamics and Optimization of Irrigation Scheduling for Greenhouse Strawberries Based on HYDRUS-3D. Horticulturae 12(6), 715. Free to read: [doi.org/10.3390/horticulturae12060715](https://doi.org/10.3390/horticulturae12060715)

Siphiwe, N. G., Magyar, T., Tamás, J. and Nagy, A. (2024). Modelling Soil Moisture Content with Hydrus 2D in a Continental Climate for Effective Maize Irrigation Planning. Agriculture 14(8), 1340. Free to read: [doi.org/10.3390/agriculture14081340](https://doi.org/10.3390/agriculture14081340)

</div>
