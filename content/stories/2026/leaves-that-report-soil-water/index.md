---
title: "Estimating soil water from pictures of leaves"
description: "Leaves change shape and colour when roots run short of water. Cameras can record these changes, but water is only one of several possible causes."
date: 2027-01-08T05:59:00+05:30
draft: false
subjects: ["Measuring soil water"]
tags: ["Maize", "Drones", "Leaves", "Soil moisture"]
cover: "leaves-that-report-soil-water.svg"
share: "leaves-that-report-soil-water.png"
cover_alt: "Drawing of a drone above a row of maize. The plants on the left are broad and green, those on the right are paler with narrow, drooping leaves, above drier soil."
cover_caption: "A drone over well-watered and dry maize. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

On a hot afternoon in a dry week, maize leaves roll into narrow tubes. A rolled leaf shows less surface to the sun and loses less water. Farmers have long used this sign to judge when a field needs irrigation.

A camera can look at the same leaves every half hour. The scientific question is whether a picture of leaves can be turned into a number for the water in the soil below.

## From the root to the colour of a leaf

Water inside leaf cells presses against their walls and keeps the leaf firm. When roots can no longer supply enough of it, this pressure falls and the leaf becomes limp or rolls. Small pores in its surface close, which saves water but also slows growth. If the shortage lasts, the leaf may lose some of its chlorophyll, the green pigment that captures light.

These changes reflect the soil that the roots can reach. A photograph of the ground would show only the surface.

## Nine plots of maize and a camera

In Zhengzhou, China, Jianqin Ma and colleagues [photographed maize](https://doi.org/10.3390/agriculture16030298) through two summers in nine small plots. Sensors measured soil moisture down to 60 centimetres. In plots kept slightly dry, the water content of the leaves was about 14 per cent lower than in well-watered plots, and a chlorophyll meter read about 15 per cent lower.

A computer program learned to connect the colours, shapes and edges in the pictures with the sensor readings. When it had to work without colour, its estimates suffered most. With everything included, its typical error was about 1 percentage point of water content.

The test pictures, however, were chosen at random from the same plots and summers as the training pictures. The program may therefore have already seen a very similar picture, taken shortly before or after. The study does not show how it would perform in another field or with another variety.

## Light that the eye cannot see

A drone can carry a camera that also records near-infrared light, which lies just beyond red. Chlorophyll absorbs red light, while the inner structure of a healthy leaf reflects much of the near infrared. The balance between the two shows how dense and green the plants are, and this often changes together with their water content.

Tengteng Qu and colleagues [flew such a drone](https://doi.org/10.3390/agriculture14030484) over maize, millet, sorghum and potatoes in a dry farming region of Shanxi, China, in 2023. They first estimated leaf water from the light, and then soil moisture from leaf water. The leaves matched the top 20 centimetres of soil clearly better than the top 10.

{{< fig-leaves-that-report-soil-water >}}

The authors suggest a reason. The uppermost soil is strongly affected by evaporation, while the thicker layer better represents the water that roots take up. On data kept aside for testing, the typical error for that layer was between 1.5 and 2.5 percentage points, at one site and in one season.

## Other reasons for a yellow leaf

A leaf responds to many things. Lack of nitrogen turns it yellow, disease can make it wilt, and salt can leave it short of water in moist soil. At midday it may roll although the soil is still fairly wet, because the air takes water faster than the roots can deliver it.

There is also a delay. The soil dries first and the leaf changes afterwards, so a visible sign may come when some growth has already been lost.

I would use leaf pictures mainly for comparison. Taken at the same hour, in one field with one variety, they can show which corner differs from the rest. A spade or a sensor there shows whether water is the reason.

## Read the original

<div class="refs">

Ma, J., Han, J., Cui, B., Hao, X., Bai, Z., Chen, Y., Zhao, Y. and Ding, Y. (2026). MFF-Net: A Study on Soil Moisture Content Inversion in a Summer Maize Field Based on Multi-Feature Fusion of Leaf Images. Agriculture 16(3), 298. Free to read: [doi.org/10.3390/agriculture16030298](https://doi.org/10.3390/agriculture16030298)

Qu, T., Li, Y., Zhao, Q., Yin, Y., Wang, Y., Li, F. and Zhang, W. (2024). Drone-Based Multispectral Remote Sensing Inversion for Typical Crop Soil Moisture under Dry Farming Conditions. Agriculture 14(3), 484. Free to read: [doi.org/10.3390/agriculture14030484](https://doi.org/10.3390/agriculture14030484)

</div>
