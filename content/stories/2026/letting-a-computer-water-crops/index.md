---
title: "How a computer decides when to water wheat and tomatoes"
description: "Soil sensors, stem gauges and forecasts can help to time irrigation. Two studies from China show what such a system looks at, and what remains to be tested."
date: 2027-01-02T05:58:00+05:30
draft: false
subjects: ["measuring-soil-water"]
tags: ["Irrigation", "Tomatoes", "Wheat", "Sensors"]
cover: "letting-a-computer-water-crops.svg"
share: "letting-a-computer-water-crops.png"
cover_alt: "Drawing of a greenhouse with two tomato plants in pots. A gauge is clamped to one stem, a probe stands in the soil, and a control box is wired to the gauge and to the valve of a water pipe."
cover_caption: "A stem gauge, a soil probe and a valve worked by a control box. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

On a hot afternoon a tomato plant may droop although the soil around it is moist. By evening it stands upright again. Watering at the first sign of drooping would often add water that the plant did not need.

Soil shows how much water is available, and the plant shows how well it is coping. Computer programs can now weigh both signs and open a valve at the right moment.

## A stem that shrinks every day

One sign is too small to see. During the day, leaves lose water faster than roots can replace it. Soft tissues in the stem give up some of their water, and the stem becomes slightly thinner. At night the roots catch up and the stem swells again.

The difference between the widest and narrowest point of one day is called the maximum daily shrinkage. A gauge clamped to the stem can record it.

{{< fig-letting-a-computer-water-crops >}}

Wei Zhou and colleagues [followed this movement](https://doi.org/10.3390/s26102981) in greenhouse tomatoes in Xinjiang, in the dry north-west of China. In well-watered plants grown in pots, the daily shrinkage was mostly between 0.03 and 0.07 millimetres. Under water stress it averaged about 0.09. In time the stem no longer regained its width of the day before, a sign that growth had stopped.

## Two conditions before the valve opens

Strong sunshine can also make a stem shrink when the soil is wet enough. The team therefore proposed two conditions. Irrigation should begin only if the shrinkage reaches 0.07 millimetres and the soil holds no more than 17 per cent water by volume.

A program also forecasts the stem's width for the next 24 hours. The study tested this forecast, but it did not grow a crop with the rule. Any saving of water is still to be shown.

Requiring two signs avoids false alarms, but can also cause delay. In the paper's table, growth had stopped on some days while the soil was wetter than 17 per cent. On those days the double rule would have waited.

## Wheat with 27 sensors

Dingkun Zheng and colleagues [went a step further](https://doi.org/10.3390/agriculture16060648) in a winter wheat field in Chengdu, south-west China. They placed moisture sensors at nine positions and three depths. A neural network, a program that learns patterns from past examples, predicted the value at every sensor half an hour ahead.

Such a forecast is fairly easy, because soil moisture usually changes little in that time. The program then combined three things into one score: how far the soil was from its target, how uneven the field was, and how sure the forecast was. When the score passed a limit, water was released.

## Ten days in April

Four ways of watering were compared for ten days, each on its own plot. A simple rule, which added a fixed amount whenever the soil fell below a limit, used 680 litres. An expert schedule used 520 litres. Another computer program used about 450, and the new one about 420. The new one gave water more often than the experts, but in smaller portions.

The plots also differed in slope and soil, and there was only one for each method. The paper does not report their grain harvest. Using less water helps only if the crop does equally well.

## The cost of being wrong

Each program was adjusted to one place and one crop, and would need new adjustment elsewhere.

The two possible mistakes do not cost the same. Watering a day too early wastes some water. Watering too late while fruit is forming can reduce the harvest. A useful program should take this into account and have a safe response for the day when a sensor slips off the stem.

## Read the original

<div class="refs">

Zhou, W., Li, Z., Dong, Y., Li, L. and Liu, S. (2026). Proactive Irrigation Timing Decision-Making for Greenhouse Tomatoes via STL-LSTM Deep Learning and Plant–Soil Dual-Threshold Sensing. Sensors 26(10), 2981. Free to read: [doi.org/10.3390/s26102981](https://doi.org/10.3390/s26102981)

Zheng, D., Yang, C., Zheng, G., Belgibaev, B., Mansurova, M., Jomartova, S. and Zhao, B. (2026). Informer-UNet: A Hybrid Deep Learning Framework for Multi-Point Soil Moisture Prediction and Precision Irrigation in Winter Wheat. Agriculture 16(6), 648. Free to read: [doi.org/10.3390/agriculture16060648](https://doi.org/10.3390/agriculture16060648)

</div>
