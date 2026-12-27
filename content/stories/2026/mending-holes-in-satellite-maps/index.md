---
title: "Filling the gaps in a soil moisture map"
description: "On an average day, more than half of a detailed satellite map can be blank. Places that usually become wet and dry together help to estimate what is missing."
date: 2027-01-05T05:59:00+05:30
draft: false
subjects: ["seen-from-space"]
tags: ["Missing data", "Satellites", "Soil moisture maps", "Statistics"]
cover: "mending-holes-in-satellite-maps.svg"
share: "mending-holes-in-satellite-maps.png"
cover_alt: "Drawing of a map made of coloured squares on a table, with diagonal bands of empty squares and a few loose squares lying beside it."
cover_caption: "A moisture map with missing squares. Not real data. Drawing: SOILMETRY"
linkedin_post: ""
---

A satellite does not record a whole country at once. It scans one strip, and other strips have to wait for a later pass. A daily map made in this way has blank bands. Clouds add more gaps when part of the information comes from light or heat radiation.

One detailed map of the United States shows soil moisture in squares of one kilometre. On an average day in 2020, 62 per cent of it was blank. For a drought service or an irrigation adviser, the missing day may be the one that matters.

## Places that rise and fall together

The simplest repair is to copy the nearest known value, or to average the values around the hole. This is reasonable for a small hole, but doubtful for one that is hundreds of kilometres wide.

The past contains more information. Two fields in the same valley receive the same storms and dry under the same sun. Their moisture tends to rise and fall together, even if one field is always wetter than the other. If only one of them is seen today, their usual relationship helps to estimate the other.

{{< fig-mending-holes-in-satellite-maps >}}

## A table of places and days

The data can be arranged as a large table, with a row for each place and a column for each day. Mathematics can separate such a table into a small number of basic patterns. Each pattern consists of a map and a curve in time, which shows how strongly that map applies on each day. One pattern may describe the change from a wet spring to a dry summer. The technical name is empirical orthogonal functions.

To begin, every hole is given an average value. The main patterns are calculated and used to improve the values in the holes. The patterns are then calculated again, and the steps are repeated. Some known values are kept hidden during this work. They show when further repetition no longer helps.

## Checking the repaired map

Haipeng Zhao and colleagues [examined how well this works](https://doi.org/10.3390/agriculture15111212) for the 48 adjoining states. The average blank share fell from 62 to 8 per cent. Some holes were left on purpose, because the method was not used where more than three quarters of the data were missing.

In one test, the researchers hid satellite values at places with ground sensors and let the method estimate them. The match was fairly good for three sensor networks that cover wide regions. It was poor for three small networks whose stations lie close together, although far fewer values could be compared there.

They also compared both maps with the sensors in the soil. In most networks, the filled values were about as far from the sensors as the original satellite values were. The method learns from the satellite map, including its errors.

In a further step, 15 per cent of the sensor readings were added to the satellite data. This made a close match more likely. At stations with more than 300 observations in the year, the estimates then followed the ups and downs of the sensors well. At one station with only 58, there was hardly any relationship.

## Events that leave no trace

Shared patterns describe slow drying well. They are less suited to a sudden local event. If a thunderstorm crosses one valley during a gap, or a farmer irrigates a single field, nothing in the surrounding data reveals it. In the study, filled values missed abrupt jumps that some ground sensors recorded.

A filled value is an estimate, and it would help if maps marked it as one. Someone deciding whether to irrigate tomorrow should know whether the satellite saw the field or the number was calculated from other places and days.

## Read the original

<div class="refs">

Zhao, H., Zhao, H. and Zhang, C. (2025). Validating Data Interpolation Empirical Orthogonal Functions (DINEOF+) Interpolated Soil Moisture Data in the Contiguous United States. Agriculture 15(11), 1212. Free to read: [doi.org/10.3390/agriculture15111212](https://doi.org/10.3390/agriculture15111212)

</div>
