---
title: "Why tomorrow's soil moisture is easy to forecast"
description: "Soil loses only a small part of its water each day, so the last reading is already a good forecast. The change is much harder to predict."
date: 2027-01-05T05:56:00+05:30
draft: false
subjects: ["Measuring soil water"]
tags: ["Soil moisture", "Forecasting", "Machine learning", "Irrigation"]
cover: "how-soil-dries-day-by-day.svg"
share: "how-soil-dries-day-by-day.png"
cover_alt: "Drawing of five blocks of soil side by side. The dark, damp part shrinks a little from the first to the third block under a sun, refills in the fourth under a rain cloud and shrinks again in the fifth."
cover_caption: "A soil on five successive days, with rain on the fourth. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

Suppose a field holds 30 per cent water by volume this morning. If no rain is expected, a good forecast for tomorrow is 30 per cent, or slightly less. Forecasters call this persistence, the assumption that things will stay as they are.

Many studies now train computers to predict soil moisture, and some report nearly perfect scores. To judge them, one has to know how easy the question was.

## A large store with small daily losses

The upper half metre of a soil with 30 per cent water contains 150 millimetres of it, measured like rainfall. On a warm day, evaporation and plants together may remove about five millimetres. The store changes by a few per cent, so today's value already tells us most about tomorrow's. This is known as soil moisture memory.

Rain breaks the pattern. A heavy shower can add in one hour what the crop used in a week.

{{< fig-how-soil-dries-day-by-day >}}

## Splitting the steady part from the rest

Guoying Wang and colleagues [forecast the two kinds of behaviour separately](https://doi.org/10.3390/agriculture13020379), with daily data from five areas in Zhejiang, China. A linear method, in which each new value is a weighted sum of earlier ones, first predicts the regular part. What it gets wrong is called the residual. A neural network, a program that learns irregular patterns from examples, is then trained on the residual alone.

In one example, for soil at five centimetres depth, the network alone was wrong by about 6 per cent of the measured value and the linear method by 2.5. Together they were wrong by 1.2. This is a single predicted value, an illustration and not a proof.

## What a score of 0.99 means

Forecasts are often judged by a number called R², which is 1 when the predictions follow every rise and fall exactly. Miloš Todorov and colleagues [reached 0.99](https://doi.org/10.3390/a19040287) at a station near Novi Sad in Serbia. The readings there are roughly hourly, and the program always knew the moisture measured up to the last reading and looked only one step ahead. The authors explain the high score mainly by this. At a second station, the same method scored 0.88.

Md. Samiul Basir and colleagues [forecast one day ahead](https://doi.org/10.3390/agriculture14030333) at a station in Indiana, USA, and scored between 0.97 and nearly 1. A simpler equation in the same study gives a hint, although it scored only 0.70. Apart from terms for weather and older days, tomorrow's moisture is about 1.3 times today's minus 0.3 times yesterday's. That is today's value plus about a third of the latest change.

## Asking for the change instead

Konstantinos Dolaptsis and colleagues [asked a harder question](https://doi.org/10.3390/agriculture14020210) in two maize fields in Bursa, Turkey. Their program had to predict how much moisture the soil would lose during the next day. For later weeks of the same summer, scores lay between 0.76 and 0.92. They were lowest in a period when the daily loss varied more. Some of the moisture data came from a crop model, because sensor readings were missing.

Scores from different places cannot be ranked directly. A lower score on the change may tell a farmer more than a higher score on the level, since irrigation has to replace the loss.

## A simple test for any forecast

Before trusting a forecast, I would ask how much better it is than repeating the last reading. If the two are equally good, the program has learned persistence and little more.

Planning irrigation usually needs a forecast of several days. By then much depends on whether it rains, so an error in the weather forecast also becomes an error in the soil moisture forecast.

## Read the original

<div class="refs">

Basir, M. S., Noel, S., Buckmaster, D. and Ashik-E-Rabbani, M. (2024). Enhancing Subsurface Soil Moisture Forecasting: A Long Short-Term Memory Network Model Using Weather Data. Agriculture 14(3), 333. Free to read: [doi.org/10.3390/agriculture14030333](https://doi.org/10.3390/agriculture14030333)

Dolaptsis, K., Pantazi, X. E., Paraskevas, C., Arslan, S., Tekin, Y., Bantchina, B. B., Ulusoy, Y., Gündoğdu, K. S., Qaswar, M., Bustan, D. and Mouazen, A. M. (2024). A Hybrid LSTM Approach for Irrigation Scheduling in Maize Crop. Agriculture 14(2), 210. Free to read: [doi.org/10.3390/agriculture14020210](https://doi.org/10.3390/agriculture14020210)

Todorov, M., Karabašević, D., Tekić, P. M., Dudić, D. and Viduka, D. (2026). NAR–SPEI–NARX Hybrid Forecasting Model for Soil Moisture Index (SMI). Algorithms 19(4), 287. Free to read: [doi.org/10.3390/a19040287](https://doi.org/10.3390/a19040287)

Wang, G., Zhuang, L., Mo, L., Yi, X., Wu, P. and Wu, X. (2023). BAG: A Linear-Nonlinear Hybrid Time Series Prediction Model for Soil Moisture. Agriculture 13(2), 379. Free to read: [doi.org/10.3390/agriculture13020379](https://doi.org/10.3390/agriculture13020379)

</div>
