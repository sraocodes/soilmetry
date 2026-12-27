---
title: "What last week's surface moisture says about the root zone"
description: "Satellites sense only the top of the soil. A simple calculation with a fading memory can estimate the moisture deeper down, and sensors in Yunnan show its strengths and limits."
date: 2027-01-11T05:56:00+05:30
draft: false
subjects: ["seen-from-space"]
tags: ["Root zone", "Satellites", "Exponential filter", "Yunnan"]
cover: "from-the-surface-to-the-roots.svg"
share: "from-the-surface-to-the-roots.png"
cover_alt: "Drawing of a soil section below terraced hills, with rain falling from one cloud, a blue band of water sinking towards the roots of maize plants, and a buried sensor joined by a cable to a post."
cover_caption: "Water needs time to reach the roots. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

After a short shower the ground looks wet, yet a spade often brings up dry earth from below. A week after heavy rain it can be the other way round. The surface is dusty, while the soil around the roots is still moist.

Soil moisture satellites receive a signal from only the upper few centimetres. Many crops take a large part of their water from deeper soil. How much can be learned about it from a record of the surface is therefore a useful question.

## Water arrives late and smoothed

Rain that enters the soil moves down through the pores. Gravity pulls it, and so does the drier soil beneath. This takes time. On the way, some of the water is held by the soil and some is taken up by roots.

Three showers in one week may appear at the surface as three sharp peaks. Forty centimetres down, they may arrive together as one slow rise. The deeper record is later, smoother and usually smaller. Something that removes quick changes and keeps slow ones is called a low-pass filter, and soil acts as one.

## An average that forgets

This behaviour can be imitated by a short calculation called an exponential filter. The estimate for today is an average of the surface values up to today, but recent days count more than old ones. One number, the characteristic time, sets how fast the old days lose their influence.

Suppose this time is 6 days. A value measured six days ago then counts a little over one third as much as today's value. A value from twelve days ago counts about one seventh. A longer time gives a slower and smoother curve.

{{< fig-from-the-surface-to-the-roots >}}

Rain, roots and soil type do not appear in the calculation. Their combined effect has to be represented by that single number.

## Sensors at 40 centimetres in Yunnan

Ruijie Wang and colleagues [compared several moisture products](https://doi.org/10.3390/rs18101669) with sensors in Yunnan, a mountainous province in south-west China. The sensors were 40 centimetres deep, at 19 stations. One product was a satellite record of the top 2 centimetres, which the team also passed through the filter.

They looked closely at 11 stations where the filter worked reasonably well. The surface record alone had a correlation of 0.60 with the deep sensors. Correlation shows how well two records rise and fall together, and 1 would be perfect. Using 6 days at every station gave 0.63. Choosing the best time for each station gave 0.67.

The improvement is modest, and the best result needs a deep sensor for the adjustment, which is what most places lack.

Among products that calculate several soil layers, those for 7 to 28 centimetres followed the deep sensors particularly well. Some layers that reached below 40 centimetres did worse. The authors think that the middle layer has about the right amount of delay.

## Timing can be adjusted, amounts cannot

The filter shifts and smooths a record, but it hardly changes the average. If the surface product is too wet, the estimate for the roots will be too wet as well. Most products in this comparison did read wetter than the sensors.

Months with dry deep soil were the most difficult. All the products followed the sensors less closely then. Little new water arrives from above in such periods, and the surface record says little about uptake by roots.

A practical use of the method may be to borrow a sensor for a limited time. One or two seasons of readings at root depth could be enough to choose a suitable characteristic time for that soil. The satellite record could then continue the estimate after the sensor has moved to another field.

## Read the original

<div class="refs">

Wang, R., Zhou, G., Li, C. and Ma, S. (2026). Evaluating Multi-Source Soil Moisture Products for Root-Zone Soil Moisture Representation in Yunnan, China. Remote Sensing 18(10), 1669. Free to read: [doi.org/10.3390/rs18101669](https://doi.org/10.3390/rs18101669)

</div>
