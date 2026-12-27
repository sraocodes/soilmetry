---
title: "How to find out what a computer prediction relied on"
description: "A program can estimate soil moisture without giving a reason. Mixing up its inputs one at a time shows which of them it used."
date: 2027-01-02T05:55:00+05:30
draft: false
subjects: ["weather-and-climate"]
tags: ["Machine learning", "Soil moisture", "Prediction", "China"]
cover: "asking-a-computer-why.svg"
share: "asking-a-computer-why.png"
cover_alt: "Drawing of a dark box on a table with a raindrop, a sun and a lump of soil on tiles beside it, and a magnifying glass showing linked points inside the box."
cover_caption: "Looking inside a black box. Drawing: SOILMETRY"
linkedin_post: ""
---

A farmer who expects dry soil tomorrow can give a reason. No rain has fallen, and the day was hot. A computer program trained on past records can make the same prediction, but its reasoning is spread over a very large number of internal values. Such a program is often called a black box.

This is a practical problem. A program can give correct answers by using a coincidence in the records. In another year or region the coincidence may disappear, and the predictions then fail without warning.

## Shuffling one input at a time

One way to examine a trained program is called permutation importance. First its ordinary error is measured. Then the values of one input, such as rainfall, are mixed up, so that each day receives the rain of some other day. Everything else stays as it was, and the program runs again.

If the error becomes much larger, the program was relying on rainfall. If it hardly changes, that input was of little use to it.

{{< fig-asking-a-computer-why >}}

A second kind of test changes an input by a very small amount and observes whether the predicted moisture rises or falls.

## Rain first, then the soil itself

Feini Huang and colleagues [used both tests](https://doi.org/10.3390/agriculture13050971) on a program that estimates moisture in the top 7 centimetres of soil across China. Rain was the most important input. Soil properties, such as density and clay content, came next. Wind mattered least. More rain raised the estimate in most areas and warmer air usually lowered it, which agrees with physics.

Weather determines how much water arrives and how fast it can leave. The soil determines how much is kept, because clay holds water in very narrow pores while sand lets it drain. When the program was also told about soil, land cover and height, its average error fell from 3.9 to 2.8 per cent of the soil volume.

The moisture values used for this test were not field measurements. They came from a reconstruction in which a physical model is driven by weather data. The result shows what the program needed in order to imitate that reconstruction.

## What a hot surface tells the program

Yifang Ren and colleagues [worked with sensors in the ground](https://doi.org/10.3390/agriculture13050927) at 70 stations in Jiangsu Province, eastern China. They used a related method that shares out each prediction among the inputs. With weather data alone, rain added up over previous days came first. When soil temperatures were included, the highest temperature of the soil surface moved into first place and rain became second.

A hotter surface led the program to predict drier soil. Here the word importance needs care. Evaporation cools a wet surface, while a dry one heats up quickly in the sun. High temperature dries the soil, but it is also a result of dry soil. The program does not separate the two.

Adding soil temperature improved the predictions only slightly. For a hot drought in August 2022, the program found the right areas but made the drought weaker than it was.

## An explanation of the program, not of nature

These tests describe what a program uses. They do not prove what controls moisture in a field. If two inputs rise and fall together, as sunshine and air temperature often do, the credit may be divided between them almost by chance.

Even so, a list of reasons can reveal a mistake that a good score hides. If wind direction appeared at the top, a soil scientist would first suspect the data. Before such a program is used to plan irrigation, two things should be asked of it. It should be tested at places it has never seen, and its main reasons should make physical sense.

## Read the original

<div class="refs">

Huang, F., Zhang, Y., Zhang, Y., Shangguan, W., Li, Q., Li, L. and Jiang, S. (2023). Interpreting Conv-LSTM for Spatio-Temporal Soil Moisture Prediction in China. Agriculture 13(5), 971. Free to read: [doi.org/10.3390/agriculture13050971](https://doi.org/10.3390/agriculture13050971)

Ren, Y., Ling, F. and Wang, Y. (2023). Research on Provincial-Level Soil Moisture Prediction Based on Extreme Gradient Boosting Model. Agriculture 13(5), 927. Free to read: [doi.org/10.3390/agriculture13050927](https://doi.org/10.3390/agriculture13050927)

</div>
