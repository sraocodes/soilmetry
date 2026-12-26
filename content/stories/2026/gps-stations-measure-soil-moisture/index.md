---
title: "How GPS stations measure soil moisture"
description: "Built to monitor the movement of the Earth's tectonic plates, GPS stations can also detect changes in soil water using reflected satellite signals."
date: 2026-12-27T00:10:00+05:30
draft: false
subjects: ["measuring-soil-water"]
tags: ["Soil moisture", "GPS", "Remote sensing", "NavIC"]
cover: "gps-reflection.svg"
share: "gps-reflection.png"
cover_alt: "Drawing of a satellite above open ground. One radio path goes straight to a GPS antenna on a tripod, and a second path reaches it after reflecting from the soil."
cover_caption: "A GPS antenna receives one signal directly and another reflected from the soil. Not to scale. Drawing: SOILMETRY"
linkedin_post: ""
---

In the western United States, the EarthScope Plate Boundary Observatory operated [approximately 1,100 GPS stations](https://doi.org/10.1002/2016RG000529), fixed firmly to the ground. They were installed to measure the slow deformation of the land where the Pacific and North American plates meet. The network was not designed to study soil. Even so, the signals recorded at many of its stations also contain information about how wet the surrounding soil is.

The method that extracts this information is called GPS interferometric reflectometry, or GPS-IR. When other navigation satellites are used as well, the more general name is GNSS-IR.

## A direct signal and a reflected one

GPS satellites transmit radio waves continuously. A station receives each wave directly from the satellite. It also receives a copy that has first been reflected by the ground, much as a person standing near a large wall hears both a voice and its echo.

For those who measure the movement of land, the reflected signal is a source of error. Their antennas are designed to suppress it, but this works less well when the satellite is low in the sky, and some of the reflected signal is still recorded.

{{< fig-gps-paths >}}

Radio waves have peaks and troughs. When the peaks of two waves coincide, they reinforce each other. When the peak of one coincides with the trough of the other, they partially cancel.

A common GPS signal has a wavelength of approximately 19 centimetres. As the satellite moves across the sky, the difference between the direct and reflected paths changes continuously. The strength of the received signal therefore increases and decreases in a regular pattern. This phenomenon is known as interference.

## What water changes

Water molecules respond strongly to an alternating electric field, whereas dry soil responds relatively weakly. Scientists describe this property using a quantity called relative permittivity. Its value is approximately 80 for water and around 3.5 for dry soil, although the latter varies with soil composition and density.

Rain replaces some of the air in the spaces between soil grains with water. As the soil becomes wetter, its permittivity rises. This affects both the strength and the phase of the reflected radio wave. Phase describes the position of a wave within its cycle of peaks and troughs. When it changes, the whole interference pattern shifts, even though the antenna and the ground surface have not moved.

By measuring this shift, researchers can estimate changes in soil water content. They do not time the reflected signal, and they do not rely simply on how strong it is. They measure how far the pattern has moved.

{{< fig-gps-phase >}}

## Area, depth and error

A typical station can sense an area of approximately 1,000 square metres, or one-tenth of a hectare, depending on antenna height and the surrounding terrain. A conventional probe responds only to the small volume of soil around it.

The measurement represents approximately the upper five centimetres of soil, with particularly strong sensitivity near the surface. It says little about water held deeper in the root zone.

A [2016 review](https://doi.org/10.1002/wat2.1167) by Kristine Larson reports a typical error of about four percentage points of volumetric water content. This describes the overall agreement with reference measurements. It does not mean that every measurement falls within that range.

The phase shift shows how much the water content has changed. Estimating the absolute amount requires a reference moisture value and a suitable relationship for converting phase into water content. The site matters too. Trees and buildings interfere with the reflection, and growing plants alter the pattern because they also contain water. Their effect has to be estimated and removed.

## Work in India

India has its own regional navigation satellites, known as NavIC. Radhika Chipade of ISRO's Space Applications Centre has [described a four-day experiment](https://mycoordinates.org/soil-moisture-retrieval-using-indigenously-developed-navic-gps-sbas-receiver/) in Ahmedabad that used NavIC signals and a receiver developed in India. The antenna stood 1.3 metres above the soil, and the estimates were compared with readings from a soil moisture probe. The two agreed well, although this was a short test at one site, over a narrow range of moisture.

Reflected navigation signals can also be received in orbit. In August 2024, ISRO launched the EOS-08 satellite carrying a [GNSS reflectometry instrument](https://www.isro.gov.in/GNSS_Reflectometry.html), whose intended uses include estimating soil moisture and mapping surface inundation. The arrangement is different, because the receiver is on a satellite and not beside the soil, but it relies on the same broad principle: a navigation signal carries information about the surface that reflected it.

## An intermediate scale

From a hydrological perspective, what interests me is the area over which these measurements are made. Conventional soil moisture probes sample a small volume of soil, while satellite observations may represent several square kilometres or more. GPS reflectometry occupies an intermediate scale. Existing navigation stations could potentially provide useful observations for evaluating satellite soil moisture products, without requiring an entirely new monitoring network.

The difficulty, particularly in agricultural regions, is separating changes in soil water from changes in vegetation as crops grow. Not every station will be suitable, since some stand on rooftops or close to trees and buildings. Finding out which existing stations overlook open soil would be a sensible first step.

## Read the original

<div class="refs">

Larson, K. M. (2016). GPS interferometric reflectometry: applications to surface soil moisture, snow depth, and vegetation water content in the western United States. WIREs Water. [doi.org/10.1002/wat2.1167](https://doi.org/10.1002/wat2.1167)

Chew, C. C., Small, E. E., Larson, K. M. and Zavorotny, V. U. (2014). Effects of near-surface soil moisture on GPS SNR data. IEEE Transactions on Geoscience and Remote Sensing. [doi.org/10.1109/TGRS.2013.2242332](https://doi.org/10.1109/TGRS.2013.2242332)

Chew, C., Small, E. E. and Larson, K. M. (2016). An algorithm for soil moisture estimation using GPS-interferometric reflectometry for bare and vegetated soil. GPS Solutions. [doi.org/10.1007/s10291-015-0462-4](https://doi.org/10.1007/s10291-015-0462-4)

Chipade, R. A. Soil moisture retrieval using indigenously developed NavIC-GPS-SBAS receiver. [Coordinates](https://mycoordinates.org/soil-moisture-retrieval-using-indigenously-developed-navic-gps-sbas-receiver/)

</div>
