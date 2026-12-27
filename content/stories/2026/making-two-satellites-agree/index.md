---
title: "How two satellites are made to agree"
description: "Satellites wear out, but records of soil moisture must continue. Before readings from a new instrument can be joined to those of an older one, the two are compared over the same places."
date: 2026-12-31T05:58:00+05:30
draft: false
subjects: ["seen-from-space"]
tags: ["Microwave radiometer", "Calibration", "Brightness temperature", "Satellites"]
cover: "making-two-satellites-agree.svg"
share: "making-two-satellites-agree.png"
cover_alt: "Drawing of two different satellites above the curved Earth, their beams meeting on the same patch of ground."
cover_caption: "Two satellites observing the same place. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

A satellite may work for ten years or so. Changes in the climate and in soil moisture have to be followed for much longer. A record of several decades can only be built by joining the work of many satellites, each taking over from an earlier one.

The difficulty is that two instruments rarely give exactly the same reading. Two thermometers on the same wall may differ by a degree, although neither is broken. If one replaces the other during a record, the temperature seems to change on that day.

## Microwaves from the ground

All objects give off weak microwaves because they are warm. These waves pass through most clouds, so a satellite can record them by day and night. An instrument that does this is called a microwave radiometer.

The strength of the signal depends on two things. One is the temperature of the surface. The other is its emissivity, which describes how well it gives off radiation. Dry soil is a good emitter, water is a poor one, and wet soil lies in between.

Scientists express the signal as a brightness temperature, in kelvin. One kelvin is the same step as one degree Celsius. Take ground at 300 kelvin, or 27 degrees Celsius, that emits 90 per cent of the possible amount. Its brightness temperature is 270 kelvin. If rain lowers the emission to 80 per cent, the reading falls to 240, although the ground is just as warm.

This drop is what reveals moisture. An instrument that reads slightly too low can therefore make the ground appear wetter than it is.

## Meeting over the same place

Shuang Wu and colleagues [compared two such instruments](https://doi.org/10.3390/rs18121924), a Chinese one launched in 2023 and a Japanese one launched in 2012. Their paths cross in many places. The researchers kept pairs of readings from the same square of 25 kilometres, taken no more than an hour apart. The frequency and the polarisation, the direction in which the waves vibrate, also had to match. The data came from six days in each of four months.

The newer instrument gave slightly lower readings in all ten channels. The average gap lay between 0.14 and 1.4 kelvin, depending on the channel. The authors consider viewing angle and calibration among the likely reasons, but they did not measure the share of each.

## Offset and scatter

For each channel, the researchers calculated a straight line that converts the Chinese readings to the Japanese scale. They then tried it on three days that had not been used to find the line.

{{< fig-making-two-satellites-agree >}}

On these days, in the channel with the largest gap, the average offset shrank from about 1.2 to 0.2 kelvin. The typical difference between single pairs fell much less, from 2.0 to 1.7 kelvin.

These numbers describe two kinds of error. An offset is nearly the same every time, so it can be subtracted. Scatter changes from one pair to the next, partly because the instruments view slightly different areas at different moments. A single line cannot remove it. Nor can it follow the way the gap varied with the surface, being generally largest over water.

## Agreement and truth

The Japanese instrument served as the reference because its data are widely used and considered reliable. Any error in the reference would be passed on. This comparison alone cannot show which of the two is closer to the true value.

The period in which both satellites are working is therefore valuable. If an old instrument fails before its successor is in orbit, the two records can only be linked indirectly. Anyone who finds a sudden step in a long satellite record should first check whether the instrument changed at that date.

## Read the original

<div class="refs">

Wu, S., Xu, Z., Sun, R., Chen, J., Li, Y. and Jiang, Y. (2026). Consistency Assessment and Cross-Calibration of Passive Microwave Brightness Temperature from FY-3G/MWRI-RM and GCOM-W1/AMSR2. Remote Sensing 18(12), 1924. Free to read: [doi.org/10.3390/rs18121924](https://doi.org/10.3390/rs18121924)

</div>
