---
title: "Why several imperfect models can beat one good model"
description: "Every way of calculating a soil moisture map makes its own kind of error. Combining several helps when their errors differ."
date: 2027-01-13T05:55:00+05:30
draft: false
subjects: ["seen-from-space"]
tags: ["Machine learning", "Soil moisture", "Mapping", "Uncertainty"]
cover: "many-weak-models-together.svg"
share: "many-weak-models-together.png"
cover_alt: "Drawing of a drone above four tilted map sheets of the same fields. The three upper sheets differ from one another and the lowest sheet combines them."
cover_caption: "Several maps of the same land are combined into one. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

Weather services rarely rely on a single computer forecast. They run many, because each one is wrong in a slightly different way, and the group is usually a better guide than one member. The same idea is now used for maps of soil moisture.

Satellites do not measure water in soil directly. They record radar echoes and reflected light, which also depend on plants and on the roughness of the ground. Many models learn the connection from places where someone has dug up soil and weighed the water in it.

## One cautious model and one bold one

Hui Zhan and colleagues [mapped farmland around Shihezi](https://doi.org/10.3390/agriculture15141506), in the dry north-west of China. They had 60 soil samples from October 2024, together with radar and light images from the same week.

One of their models was a group of decision trees. A decision tree sorts places by simple questions, such as whether the radar echo is above a certain strength. It then gives the average moisture of the samples that ended up together. An average can never lie outside the samples, so this kind of model is cautious.

Another model fitted a flexible curve through the samples. Where conditions are unlike any of the samples, little holds such a curve in place. In parts of the county it gave impossible values, down to minus 11 per cent water and up to 77 per cent.

{{< fig-many-weak-models-together >}}

## When errors cancel

Suppose one model is 4 points too high for a certain field and another is 2 points too low. Their average is only 1 point too high. If both were 4 points too high, averaging would change nothing. The benefit comes from the differences between the models.

The researchers used a method called stacking. A small extra model studies the answers of the others and learns how much weight each deserves. The combined map had no values below zero, and its highest value was 57 per cent instead of 77. On 18 samples kept aside for testing, it explained 70 per cent of the variation in moisture. The two models inside it explained 61 and 62 per cent.

This is a small test, and the same 18 samples had also helped to choose which data the models used. The most extreme values on the combined map lie beyond anything in the samples.

## A date the model had never seen

Daokuan Zhong and colleagues [flew a drone over wheat](https://doi.org/10.3390/rs18081147) in Henan Province on five dates in one spring. Here too a stacked group of models gave the smallest errors in most comparisons.

When the test points were chosen at random, the typical error in the top 20 centimetres was 2.0 percentage points of moisture by weight. The team then hid one whole flight date at a time and asked for an estimate of that day. The error rose to 2.4 points. Three standard models had errors of 2.6 to 2.7 points in the same test.

The group kept a small lead on unseen days. The data came from one site and one season.

## Shared ignorance does not cancel

All members of a team learn from the same samples and the same images. If no very dry field was sampled, none of them knows what one looks like. If leaves hide the soil, they hide it from every model. Combining the models leaves such errors in place.

The disagreement between models has a use of its own. Where they differ widely, a new soil sample is likely to teach them something. A map of the disagreement could show a field team where to dig next.

## Read the original

<div class="refs">

Zhan, H., Guo, P., Hao, J., Li, J. and Wang, Z. (2025). Inversion of County-Level Farmland Soil Moisture Based on SHAP and Stacking Models. Agriculture 15(14), 1506. Free to read: [doi.org/10.3390/agriculture15141506](https://doi.org/10.3390/agriculture15141506)

Zhong, D., Li, C., Li, S., Kanneh, J. E., Zhu, P., Liu, H., Song, N., Ning, H. and Sun, C. (2026). A Framework for Winter Wheat Soil Moisture Retrieval Based on UAV Remote Sensing and AutoML. Remote Sensing 18(8), 1147. Free to read: [doi.org/10.3390/rs18081147](https://doi.org/10.3390/rs18081147)

</div>
