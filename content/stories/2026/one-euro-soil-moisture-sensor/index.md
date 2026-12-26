---
title: "What a one-euro soil moisture sensor measures"
description: "Very cheap sensors can follow changes in soil water quite well. Getting the actual amount right depends on a calibration made in the field, and on the kind of soil."
date: 2026-12-26T23:30:00+05:30
draft: false
subjects: ["measuring-soil-water"]
tags: ["Soil moisture", "Low-cost sensors", "Calibration", "Irrigation"]
cover: "capacitive-sensor.svg"
share: "capacitive-sensor.png"
cover_alt: "Drawing of a dark sensor strip with two yellow conductors pushed into soil, orange field lines around it, a cable to a small recorder on a post, and a metal ring taking a soil sample nearby."
cover_caption: "A capacitive sensor and, to its right, a ring for taking a soil sample of known volume. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

Capacitive soil moisture sensors are now sold for less than one euro each. Connected to a small microcontroller, they can take readings all day, which makes them attractive for student projects, gardens and low-cost irrigation systems. That price covers only the sensing strip. The electronics, power supply, weatherproofing and data storage cost extra.

What the sensor produces is a voltage. Turning it into an amount of water requires a calibration, and most of the difficulty lies there.

A [study published in 2026](https://doi.org/10.3390/s26113291) by Glenn Strypsteen, Magnus Persson, Mykola Miroshnychenko and Nikola Rakonjac examined this step closely. They calibrated one such sensor in the laboratory, then used it in fields in Sweden and Ukraine. Calibrations that were accurate in the laboratory were often poor outdoors.

## How the sensor responds to water

The sensor contains two conducting strips separated from the surrounding soil by a thin insulating layer. When a voltage is applied, an electric field extends into the nearby soil. Together, the strips and the soil around them act as a capacitor, a device that stores electrical charge.

How much charge it stores depends on what surrounds the sensor, through a property called relative permittivity: a measure of how strongly a material responds to an electric field. Water has a value of about 80, compared with roughly 3 to 7 for soil minerals and 1 for air. Consequently, even a small increase in water content can substantially change the electrical response.

The electronics convert this change into a voltage that a small computer can record. With this type of sensor, the voltage falls as the soil becomes wetter. A calibration curve is then used to convert the voltage into an estimate of soil water content.

{{< fig-capacitor >}}

The sensor therefore does not detect water as such. It responds to everything close to its surface. Two soils with the same water content can give different readings if one is more tightly packed, more saline, or in poorer contact with the strip.

The response is also not linear. The output changes strongly while the soil is fairly dry and flattens as it becomes wet. For the sensor in this study, readings became unreliable above a water content of about 25 to 30 per cent by volume. A soil water content of 20 per cent by volume means that one litre of soil contains 200 millilitres of water.

## From the laboratory to the field

The researchers packed eight materials, from sand to clay, into cylinders, wetted them in steps and fitted a curve to each. These soil-specific curves were accurate. Their root mean square error (RMSE), a measure of the overall difference between estimated and reference values, was between 0.2 and 2.2 percentage points of water content.

They then compared the sensors with reference measurements in the field. The paper mentions nine field tests in places, but its table of results lists eight, and the figures here follow the table. With soil-specific laboratory curves, the RMSE ranged from 3.6 to 19.1 percentage points. If an error of 10 points were representative of the whole of the top 30 centimetres of soil, it would be equivalent to 30 millimetres of water, which is enough to change a decision about irrigation.

The authors consider differences in bulk density, meaning how tightly the soil is packed, to be a major cause, although they did not measure density around the sensors. Soil structure and the way the sensor is installed may also matter.

The two largest errors, 19.1 and 13.6 points, came from the wettest soils, where water content reached about 38 per cent. It would be natural to blame the flattening of the sensor's response. The raw data, which the authors have [made public](https://zenodo.org/records/16911016), suggest that this is not the main reason. In both cases the output of the sensor used for comparison stayed above its lower limit. It behaved as though it were surrounded by much drier soil. Small air gaps beside the strip, or soil packed more loosely than in the laboratory, could produce this effect, and an error in the reference instrument cannot be excluded. The data do not distinguish between these possibilities.

## Correcting the curve with one sample

The best results came from calibrating the sensors against several reference measurements in the field itself. This reduced the errors to between 0.5 and 3.6 points, but it takes considerable work.

The authors therefore proposed a simpler method. A general laboratory curve, fitted to all the soils together, is used to follow changes. One reference measurement is taken beside the sensor, and every reading is shifted by the difference. If the sensor indicates 14 per cent when the soil sample gives 20, six points are added to all its readings.

{{< fig-one-point >}}

Averaged over the possible choices of sample, this one-point calibration gave errors between 0.8 and 6.1 points. In six of the eight data sets, even the least favourable choice of sample was better than either laboratory curve. In one Ukrainian data set, however, the correction made matters worse: the average error was 6.1 points, compared with 4.2 for the general curve without any correction.

The method assumes that the sensor is wrong by the same amount at all water contents. That is reasonable if the curve has the right shape but the wrong position. It is of little help where the response has flattened, because a constant shift does not restore lost sensitivity.

The chart below applies the method to the authors' data from a garlic field in southern Sweden, using only the first reference reading to make the correction.

{{< fig-garlic >}}

The uncorrected sensor follows the wetting and drying closely, but reads far too low. One sample removes most of that error, bringing the RMSE down from 13.5 to 2.6 points. What remains is also informative. Between the driest and wettest reference readings, water content rose by about 15 points, while the sensor registered about 7. The correction moves the curve but does not stretch it, so the wettest conditions are still underestimated.

## How much a small error tells us

A small error is easier to achieve when the soil hardly changes. In one Swedish test, made in a buried column of repacked soil, the measured water content stayed between 32.8 and 38.0 per cent. A fixed guess of 35.4 per cent, with no sensor at all, could never have been wrong by more than 2.6 points. That is the maximum possible absolute error; the RMSE of such a guess would be smaller still.

A fairer test is to ask what the sensor adds to the soil sample. One can take a single sample, assume that the water content never changes, and compare the result with the one-point calibration. Repeating the calculation with the published readings, and averaging over every possible choice of sample, gives an RMSE of 1.5 points for the sample alone in the soil column and 0.9 with the sensor. In the garlic field, where conditions changed much more, the figures are 5.2 and 2.9. The sensor does add information in both cases, but the garlic field is the more convincing demonstration, even though its error is larger.

The range of conditions matters in another way. For one of the rapeseed data sets, the paper's table gives a maximum water content of 25.4 per cent. The published file also contains four reference readings between 27.0 and 31.6 per cent, taken when the sensor was at its ceiling of about 25. These appear not to have been included in the reported error.

The evidence also comes from a small number of sites, and the reference measurements carry uncertainty of their own. The study shows that a single field sample often improves the estimate considerably. It does not show that one sample is enough for every soil or for a whole season.

## Implications for Indian soils

For irrigation control, the authors consider the sensor best suited to non-saline soils with less than about 35 per cent clay. Many sandy and loamy soils in India would meet that condition. Many black cotton soils would not. They contain considerably more clay and hold much of their water at levels where the sensor has stopped responding well.

There is a further difficulty, which the study did not examine. Black cotton soils swell and shrink, so their density and their contact with the sensor change with water content. A correction made in wet soil may no longer apply once the soil has dried and begun to crack. Salinity, which affects some irrigated areas, would introduce a further systematic error, because dissolved salts also change the electrical response.

In a suitable soil, I would take one sample of known volume beside each sensor, weigh it, dry it in an oven at 105 °C until its mass is constant, and weigh it again. The loss in mass is the mass of water. Dividing it by the density of water gives the volume of water, and dividing that by the original volume of the soil sample gives the volumetric water content. I would do this at a moderate water content, near the point at which irrigation would normally be considered, and repeat it later in the season. If the two samples require clearly different corrections, a constant shift is not adequate for that soil.

How long a single correction remains valid, particularly in a soil that swells and cracks, is a question this study leaves open. It could be tested with little more than a few of these sensors, an oven and a weighing scale.

## Read the original

<div class="refs">

Strypsteen, G., Persson, M., Miroshnychenko, M. and Rakonjac, N. (2026). Field Performance and Calibration Strategies for Low-Cost Capacitive Soil Moisture Sensors. Sensors 26(11), 3291. Free to read: [doi.org/10.3390/s26113291](https://doi.org/10.3390/s26113291). Data: [zenodo.org/records/16911016](https://zenodo.org/records/16911016)

Permittivity values: Thelaidjia, R. and others (2026). Performance of Two Low-Cost Capacitive Soil Moisture Sensors Under Contrasting Texture and Salinity Conditions. Water 18(12), 1431. [doi.org/10.3390/w18121431](https://doi.org/10.3390/w18121431)

</div>
