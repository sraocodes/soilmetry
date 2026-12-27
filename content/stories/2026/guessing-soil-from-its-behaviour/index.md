---
title: "How quickly soil dries can hint at what it is made of"
description: "Sand and clay lose water at different speeds. A study in Hungary tested whether a computer can name the soil from sensor records and satellite images."
date: 2027-01-07T05:58:00+05:30
draft: false
subjects: ["measuring-soil-water"]
tags: ["Soil texture", "Soil moisture", "Sensors", "Machine learning"]
cover: "guessing-soil-from-its-behaviour.svg"
share: "guessing-soil-from-its-behaviour.png"
cover_alt: "Drawing of three glass cylinders filled with pale sand, brown loam and dark clay. Water has drained deep into the sand, less far into the loam and only a little into the clay."
cover_caption: "Water moves through sand, loam and clay at different speeds. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

After heavy rain, a sandy path is soon dry enough to walk on. A clay path beside it may stay sticky for days. The two differ in the size of their grains.

Scientists speak of soil texture, meaning the shares of sand, silt and clay in a soil. It is normally measured by separating the grains in a laboratory, which is reliable but slow when there are many fields.

Many fields already contain moisture sensors that take readings day and night. Their records may show which kind of soil surrounds them.

## The trace that grain size leaves

A sand grain can be up to 2 millimetres across. A clay particle is smaller than 0.002 millimetres. The gaps between them differ in the same way, and the gaps control how water moves.

In the wide gaps of sand, gravity pulls water down easily, so moisture falls quickly after rain. In the very fine gaps of clay, water clings to the particle surfaces and drains slowly. Loam, a mixture of sand, silt and clay, lies between the two.

A record of moisture therefore contains information about texture, but also about the weather, the plants and the season.

## Learning from sites in Hungary

Mohamed Rajhi and colleagues [tested the idea](https://doi.org/10.3390/soilsystems10010008) with records from 24 sites in Hungary, most of them on farmland. Laboratory analysis had already shown the texture at each one.

The program used moisture at three depths, down to 30 centimetres, in pieces 48 hours long. Its other inputs included temperature and a satellite measure of how green the plants were. A neural network, a program that learns patterns from examples, condensed each piece into a short set of numbers. A second step linked these numbers to three classes: sandy, loam and clay.

For the test, one site was left out while the program learned from all the others. It then had to name the soil at the missing site. This was repeated for every site.

{{< fig-guessing-soil-from-its-behaviour >}}

## Thirteen correct answers out of 24

The program was right at 13 sites, or 54 per cent. Nearly all the mistakes fell in a neighbouring class, such as sandy soil taken for loam. None of the sandy soils was pure sand, which makes them harder to tell from loam. One clay site was taken for sandy soil.

A simple comparison helps to judge this score. Half of the sites were loam. Someone who answered "loam" every time, without any data, would have been right at 12 of the 24. The overall score is only slightly better than that. The more encouraging sign is that three of the seven sandy sites were identified, and none was mistaken for clay.

## The difficulty with clay

Only one of the five clay sites was named correctly. The authors point out that clay swells, shrinks and holds water in a complicated way. They also expect that periods longer than 48 hours would show its slow changes better. Five sites are also few examples to learn from.

The weather matters as well. Texture shows itself mainly when soil is wetted and then drains.
## Timing may be safer than amount

The method has a circular element. A sensor's electrical signal must be converted to water content, and the correct conversion depends partly on texture. An error there would affect the amounts more than the timing of the rise and fall.

Such a guess cannot replace a soil sample, but it could serve as a warning. If a map says clay but the sensor behaves as if it were in sand, the map may be wrong, or the sensor may have poor contact with the soil. One sample from that spot would help to settle the matter.

## Read the original

<div class="refs">

Rajhi, M., Deak, T. and Dobos, E. (2026). Non-Invasive Soil Texture Prediction Using Machine Learning and Multi-Source Environmental Data. Soil Systems 10(1), 8. Free to read: [doi.org/10.3390/soilsystems10010008](https://doi.org/10.3390/soilsystems10010008)

</div>
