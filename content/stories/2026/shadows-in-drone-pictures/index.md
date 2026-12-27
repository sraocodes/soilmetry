---
title: "What shadows and bare ground do to a drone picture of a crop"
description: "Drones can estimate soil moisture from the light that a crop reflects. Two studies in northwest China removed the ground from their pictures and got different results."
date: 2027-01-04T05:55:00+05:30
draft: false
subjects: ["seen-from-space"]
tags: ["Drones", "Remote sensing", "Maize", "Alfalfa"]
cover: "shadows-in-drone-pictures.svg"
share: "shadows-in-drone-pictures.png"
cover_alt: "Drawing of a drone above rows of young maize seen from directly overhead. Dark shadows fall on the brown soil between the plants."
cover_caption: "Plants, soil and shadows as a drone sees them. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

A photograph of a young maize field taken from 30 metres above shows a surprising amount of ground. Leaves cover part of the picture. The rest is open ground and the dark shapes of shadows, and all of it reaches the camera together.

This is a difficulty for anyone who wants to use the plants as an indicator of water in the soil.

## From reflected light to soil moisture

The cameras in this work record reflected sunlight in six bands of colour. One of them is near-infrared light, which our eyes cannot see. Healthy leaves absorb much of the red light and reflect a great deal of near-infrared. When a crop is short of water, its leaves and its cover change, and so does this pattern.

Soil samples are collected at the same time, dried and weighed. A computer program then learns which patterns of light go with moist soil and which with dry. The camera never measures water directly, so anything else that alters the light can mislead the program.

## Three kinds of disturbance

{{< fig-shadows-in-drone-pictures >}}

Open ground reflects light in its own way. A leaf in shade sends back less light, although it may be as healthy as its sunlit neighbour. A pixel, the smallest square of the picture, can also lie across the edge of a leaf and combine leaf with ground. At a pixel size of about two centimetres, some of them do.

The obvious remedy is to sort the pixels and keep only those that show leaves.

## Maize gained and alfalfa did not

Qihong Da and colleagues [removed ground and shadows](https://doi.org/10.3390/agriculture15030331) from pictures of fodder maize in Gansu Province. They used three computer methods at three stages of growth. Estimates were scored by R², which is 1 when they match the soil samples perfectly. The score rose in all nine comparisons, on average from 0.74 to 0.83. Ground and shadow were removed together, so the study cannot say which of them did more harm.

Jinxi Chen and colleagues [tried a similar step](https://doi.org/10.3390/soilsystems9030098) in the same province with alfalfa, a low fodder plant. They removed pixels that did not look green enough. In all eight comparisons the score fell slightly, on average from 0.61 to 0.57. The authors regard this as almost no change. They suggest that some shadows may have been mistaken for plants and kept, and that useful parts of the canopy may have been removed with the ground.

Each score rests on only about 15 soil samples from the same field that trained the program. Small differences could be due to chance.

## Which soil is being estimated

The two studies also had different targets, and I think this deserves attention. The alfalfa team estimated moisture in the top 10 centimetres. The maize team estimated an average over the top 30.

Bare soil becomes darker when it is wet. The visible ground between alfalfa plants may therefore carry direct information about the shallow layer in question, and removing it would discard evidence. Water at 30 centimetres hardly shows at the surface. There the plant may be the better witness, once its roots reach that far.

This is my interpretation, and the two studies cannot prove it. The crops, the dates and the methods of removal were different. The maize was also grown under plastic film, so its background was more than plain soil.

A practical consequence is to treat the removal of ground as a choice that needs testing. The estimate can be made with the ground included and again without it, then compared with soil samples that were not used for training. Both teams already flew around midday, when shadows are short, so timing alone does not remove them.

## Read the original

<div class="refs">

Da, Q., Yan, J., Li, G., Guo, Z., Li, H., Wang, W., Li, J., Ma, W., Li, X. and Cheng, K. (2025). Inversion of Soil Moisture Content in Silage Corn Root Zones Based on UAV Remote Sensing. Agriculture 15(3), 331. Free to read: [doi.org/10.3390/agriculture15030331](https://doi.org/10.3390/agriculture15030331)

Chen, J., Jiang, Y., Yu, W., Qi, G., Kang, Y., Yin, M., Ma, Y., Wang, Y., Zhu, J., Wang, Y. and Li, B. (2025). Influence of Soil Background Noise on Accuracy of Soil Moisture Content Inversion in Alfalfa Fields Based on UAV Multispectral Data. Soil Systems 9(3), 98. Free to read: [doi.org/10.3390/soilsystems9030098](https://doi.org/10.3390/soilsystems9030098)

</div>
