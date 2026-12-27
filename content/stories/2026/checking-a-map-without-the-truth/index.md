---
title: "How to check a map when nobody knows the true answer"
description: "Three imperfect estimates of soil moisture can be used to judge one another. The method is clever, and it has a blind spot."
date: 2026-12-30T05:55:00+05:30
draft: false
subjects: ["measuring-soil-water"]
tags: ["Soil moisture","Maps","Uncertainty","Tibetan Plateau"]
cover: "checking-a-map-without-the-truth.svg"
share: "checking-a-map-without-the-truth.png"
cover_alt: "Drawing of three translucent map sheets floating one above another over a mountain plateau."
cover_caption: "Three estimates of the same land, none of them exactly right. Drawing: SOILMETRY"
linkedin_post: ""
---

A thermometer can be checked against a better thermometer. A map of soil moisture is harder to check. A sensor in the ground measures a few centimetres of soil, while one square on a regional map may be 25 kilometres wide. For most of the world there are no sensors at all, so the true value for that square is simply not known.

It is still possible to estimate how wrong the map is. The method needs three maps instead of one.

## Letting the truth cancel out

The method is called triple collocation. Suppose three independent sources estimate the moisture of the same square on the same day. Each estimate is the true value plus some error.

Now subtract one estimate from another. The true value appears in both, so it disappears. What remains is a mixture of two errors. With three sources there are three such differences, and by comparing them it is possible to work out how much error belongs to each source.

A small example shows the logic. If sources A and B usually agree with each other, while C often differs from both, most of the random error probably lies in C. Repeating this over many days turns the idea into a number, and nobody has to know the true value at any time.

## Three descriptions of the Tibetan Plateau

Xiaoyu Zhang and colleagues [applied the method](https://doi.org/10.3390/w18101196) to the Qinghai-Tibetan Plateau, where the ground is high, cold and difficult to reach. They compared three datasets produced by computer models that are guided by weather observations. One came from Europe, one from the United States and one from China.

The European dataset had the smallest estimated error, about 0.02 cubic metres of water per cubic metre of soil. The American one had about 0.04 and the Chinese one about 0.06. The team then combined the three and gave the most weight to the most reliable. The European dataset supplied 57 per cent of the result.

## What the ground stations showed

Seven stations on the plateau allowed an independent test, mainly for the months from May to October 2013. The combined map followed the rise and fall of soil moisture slightly better than any single dataset. Its average error, however, was larger than that of the European dataset alone.

{{< fig-map-errors >}}

This looks like a contradiction, but it follows from how the method works. Triple collocation detects random disagreement. If a source is always too dry by the same amount, its day-to-day pattern may still look excellent. The method does not see a constant error of this kind, and combining the sources can carry it into the result.

There is a second difficulty. The mathematics assumes that the three sources make unrelated mistakes. Datasets of this type may use some of the same weather observations or similar equations, so they can be wrong together. The authors acknowledge this. When it happens, agreement between the sources looks like accuracy.

## Agreement and accuracy

The seven stations sample only a small part of an enormous region, and each one measures a point. They cannot decide the matter alone. They are nevertheless the only part of the test that touches the soil.

The two kinds of evidence answer different questions. Triple collocation shows where a map is noisy, even in places that nobody has visited. Ground measurements show whether its overall level is right. A map user needs both, and a region with few stations will always leave some of the second question open.

## Read the original

<div class="refs">

Zhang, X., Yuan, J., Yang, X. and Qin, Y. (2026). Blended Soil Moisture Across the Qinghai-Tibetan Plateau Using Triple Collocation Based on Reanalysis Datasets. Water 18(10), 1196. Free to read: [doi.org/10.3390/w18101196](https://doi.org/10.3390/w18101196)

</div>
