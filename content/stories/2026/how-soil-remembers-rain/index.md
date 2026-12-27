---
title: "Why soil moisture today depends on earlier rain"
description: "Soil stores rain and loses it slowly, so its moisture reflects the days before. Computer programs can use this memory, and links between places, to estimate it."
date: 2027-01-01T05:57:00+05:30
draft: false
subjects: ["measuring-soil-water"]
tags: ["Soil moisture memory", "Rainfall", "Satellites", "Modelling"]
cover: "how-soil-remembers-rain.svg"
share: "how-soil-remembers-rain.png"
cover_alt: "Drawing of five blocks of soil in a row. Rain falls on the first block, which is dark and wet, and the others become steadily drier towards the sun on the right."
cover_caption: "A block of soil drying over several days after rain. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

Two neighbouring fields can receive the same evening shower and look quite different in the morning. One is muddy and the other is barely damp. The reason may lie in the week before, when a thunderstorm crossed one field and missed the other.

This makes soil moisture awkward to estimate. The weather of today is not enough, because soil carries the effect of past weather into the present. Scientists call this soil moisture memory.

## A store that empties slowly

Rain adds water to the soil. Evaporation, uptake by roots and drainage remove it, and this takes days or weeks. Some of the old water is therefore still there when new rain arrives.

A simple calculation shows the effect. Suppose that 20 millimetres of rain enters the soil and that one tenth of the remaining water is lost each day. After six days a little more than 10 millimetres is left. After three weeks it is about 2 millimetres.

Real soils lose water at different rates. Clay has very fine pores that hold water tightly. Sand has wider pores that drain quickly, so a sandy field usually has a shorter memory.

{{< fig-how-soil-remembers-rain >}}

## Letting a program look back

A program that receives only the values of today cannot know any of this history. A sequence model receives a series of past values in order, and it learns how much weight to give to each.

Elahe Jahan Nejadi and colleagues [built several such models](https://doi.org/10.3390/rs18132213) for farmland in Manitoba, Canada. They combined satellite images with records of weather, soil and crops. Sensors at eight stations supplied the reference values. Averaged over the models, the rain total of the previous six days influenced the estimates more than anything else. This shows what the programs relied on. It does not prove a cause, although it agrees with the physics.

The best model had a typical error of about 2.4 percentage points of water by volume. It was tested on one wet year and one dry year that had been kept out of the learning. The stations were the same throughout, so the result says little about other fields.

## When more history stops helping

A longer record is not always better. Jing Wang and colleagues [predicted soil moisture for the whole world](https://doi.org/10.3390/w18111308), one day and five days ahead. Their map had cells up to about 110 kilometres wide. For the next day, seven days of history worked best, and ten days gave slightly poorer results. For five days ahead, ten days worked better than seven.

They did not compare the predictions with sensors in the ground. Their reference was a reconstruction, in which a computer calculates past soil moisture from weather data. The scores show how well this reconstruction can be predicted.

## Learning from other places

Other places carry information too. Weather systems are large, and areas with similar land cover may dry in similar ways. The program linked map cells by distance and by type of land surface.

Without these links, its score for the next day fell from 0.56 to 0.48. On this scale, 1 is perfect and 0 is no better than always giving the average. For five days ahead, the full program reached only 0.31. By then the known rain probably matters less, and rain that has not yet fallen matters more.

## A notebook beside the rain gauge

For a farm, the practical lesson is modest. A simple rain gauge, read every day, makes it possible to add up the past week. I would expect that total to say more about the topsoil than the last shower alone. Irrigation has to be added to it, and it says little about deeper layers, which change more slowly.

## Read the original

<div class="refs">

Jahan Nejadi, E., Magagi, R. and Goïta, K. (2026). Sequence-Aware Deep Learning for Field-Scale Surface Soil Moisture Estimation from Sentinel-1, HLS, and Ancillary Data. Remote Sensing 18(13), 2213. Free to read: [doi.org/10.3390/rs18132213](https://doi.org/10.3390/rs18132213)

Wang, J., Liu, B., Han, X., Ji, Y. and Li, Q. (2026). A Soil Moisture Prediction Model Based on GCN-LSTM Network Incorporating Channel and Temporal Attention. Water 18(11), 1308. Free to read: [doi.org/10.3390/w18111308](https://doi.org/10.3390/w18111308)

</div>
