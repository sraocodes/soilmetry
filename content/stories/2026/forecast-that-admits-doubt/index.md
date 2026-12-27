---
title: "When a soil moisture estimate comes with a range"
description: "A range shows how sure a computer is of its estimate. A test on farmland in Greece shows why the range itself has to be checked."
date: 2027-01-12T05:56:00+05:30
draft: false
subjects: ["measuring-soil-water"]
tags: ["Uncertainty", "Credible interval", "Soil moisture sensors", "Modelling"]
cover: "forecast-that-admits-doubt.svg"
share: "forecast-that-admits-doubt.png"
cover_alt: "Drawing of a field station with three soil sensors. Beside each sensor a pale band shows an estimated range, and one orange marker lies outside its band."
cover_caption: "Estimated ranges, in blue, and measured values, in orange, at three depths. Imagined values. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

A buried moisture sensor fails, and several weeks of readings are missing. The sensors above and below it still work. Water moves between the layers, so their readings say a good deal about the missing ones. A computer can learn the connection from earlier years and fill the gap.

The result is usually one number, for example 24 per cent water by volume. It looks certain, but it is an estimate. The true value might lie between 23 and 25, or anywhere between 18 and 30. A farmer deciding whether to irrigate needs to know which.

## What a 95 per cent range promises

A credible interval is a range attached to an estimate, together with the probability that the true value lies inside it. Suppose a computer gives a 95 per cent range for the reading on each of 100 days. If the ranges are sound, about 95 of the readings should fall inside them.

This offers a simple check, called coverage: the share of measurements that the ranges really contain. Very wide ranges pass easily but say little. Narrow ranges mislead if too many measurements fall outside.

## Many small trees and many answers

One way to obtain a range is called Bayesian additive regression trees. A regression tree is a chain of yes-or-no questions, such as whether the soil at 10 centimetres is wetter than a certain value. The method adds up many small trees, and each one makes a small correction to the estimate.

The computer produces many such sets of trees, all of which agree reasonably well with the data. Where these sets give similar answers, the range is narrow. Where they disagree, it is wide.

## A year the computer had not seen

Dimitrios Koulouris and Nikolaos Malamos [tested the method](https://doi.org/10.3390/agriculture16101120) at three sites on the Arta plain in north-western Greece. Sensors there recorded moisture at 10, 30 and 50 centimetres. The computer learned from 2020 and 2021. It then estimated the moisture at one depth in 2022 from the readings at the other depths. Some versions also used satellite measurements of the plants.

Most estimates were good. In every combination, the typical error in 2022 was below 3 percentage points of water by volume, which is the stated accuracy of the sensors. At one site, however, one version was hardly better than always giving the average.

{{< fig-forecast-that-admits-doubt >}}

The ranges did less well. In the case shown here, they held 98 per cent of the measurements in the learning years and 54 per cent in the new year. Across all combinations, the share lay between 44 and 99 per cent in the learning years and between 18 and 82 per cent in the new year.

## Good estimates, narrow ranges

A computer judges its uncertainty from the data it has learned from. A new year brings other storms and other dry spells. The authors conclude that the method had fitted the learning years very closely and allowed too little for the natural variation of new data. They advise adding a safety margin, or a local measurement, before important decisions about irrigation.

These results come from one plain and one new year.

## Two questions for any range

I would ask two things about any range. The first is whether it describes the average moisture under certain conditions or the next single reading. The second kind must be wider, because a single reading also contains random scatter, called noise.

The second question is how the range performed on data that the computer had never seen. If the share was too low, some recent measurements can be set aside and the ranges widened until they hold the promised amount. The result looks less precise and is more useful.

## Read the original

<div class="refs">

Koulouris, D. and Malamos, N. (2026). Bayesian Additive Regression Trees for Multi-Depth Soil Moisture Modeling. Agriculture 16(10), 1120. Free to read: [doi.org/10.3390/agriculture16101120](https://doi.org/10.3390/agriculture16101120)

</div>
