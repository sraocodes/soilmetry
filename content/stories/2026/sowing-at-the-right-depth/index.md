---
title: "A seed drill that sets its depth by soil moisture"
description: "Small seeds need moisture and air, and one centimetre of depth can decide whether they find both. A drill from China measures the soil as it moves."
date: 2027-01-06T05:58:00+05:30
draft: false
subjects: ["Measuring soil water"]
tags: ["Sowing", "Rapeseed", "Soil moisture", "Farm machines"]
cover: "sowing-at-the-right-depth.svg"
share: "sowing-at-the-right-depth.png"
cover_alt: "Drawing of a seed drill seen from the side. A disc cuts a furrow, seeds fall from a box through a tube, and a sensor on a rail is pushed into the soil in front."
cover_caption: "A seed drill with a moisture sensor on a sliding rail. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

A rapeseed is about two millimetres across. It carries only a small supply of food, and the shoot has to live on this until it reaches daylight. If the seed lies too deep, the food may run out on the way. If it lies too shallow in dry soil, it cannot take up enough water to germinate.

Yet one field may be wet in a hollow and dry on a rise, and a drill set to one depth treats both alike.

## Water below, air above

A germinating seed needs water and oxygen together. Soil usually dries from the surface downwards, so in dry conditions the reliable moisture is a little deeper. In very wet soil the danger is different. Water fills the pores, and oxygen moves through water thousands of times more slowly than through air. A seed placed deep in such soil may suffocate.

The advice for rapeseed used in this study follows the same reasoning. Below 20 per cent soil moisture, the seed should lie about 20 millimetres deep. Between 20 and 35 per cent, 10 millimetres is enough. Above 35 per cent, it is best left on the surface.

## A sensor that stops while the machine moves

Peiru Xu and colleagues at Sichuan Agricultural University in China [built a drill](https://doi.org/10.3390/agriculture14101717) that applies this rule as it travels. The sensor needs one second in the ground for a steady reading. At 3.6 kilometres per hour, the drill moves one metre in that second and would drag the sensor through the soil.

The sensor is therefore mounted on a rail 1.2 metres long. A motor pushes it into the ground, where it stays in place while the machine moves on and the rail slides past. Then it is lifted out, and a spring pulls it back to the start.

## Keeping the furrow even

Fields are rarely flat. A laser in front of the furrow opener, the discs that cut the slot for the seed, measures the distance to the ground. The computer uses the driving speed to work out when the discs will reach that spot.

Vibration makes the readings jump. A calculation called a Kalman filter smooths them by combining each new reading with the estimate made just before. The motor that moves the discs slows down near the target, so that it does not overshoot far. One correction took about half a second.

{{< fig-sowing-at-the-right-depth >}}

In a laboratory trough filled with soil, the average depths were close to the three targets. With the control switched on, about 93 per cent of the measured depths were acceptable, with 2 millimetres of error allowed. Without it, only 31 per cent were, because the furrow followed the bumps in the surface.

## Good depth is not yet a good crop

The machine can hold a chosen depth. Whether this produces more plants is a separate question. In field tests, 58 to 63 per cent of the seeds emerged in the three moisture ranges. No figure is given for a drill with fixed depth in the same field, so the benefit remains unknown. The rule for the three depths was not itself tested.

## Twenty per cent is not the same everywhere

The rule depends on a percentage, and here I see an open question. A sandy soil with 20 per cent water by volume is moist, and a seed can draw on it easily. A heavy clay with the same amount may be nearly dry for a plant, because fine pores hold water tightly. A drill that moves between soils would need different limits for each.

In northern India, mustard, a close relative of rapeseed, is commonly sown after the monsoon into soil drying from the top, so depth matters there too.

## Read the original

<div class="refs">

Xu, P., Kou, J., Wang, M., Tu, T., Chen, X., Luo, J., Hu, J. and Lei, X. (2024). Soil Moisture Detection and Linear Deceleration Control Strategy Enhancing Trenching Depth Precision and Stability for Rapeseed Sowing. Agriculture 14(10), 1717. Free to read: [doi.org/10.3390/agriculture14101717](https://doi.org/10.3390/agriculture14101717)

</div>
