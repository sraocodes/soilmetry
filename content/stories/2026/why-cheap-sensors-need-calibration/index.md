---
title: "Why a cheap soil moisture sensor needs its own calibration"
description: "A low-cost sensor gives a number without a unit. Turning it into water content depends on the soil, and also on the individual sensor."
date: 2027-01-09T05:58:00+05:30
draft: false
subjects: ["Measuring soil water"]
tags: ["Soil moisture", "Low-cost sensors", "Calibration", "Irrigation"]
cover: "why-cheap-sensors-need-calibration.svg"
share: "why-cheap-sensors-need-calibration.png"
cover_alt: "Drawing of three identical dark sensor strips in one glass box of soil, each connected to a round dial, with the three needles pointing in different directions."
cover_caption: "Three sensors of one type in the same soil can give different raw readings. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

Push a cheap moisture sensor into a pot of soil, connect it to a small computer, and a number appears, perhaps 2000. It is not a percentage and has no unit. It only says how the electronics responded to whatever surrounds the strip.

To turn that number into water content, someone has to compare it with soil whose water content is already known. This comparison is called calibration, and it is often left out.

## What the raw number contains

A capacitive sensor creates a rapidly changing electric field in the soil beside it. Water molecules have a slightly positive and a slightly negative end, so they turn with the field and store some of its energy. Dry minerals and air store far less, so more water changes the recorded number strongly.

Water is only one of the influences. Clay holds some of its water so firmly that the molecules cannot turn freely. Salt lets current leak through the soil, and an air gap beside the strip partly hides the soil from it. The same number can therefore stand for different amounts of water in different soils.

## Seven rings of the same sand

In northern Ghana, Yakubu Zakaria and colleagues [calibrated three sensors](https://doi.org/10.3390/s26133979) of the same model for one loamy sand. They packed it into seven steel rings, as densely as it lies in the field, with measured amounts of water from dry to saturated. Each sensor was read in every ring. Its readings in the driest and the wettest soil then fixed a straight line.

{{< fig-why-cheap-sensors-need-calibration >}}

The three lines differed. According to the published equations, a raw number of 2000 means about 36 per cent water by volume for the first sensor. For the other two it means only 16 or 17 per cent. The soil was the same, so the difference lay mainly in the sensors.

## Why a few points matter in sand

In the laboratory, the calibrated sensors were typically wrong by 4 to 5 percentage points. In an onion field, compared with 27 soil samples, the error was only about half a point. One possible reason is that a field passes through a much narrower range than the rings did.

By the authors' estimates, this sand holds about 8 per cent water after draining, and plants can no longer draw water from it below about 5 per cent. The useful range is about three points, so a sensor that is wrong by four could miss all of it.

## The same instrument in three soils

Vasileios Koufogeorgos and colleagues in Greece [built a different sensor](https://doi.org/10.3390/electronics15102089) from two steel nails and electronic parts, and did not calibrate it for each soil. Its moisture values differed from those of a commercial meter by 23 per cent of the reading on average. Averaged by soil, over only four readings each, the difference was about 15 per cent in a sandy loam, 19 in a sandy soil and 34 in a sandy clay.

Not all of this comes from the missing calibration. The authors also mention poor contact between nails and soil, and unevenly mixed water.

## A bucket, a balance and an oven

A modest version of this work is possible at home. Dry some soil from the place where the sensor will stand, weigh it, add known amounts of water, and pack it to the same density each time. Then read the sensor. Four or five steps from dry to wet show whether the line is straight.

I would label each sensor with its own equation and the name of its field. If the sensor moves to another field, or is replaced, the equation should be checked again. Without calibration, a sensor can only show whether soil is becoming wetter or drier.

## Read the original

<div class="refs">

Zakaria, Y. S., Chen, S., Adongo, T. A., Kranjac-Berisavljevic, G. and Larijani, H. (2026). Soil-Specific Calibration and Integration of Low-Cost Capacitive Soil Moisture Sensors into a Solar-Powered Sensor Node. Sensors 26(13), 3979. Free to read: [doi.org/10.3390/s26133979](https://doi.org/10.3390/s26133979)

Koufogeorgos, V. D., Tsiakmakis, K., Vassios, V., Papadopoulou, M. S., Kokkonis, G., Stefanou, S. and Hatzopoulos, A. T. (2026). Design and Experimental Evaluation of a Low-Cost Dual-Frequency Sensor for Soil Electrical Conductivity and Moisture Estimation. Electronics 15(10), 2089. Free to read: [doi.org/10.3390/electronics15102089](https://doi.org/10.3390/electronics15102089)

</div>
