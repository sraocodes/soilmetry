---
title: "What a flood map can learn from its own errors"
description: "During the 2021 floods in Australia, satellite measurements and a computer model disagreed over about a third of the area studied. The pattern of disagreement was informative."
date: 2026-12-27T00:25:00+05:30
draft: false
subjects: ["seen-from-space"]
tags: ["Floods","Satellites","Soil moisture","Modelling"]
cover: "flood-satellite-and-model-disagree.svg"
share: "flood-satellite-and-model-disagree.png"
cover_alt: "Drawing of a satellite above flooded farmland, with water covering part of the fields and trees standing in it."
cover_caption: "A satellite observing flooded land. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

When a measurement and a model disagree, the usual aim is to remove the difference. During a flood, the difference itself can be useful. It may mark the places where water behaved in a way the model did not expect.

Hashani Abeygunasekara, Badal Pokharel and Samsung Lim [used this idea](https://doi.org/10.3390/ijgi15070277) to study the floods of March 2021 in New South Wales, Australia. They compared two products from the same NASA mission, called SMAP.

## Two descriptions of wet ground

All objects emit weak microwave radiation, including soil. Wet soil emits less than dry soil at the same temperature, because water changes its electrical properties. SMAP measures this emission from orbit, and scientists convert it into an estimate of water in the top few centimetres. The first product used in the study, with a grid of 3 kilometres, is based closely on such observations.

The second product combines satellite observations with a computer model of rain, drainage and evaporation. It has a grid of 9 kilometres and gives a complete picture every few hours, even when the satellite is elsewhere. To do so, it relies on general rules for how land drains.

The researchers subtracted the second from the first. What remains is called the residual. If both agree, it is close to zero.

## Three patterns in the difference

The team grouped locations according to how their residuals changed during the event. Three patterns emerged. In the first, the two products stayed close together. In the second, the satellite remained wetter than the model for a long time, which suggests standing water that the model had not represented. In the third, the satellite was briefly drier, which suggests land that drained faster than the model assumed.

{{< fig-flood-residuals >}}

About 35.5 per cent of the usable area, or roughly 20,000 square kilometres, showed significant disagreement at the height of the flood. The wetter pattern accounted for about 21 per cent and the drier one for about 15. These locations were grouped together on the map and not scattered at random. That supports the view that many of the differences reflect real features of the landscape, such as low ground where water collects.

## Why the difference is not simply truth

A residual mixes several things: errors in the satellite, errors in the model, differences in timing and real local behaviour. The two products are also related, since the model uses observations from the same satellite. They are not independent witnesses.

Comparison with sensors in the ground showed errors in both directions. During the peak, the model-based product underestimated the rise in moisture by about 0.05 cubic metres of water per cubic metre of soil. The satellite-based product overestimated it by about 0.07. A sensor measures one well-drained point, whereas a satellite averages over fields, ponds and flooded roads. The satellite also provided only two usable observations at the ground stations during the event, and its signal loses sensitivity once the surface is extremely wet.

The method is best regarded as a way of deciding where to look more closely. After a flood, attention and money are limited. A map showing where water stayed longer than expected could guide field visits, drainage work or improvements in the model.

There is a broader point here for anyone who works with models. A single figure for average error can hide a great deal. Two models may have the same average error, one because of random noise and the other because it is wrong in the same valley every time. Only a map of the errors will reveal the difference.

## Read the original

<div class="refs">

Abeygunasekara, H., Pokharel, B. and Lim, S. (2026). Characterizing Spatiotemporal Hydrological Responses During Extreme Flooding: A Residual Analysis Using SMAP Data. ISPRS International Journal of Geo-Information 15(7), 277. Free to read: [doi.org/10.3390/ijgi15070277](https://doi.org/10.3390/ijgi15070277)

</div>
