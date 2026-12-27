---
title: "Why rough ground can look wet to a radar"
description: "Water in the soil strengthens a radar echo, and so do clods and furrows. Separating the two is difficult, especially in places where nobody has measured before."
date: 2027-01-10T05:56:00+05:30
draft: false
subjects: ["seen-from-space"]
tags: ["Radar", "Surface roughness", "Machine learning", "Bare soil"]
cover: "rough-ground-confuses-radar.svg"
share: "rough-ground-confuses-radar.png"
cover_alt: "Drawing of a radar satellite above a field that is rough and ploughed on one side and smooth on the other, with waves scattered from the clods."
cover_caption: "Radar waves over rough and smooth ground. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

A freshly ploughed field is covered with clods and furrows. After it has been levelled, the surface is nearly flat. The soil may contain the same amount of water in both cases, yet a radar satellite can record two very different signals. This makes it difficult to measure soil moisture by radar.

## What returns from the ground

A radar satellite sends its own microwaves towards the ground at an angle and records the part that comes back, called the backscatter. It works at night and through cloud.

Moisture affects this echo because water responds strongly to the electric field of the wave, a property described by its permittivity. The more the soil differs from air in permittivity, the more of the wave is reflected. Wet soil therefore reflects more than dry soil.

The shape of the surface matters as well. Smooth ground reflects most of the wave away from the satellite, as a mirror would. Clods send it in many directions, including back. The satellites in this story use waves about 5.5 centimetres long, so bumps of one or two centimetres can change the echo.

{{< fig-rough-ground-confuses-radar >}}

## One echo, two unknowns

A strong echo may come from wet ground, from rough ground, or from both. More information is needed to separate them. One source is polarisation, the direction in which the wave vibrates. Radar can compare several combinations of sent and received directions, and moisture and roughness do not affect them equally. Another source is a sensible limit on how wet or rough the ground is likely to be.

Xiangdong Li and colleagues [tested several ways of doing this](https://doi.org/10.3390/rs18101453) on bare soil in 11 areas of China, from dry to humid. They had 378 sets of ground measurements, made within two days of a satellite pass. The shape of the surface was recorded with a board of movable pins, one every centimetre.

One method relied on known rules of scattering, corrected with measurements and combined with likely values. Another used machine learning, in which a computer finds the relationship from examples.

## A field the computer has not seen

When the test data came from the same 11 areas, machine learning was more accurate. Its typical error was about 4 percentage points of water by volume, compared with about 6 for the method based on scattering rules.

The order changed when one area was left out completely and used only for testing. There the error of machine learning rose to 6.5 points, while the other method stayed at 5.4. The computer's answers had moved towards the average of the places it knew. This was one region, and others may differ.

The way a method is tested therefore matters as much as the score. Jingyang Wang and colleagues [worked with about 200,000 records](https://doi.org/10.3390/rs18121914) from soil sensors in many countries, each paired with satellite data. A random fifth was kept for testing. Most of the test records come from stations that also supplied examples for training. The scores mainly describe performance at known places.

In the same study, one version was trained only on a sensor network in Spain, another on all networks together. At the Spanish stations, the errors of the second were two to three times larger.

## Keeping a record of ploughing

Roughness and moisture change at different speeds. Moisture changes with every rain and every dry day. The shape of a field often remains similar for weeks, until it is ploughed again or heavy rain breaks down the clods. Comparing a field with its own earlier echoes can remove part of the problem.

The date of ploughing is then useful, because it tells the user when an old reference is no longer valid. Farmers usually know it.

## Read the original

<div class="refs">

Li, X., Chen, H., Ma, J., Qiu, X., Wang, C., Ren, J., Li, X., Li, B., Li, L., Wang, X. and Zheng, X. (2026). Comprehensive Evaluation of the GF-3 Series SAR Satellites for Soil Moisture and Surface Roughness Retrieval over Bare Soils. Remote Sensing 18(10), 1453. Free to read: [doi.org/10.3390/rs18101453](https://doi.org/10.3390/rs18101453)

Wang, J., Wang, Y., Bai, X. and Shao, W. (2026). Machine Learning-Based Soil Moisture Retrieval from Sentinel-1A Observations over the International Soil Moisture Networks. Remote Sensing 18(12), 1914. Free to read: [doi.org/10.3390/rs18121914](https://doi.org/10.3390/rs18121914)

</div>
