---
title: "Why satellites find it hard to see soil beneath a forest"
description: "Leaves and branches also contain water, and they send out their own microwave signal. Researchers tested how far machine learning can separate the soil from the trees."
date: 2026-12-27T00:26:00+05:30
draft: false
subjects: ["seen-from-space"]
tags: ["Forests","Satellites","Soil moisture","Machine learning"]
cover: "satellites-and-forest-soil.svg"
share: "satellites-and-forest-soil.png"
cover_alt: "Drawing of a satellite above a dense forest, with wavy lines rising from the soil and from the tree crowns."
cover_caption: "Microwaves from the soil are weakened by the canopy, which also emits its own. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

Satellites can estimate the water in soil by measuring the weak microwave radiation that the ground emits naturally. Over bare land or short grass, the method works well. Over forests, it becomes much less reliable.

This is a serious gap. Forests cover close to a third of the world's land. The moisture of their floor influences how trees grow, how much water reaches rivers and how easily a fire can start.

## The canopy adds its own signal

Wet soil emits less microwave radiation than dry soil. A satellite detects this difference as a change in what is called brightness temperature. In a forest, however, the radiation has to pass through trunks, branches and leaves before it reaches space.

The canopy has two effects. It absorbs and scatters part of the signal from below, so changes in the soil appear smaller. It also emits microwaves of its own, because it too is warm and contains water. The satellite receives the sum. When that sum changes, the cause may be the soil, the trees or both.

Longer wavelengths pass through vegetation better than shorter ones. The satellites SMAP and SMOS therefore use a wavelength of about 21 centimetres, known as L-band. This reduces the difficulty but does not remove it.

## Testing the satellites

Rouhollah Esmaeilisarteshnizi and colleagues [compared both satellites](https://doi.org/10.3390/rs18121970) with sensors in the soil of three forests, one in Canada and two in the north-eastern United States.

The standard products had large errors. Depending on the forest, SMAP explained between 18 and 62 per cent of the variation in measured soil moisture. SMOS explained less than 25 per cent.

The researchers then trained machine learning models to estimate soil moisture from the SMAP signal, together with air temperature, soil temperature and the water contained in vegetation. Such models look for relationships in examples and do not need to be given the physical equations. The best one explained 73 per cent of the variation in morning data.

{{< fig-forest-model-test >}}

## Two ways to test a model

That figure came from a test in which the data were divided at random. Soil moisture on one day closely resembles that of the next. If Monday is used for training and Tuesday for testing, the test is fairly easy.

The researchers also carried out a harder test. Using the two forests in the United States, they trained the model without one year and then asked it to estimate that year. The result fell to 58 per cent. This is probably closer to what one should expect in a season that has not been measured.

Reporting both figures is good practice. When reading about any machine learning model, it is worth checking how the test data were separated from the training data, because this can affect the result as much as the choice of model.

The study covered three forests, and data from the Canadian site were limited to one spring and summer. Tropical forests are denser and wetter, and they were not included. The model cannot be assumed to work in the forests of the Western Ghats or north-eastern India without measurements from there.

The larger need is for such measurements. Soil sensors are common on farms and rare in forests, although forests are where satellites most require checking. A modest number of sensors beneath trees, kept running for several years, would be valuable to every satellite that passes over them.

## Read the original

<div class="refs">

Esmaeilisarteshnizi, R., Magagi, R., Foucher, S., Berg, A. and Colliander, A. (2026). Forest Soil Moisture Monitoring Using L-Band Passive Microwave and Machine Learning. Remote Sensing 18(12), 1970. Free to read: [doi.org/10.3390/rs18121970](https://doi.org/10.3390/rs18121970)

</div>
