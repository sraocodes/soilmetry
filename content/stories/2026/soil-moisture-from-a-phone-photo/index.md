---
title: "Can a phone photograph measure soil moisture?"
description: "Wet soil is darker than dry soil, so a camera should be able to tell them apart. A study in Sydney shows both the promise and the main weakness of the idea."
date: 2026-12-27T00:29:00+05:30
draft: false
kicker: "Measuring soil water"
tags: ["Smartphones","Soil moisture","Machine learning","Soil colour"]
cover: "soil-moisture-from-a-phone-photo.svg"
share: "soil-moisture-from-a-phone-photo.png"
cover_alt: "Drawing of a smartphone held above soil that changes from pale and dry on the left to dark and wet on the right."
cover_caption: "Soil becomes darker as it becomes wetter. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

Anyone who has watched the first drops of rain fall on dry ground has seen that wet soil is darker. Farmers use this sign every day. A phone camera records colour in numbers, so it is reasonable to ask whether a photograph could provide a measurement.

Muhammad Riaz Hasib Hossain and Muhammad Ashad Kabir [tested the idea](https://doi.org/10.3390/agriculture13030574) with soil from Sydney, Australia. They took 629 photographs of 38 soil samples, using two models of phone in direct and indirect sunlight. They measured the actual moisture of the samples and trained computer models to estimate it from the images.

## Why water darkens soil

We see soil because light reflects from its grains. In dry soil, light passes repeatedly between air and mineral. The two bend light very differently, so much of it is scattered back towards the eye, and the soil looks pale.

In wet soil, a film of water surrounds the grains. Water bends light by an amount closer to that of the minerals. Light is then scattered back less strongly and travels deeper, where more of it is absorbed. Less returns to the eye, and the soil looks darker.

{{< fig-wet-soil-dark >}}

The effect is greatest as dry soil first becomes moist. Once the grains are well coated, more water adds little further darkening. A camera is therefore likely to be less useful in very wet soil.

## An excellent score and a poor one

In the best test, estimates and measurements agreed very closely, with an R² of 0.96 on a scale where 1 is perfect. Indirect sunlight gave better results than direct sunlight, which creates glare and hard shadows.

The authors then made a more demanding comparison. They trained the model on photographs from one phone in one kind of light, and tested it on photographs from the other combinations. The best R² was then only 0.18. In several cases it was below zero, which means that simply guessing the average moisture would have done better.

The two results do not contradict each other. In the first test, training and testing images came from the same phone, the same light and the same small group of samples. With many photographs of only 38 samples, very similar images may have appeared in both groups. The model may partly have learned to recognise the situation instead of the moisture.

## What would make it work

A photograph contains more than soil moisture. It also records the colour of the soil when dry, the amount of organic matter, the light, the shadow and the automatic corrections made by the phone. Red laterite and black cotton soil have different colours at the same water content, so a single model for all soils is unlikely.

Some of these difficulties can be reduced. A white or grey card placed in the picture gives the software a reference for the light. Photographs of the same soil when dry and when wet provide a local scale. Always using shade removes glare.

Even then, a camera sees only the surface, which dries first. The soil may be pale on top and moist where the roots are.

A phone will probably not replace a sensor or a drying oven. It could be useful for a narrower task, such as checking whether the surface of a familiar field is wetter or drier than last week. When reading that a new application measures something with 96 per cent accuracy, it is sensible to find out whether it was tested on conditions it had never seen.

## Read the original

<div class="refs">

Hossain, M. R. H. and Kabir, M. A. (2023). Machine Learning Techniques for Estimating Soil Moisture from Smartphone Captured Images. Agriculture 13(3), 574. Free to read: [doi.org/10.3390/agriculture13030574](https://doi.org/10.3390/agriculture13030574)

</div>
