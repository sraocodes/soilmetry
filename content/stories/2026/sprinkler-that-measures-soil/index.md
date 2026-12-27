---
title: "A sprinkler that measures the soil it is about to water"
description: "Soil gives off faint radio waves, and wet soil gives off fewer. Researchers moved a satellite method down to a farm machine 4.5 metres above the ground."
date: 2026-12-29T05:58:00+05:30
draft: false
subjects: ["measuring-soil-water"]
tags: ["Irrigation","Microwave radiometry","Soil moisture","Farming"]
cover: "sprinkler-that-measures-soil.svg"
share: "sprinkler-that-measures-soil.png"
cover_alt: "Drawing of a long irrigation machine crossing a green field, with a box-shaped receiver mounted on it above the crop."
cover_caption: "An irrigation boom carrying a microwave receiver. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

Every warm object gives off radiation. Soil at ordinary temperatures gives off mostly infrared, together with a very small amount at radio and microwave wavelengths. That small amount depends on how wet the soil is, which makes it useful.

Several satellites measure it from space. A team in Australia [tried the same measurement](https://doi.org/10.3390/agriculture13071297) from a farm irrigation machine.

## Why wet soil gives a weaker signal

Dry soil releases microwaves into the air efficiently. Water changes this, because its molecules respond strongly to electric fields. In wet soil more of the radiation is reflected back at the surface and stays inside the ground. At the same temperature, wet soil therefore appears weaker, or "colder", to a microwave receiver than dry soil does.

The receiver records this strength as a brightness temperature. To turn it into soil moisture, a calculation must also account for the real temperature of the ground, the plants above it and the roughness of the surface. An error in any of these becomes an error in the final result.

The instrument used here works at 1.42 gigahertz, a wavelength of about 21 centimetres. Waves of this length pass through a moderate crop, and the signal represents roughly the top 5 centimetres of soil.

## From orbit to a sprinkler

A satellite with such a receiver sees areas about 40 kilometres wide. That is useful for weather and climate, but one value may cover thousands of fields. The size of the area depends on distance. Bring the receiver close to the ground and the area shrinks.

{{< fig-boom-radiometer >}}

Xiaoling Wu, Jeffrey Walker and Vanessa Wong mounted a receiver on an irrigation boom above a potato farm. A boom is a long pipe on wheels that moves across a field while spraying. As it advanced at 200 metres an hour, the receiver measured a strip about 5 metres wide and 600 metres long.

They compared the results with ground measurements on three days. The typical error was 0.044 cubic metres of water per cubic metre of soil, similar to the accuracy sought from satellites. The calculation also used measurements of the plants and of the surface roughness made on the ground. On the January visit, the instrument showed clearly that one end of the strip was wetter than the other, and the plants there were visibly taller.

## A map is not yet a decision

The aim is a machine that measures ahead of itself and waters accordingly. That step was not tested. The receiver was fixed at one position on the boom and covered a single strip, and the measurements did not control the water. Covering a whole field would require several receivers or one that moves along the boom.

The machine would also need to know how wet the soil should be. In a separate greenhouse trial, the authors judged about 0.3 cubic metres of water per cubic metre of soil to be best for potatoes. The harvest was similar in the wetter pots, so additional water brought little benefit. The authors regard this as a first estimate, because light and insects also affected the plants.

There is a further limit, set by physics. The signal comes from the upper few centimetres, while potato roots go deeper. A dry surface may cover moist soil, and a light shower may wet the surface above dry roots. A practical system would probably combine the moving receiver with a few buried sensors. The receiver would show where conditions differ, and the sensors would show what is happening below.

## Read the original

<div class="refs">

Wu, X., Walker, J. P. and Wong, V. (2023). Proximal Soil Moisture Sensing for Real-Time Water Delivery Control: Exploratory Study over a Potato Farm. Agriculture 13(7), 1297. Free to read: [doi.org/10.3390/agriculture13071297](https://doi.org/10.3390/agriculture13071297)

</div>
